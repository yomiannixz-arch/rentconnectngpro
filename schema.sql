CREATE TABLE IF NOT EXISTS properties (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  area TEXT NOT NULL,
  address TEXT NOT NULL,
  annual_rent NUMERIC NOT NULL,
  beds INTEGER NOT NULL,
  baths INTEGER NOT NULL,
  type TEXT NOT NULL,
  verified BOOLEAN DEFAULT true,
  image TEXT NOT NULL,
  description TEXT NOT NULL,
  inspection_fee NUMERIC NOT NULL
);

CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  property_id INTEGER,
  property_title TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  move_in_date DATE,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS agent_applications (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT,
  area_of_operation TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admins (full_name, email, password_hash)
SELECT 'Site Admin', 'yomiannixz@gmail.com', '$2a$10$UQ5J0rWJnT0W6w4JYh6kG.1U7V1sKXQ8d7Yj4B8jYxQWAG6mNOl9y'
WHERE NOT EXISTS (
  SELECT 1 FROM admins WHERE email = 'yomiannixz@gmail.com'
);

INSERT INTO properties
(title, area, address, annual_rent, beds, baths, type, verified, image, description, inspection_fee)
VALUES
('2 Bedroom Apartment in Lekki Phase 1', 'Lekki', 'Admiralty Way, Lekki Phase 1, Lagos', 3500000, 2, 2, 'Apartment', true, 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', 'Spacious 2-bedroom apartment with parking and security.', 5000),
('Mini Flat in Yaba', 'Yaba', 'Herbert Macaulay Way, Yaba, Lagos', 1800000, 1, 1, 'Mini Flat', true, 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80', 'Clean and affordable mini flat in a central location.', 3000),
('Self Contain in Ikeja', 'Ikeja', 'Allen Avenue, Ikeja, Lagos', 950000, 1, 1, 'Self Contain', true, 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80', 'Budget-friendly self contain apartment.', 2500),
('Shortlet Studio in Ikoyi', 'Ikoyi', 'Bourdillon Road, Ikoyi, Lagos', 120000, 1, 1, 'Shortlet', true, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Furnished shortlet studio in Ikoyi.', 5000),
('Serviced Apartment in Victoria Island', 'Victoria Island', 'Ahmadu Bello Way, Victoria Island, Lagos', 250000, 2, 2, 'Serviced Apartment', true, 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80', 'Serviced apartment with cleaning and security.', 7000),
('Airbnb-style Stay in Gbagada', 'Gbagada', 'Gbagada Phase 2, Lagos', 95000, 1, 1, 'Airbnb-style', true, 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80', 'Cozy Airbnb-style apartment in Gbagada.', 3000),
('Mini Flat in Ogba', 'Ogba', 'Ogba Bus Stop, Lagos', 1500000, 1, 1, 'Mini Flat', true, 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', 'Neat mini flat in Ogba.', 3000),
('2 Bedroom in Ikorodu', 'Ikorodu', 'Igbogbo Road, Ikorodu, Lagos', 1100000, 2, 2, 'Apartment', true, 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80', 'Spacious 2-bedroom apartment in Ikorodu.', 2500),
('Shortlet in Apapa', 'Apapa', 'Marine Road, Apapa, Lagos', 80000, 1, 1, 'Shortlet', true, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', 'Simple shortlet in Apapa.', 2500),
('Apartment in Shomolu', 'Shomolu', 'Bajulaiye Road, Shomolu, Lagos', 1300000, 2, 2, 'Apartment', true, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Modern apartment in Shomolu.', 3000),
('Serviced Apartment in Ajah', 'Ajah', 'Abraham Adesanya, Ajah, Lagos', 175000, 2, 2, 'Serviced Apartment', true, 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80', 'Serviced apartment in Ajah with generator and security.', 5000)
ON CONFLICT DO NOTHING;
