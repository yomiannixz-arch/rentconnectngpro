require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const pool = require("./db");
const { requireAdmin } = require("./auth");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

const allowedOrigins = [process.env.FRONTEND_URL, "http://localhost:5173"].filter(Boolean);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
  })
);

function getMailer() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendMail({ subject, text }) {
  const transporter = getMailer();
  if (!transporter) return { skipped: true };
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.NOTIFY_EMAIL || "yomiannixz@gmail.com",
    subject,
    text,
  });
  return { sent: true };
}

app.get("/", (req, res) => {
  res.json({ ok: true, message: "RentConnect backend is running" });
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/properties", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id, title, area, address, annual_rent, beds, baths, type,
        verified, image, description, inspection_fee
      FROM properties
      ORDER BY id DESC
    `);

    const properties = result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      area: row.area,
      address: row.address,
      annualRent: Number(row.annual_rent),
      beds: Number(row.beds),
      baths: Number(row.baths),
      type: row.type,
      verified: row.verified,
      image: row.image,
      description: row.description,
      inspectionFee: Number(row.inspection_fee),
    }));

    res.json(properties);
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query(
      "SELECT id, email, password_hash, full_name FROM admins WHERE email = $1 LIMIT 1",
      [email]
    );

    const admin = result.rows[0];
    if (!admin) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin.id, email: admin.email, fullName: admin.full_name },
      process.env.JWT_SECRET || "change-me",
      { expiresIn: "1d" }
    );

    res.json({ ok: true, token });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/applications", requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, property_id, property_title, name, email, phone, move_in_date, message, created_at
      FROM applications
      ORDER BY created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/applications", async (req, res) => {
  try {
    const { propertyId, propertyTitle, name, email, phone, moveInDate, message } = req.body;
    const result = await pool.query(
      `
      INSERT INTO applications
      (property_id, property_title, name, email, phone, move_in_date, message)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `,
      [propertyId, propertyTitle, name, email, phone, moveInDate, message]
    );

    await sendMail({
      subject: `New property application - ${propertyTitle}`,
      text: `Name: ${name}
Email: ${email}
Phone: ${phone}
Move-in Date: ${moveInDate}
Property: ${propertyTitle}
Message: ${message || ""}`,
    });

    res.status(201).json({ ok: true, application: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/agent-applications", requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, full_name, email, phone, company_name, area_of_operation, message, created_at
      FROM agent_applications
      ORDER BY created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/agent-applications", async (req, res) => {
  try {
    const { fullName, email, phone, companyName, areaOfOperation, message } = req.body;
    const result = await pool.query(
      `
      INSERT INTO agent_applications
      (full_name, email, phone, company_name, area_of_operation, message)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
      [fullName, email, phone, companyName, areaOfOperation, message]
    );

    await sendMail({
      subject: `New agent onboarding request - ${fullName}`,
      text: `Name: ${fullName}
Email: ${email}
Phone: ${phone}
Company: ${companyName || ""}
Area: ${areaOfOperation}
Message: ${message || ""}`,
    });

    res.status(201).json({ ok: true, agentApplication: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/properties", requireAdmin, async (req, res) => {
  try {
    const {
      title, area, address, annualRent, beds, baths,
      type, verified, image, description, inspectionFee
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO properties
      (title, area, address, annual_rent, beds, baths, type, verified, image, description, inspection_fee)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *
      `,
      [title, area, address, annualRent, beds, baths, type, verified ?? true, image, description, inspectionFee]
    );

    res.status(201).json({ ok: true, property: result.rows[0] });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
