-- ============================================
-- KISANMITRA - DATABASE SCHEMA
-- Run this file in phpMyAdmin or MySQL CLI:
--   mysql -u root -p < database.sql
-- ============================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS kisanmitra_db
  CHARACTER SET utf8mb4        -- supports Hindi Unicode text
  COLLATE utf8mb4_unicode_ci;

USE kisanmitra_db;

-- ============================================
-- TABLE 1: users
-- Stores registered farmers
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  phone       VARCHAR(15)   UNIQUE NOT NULL,   -- used as login ID
  email       VARCHAR(150),
  state       VARCHAR(60),
  district    VARCHAR(60),
  land_acres  DECIMAL(6,2),                    -- total land in acres
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO users (name, phone, email, state, district, land_acres) VALUES
  ('Ramesh Kumar',  '9876543210', 'ramesh@mail.com',  'Punjab',       'Ludhiana',   5.0),
  ('Sunita Devi',   '9123456780', 'sunita@mail.com',  'Uttar Pradesh','Agra',       2.5),
  ('Mahesh Patel',  '9988776655', NULL,               'Gujarat',      'Anand',      8.0);

-- ============================================
-- TABLE 2: crop_data
-- Master table for crop recommendation logic
-- Used by the PHP recommendation engine
-- ============================================
CREATE TABLE IF NOT EXISTS crop_data (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  crop_name   VARCHAR(100) NOT NULL,
  soil_type   ENUM('clay','loamy','sandy','black','red','alluvial') NOT NULL,
  season      ENUM('kharif','rabi','zaid') NOT NULL,
  min_rainfall  INT NOT NULL,   -- in mm
  max_rainfall  INT NOT NULL,
  min_temp      INT NOT NULL,   -- in °C
  max_temp      INT NOT NULL,
  npk_n         INT,            -- Nitrogen kg/ha
  npk_p         INT,            -- Phosphorus kg/ha
  npk_k         INT,            -- Potassium kg/ha
  duration_days INT,            -- crop duration
  notes         TEXT
);

-- Insert crop recommendation data
INSERT INTO crop_data
  (crop_name, soil_type, season, min_rainfall, max_rainfall, min_temp, max_temp, npk_n, npk_p, npk_k, duration_days, notes)
VALUES
  ('Rice (Paddy)',    'clay',   'kharif', 700,  2000, 24, 40, 120, 60,  40,  150, 'Needs standing water. Use SRI method for water saving.'),
  ('Wheat',          'loamy',  'rabi',   200,   500, 10, 25, 120, 60,  40,  120, 'Sow in Oct-Nov. Use HD-2967 or HD-3086 varieties.'),
  ('Cotton',         'black',  'kharif', 500,  1200, 22, 38,  80, 40,  40,  180, 'Use Bt cotton varieties. Needs deep black soil.'),
  ('Maize',          'loamy',  'kharif', 500,  1500, 22, 38, 120, 60,  40,   90, 'Very versatile crop. Use hybrid seeds.'),
  ('Sugarcane',      'clay',   'kharif', 700,  2000, 24, 40, 150, 60,  60,  300, 'Long duration. Good for assured water supply areas.'),
  ('Groundnut',      'sandy',  'kharif', 300,   700, 25, 42,  20, 40,  40,  120, 'Legume crop — fixes nitrogen. Good for light soils.'),
  ('Soybean',        'black',  'kharif', 500,  1200, 22, 38,  20, 60,  40,   95, 'High protein legume. Good export demand.'),
  ('Bajra',          'sandy',  'kharif', 300,   700, 25, 42,  60, 30,  30,   80, 'Drought tolerant. Best for arid regions.'),
  ('Mustard',        'loamy',  'rabi',   150,   400, 10, 22,  60, 30,  30,  110, 'Popular oil seed. Sow in Oct. Flowers in Dec.'),
  ('Chickpea (Gram)','black',  'rabi',   150,   400, 10, 22,  20, 40,  20,  130, 'Protein-rich legume. Needs cool dry weather.'),
  ('Watermelon',     'sandy',  'zaid',   100,   300, 28, 42,  50, 25,  25,   90, 'High water needed. Sell directly to market.'),
  ('Finger Millet',  'red',    'kharif', 600,  1200, 22, 35,  60, 30,  30,  120, 'Nutritious millet. Highly drought tolerant.'),
  ('Ragi',           'red',    'kharif', 600,  1200, 22, 35,  40, 20,  20,  120, 'Rich in calcium. Good for rainfed areas.'),
  ('Jute',           'clay',   'kharif', 700,  2000, 24, 40,  60, 30,  30,  120, 'Fibre crop. Needs high humidity.'),
  ('Lentils (Masoor)','loamy', 'rabi',   150,   400, 10, 22,  20, 40,  20,  120, 'Short duration legume. Improves soil fertility.');

-- ============================================
-- TABLE 3: pest_diseases
-- Info for pest & disease guide page
-- ============================================
CREATE TABLE IF NOT EXISTS pest_diseases (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  name_hindi  VARCHAR(150),
  crop        VARCHAR(100),          -- affected crop
  type        ENUM('pest','disease') NOT NULL,
  severity    ENUM('high','medium','low') DEFAULT 'medium',
  symptoms    TEXT,
  remedy      TEXT,
  chemical    VARCHAR(200),          -- chemical control
  organic     VARCHAR(200)           -- organic/natural control
);

INSERT INTO pest_diseases (name, name_hindi, crop, type, severity, symptoms, remedy, chemical, organic) VALUES
  ('Aphids',           'माहू',          'Wheat, Mustard',    'pest',    'high',   'Yellow curled leaves, sticky honeydew, sooty mold',             'Spray early morning. Avoid water stress.',  'Imidacloprid 17.8 SL @ 150ml/acre', 'Neem oil 5ml/L water'),
  ('Brown Plant Hopper','भूरा माहो',   'Rice',              'pest',    'high',   'Circular burnt patches, yellowing from base',                   'Drain water 2-3 days. Avoid excess N.',     'Buprofezin 25 SC @ 800 ml/ha',      'Drain field + light trap'),
  ('Pink Bollworm',    'गुलाबी सुंडी', 'Cotton',            'pest',    'high',   'Entry holes in bolls, pink stained lint',                       'Destroy crop residues. Pheromone traps.',   'Chlorpyrifos 20 EC @ 2L/ha',        'Pheromone trap 5/acre'),
  ('Rice Blast',       'झुलसा रोग',   'Rice',              'disease', 'high',   'Diamond-shaped gray lesions on leaves, neck rotting',           'Drain water. Balanced N fertiliser.',       'Tricyclazole 75 WP @ 300g/ha',      'Resistant varieties'),
  ('Wheat Rust',       'रतुआ',         'Wheat',             'disease', 'medium', 'Orange/yellow/black pustules on leaves',                         'Early sowing. Use resistant varieties.',     'Propiconazole 25 EC @ 500ml/ha',    'Use HD-3086 variety'),
  ('Fall Armyworm',    'सेना कीट',    'Maize',             'pest',    'high',   'Window pane feeding, ragged holes, frass in whorl',             'Sand+lime in whorl. Early planting.',       'Emamectin 5 SG @ 200g/ha',          'Neem extract 5%'),
  ('Whitefly',         'सफेद मक्खी',  'Tomato, Cotton',    'pest',    'medium', 'Leaf curling, yellowing, sticky underside',                     'Yellow sticky traps. Remove infected plants.','Thiamethoxam 25 WG @ 100g/acre',   'Reflective mulch'),
  ('Powdery Mildew',   'चूर्णिल आसिता','Cucurbits, Peas',  'disease', 'low',    'White talcum-like powder on upper leaf surface',                 'Good air circulation. Avoid overhead water.','Wettable Sulphur 80 WP @ 3g/L',     'Milk spray 1:9 ratio');

-- ============================================
-- TABLE 4: government_schemes
-- Scheme details for the schemes page
-- ============================================
CREATE TABLE IF NOT EXISTS government_schemes (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  scheme_name VARCHAR(200) NOT NULL,
  short_name  VARCHAR(50),
  category    ENUM('financial','insurance','irrigation','technology','market') NOT NULL,
  benefit     TEXT,
  eligibility TEXT,
  premium_pct DECIMAL(4,2),        -- insurance premium %
  amount      VARCHAR(100),        -- benefit amount
  website     VARCHAR(300),
  helpline    VARCHAR(30),
  is_central  BOOLEAN DEFAULT TRUE -- TRUE=Central, FALSE=State
);

INSERT INTO government_schemes
  (scheme_name, short_name, category, benefit, eligibility, amount, website, helpline, is_central)
VALUES
  ('Pradhan Mantri Kisan Samman Nidhi', 'PM-KISAN',   'financial',   '₹6,000/year in 3 instalments directly to bank account', 'Small and marginal farmers owning cultivable land', '₹6,000/year', 'https://pmkisan.gov.in',          '155261',         TRUE),
  ('Pradhan Mantri Fasal Bima Yojana',  'PMFBY',      'insurance',   'Crop insurance against natural disasters and pests',       'All farmers growing notified crops',               '2% premium',  'https://pmfby.gov.in',            '1800-200-7710',  TRUE),
  ('Kisan Credit Card',                 'KCC',        'financial',   'Short-term credit at 4% interest for farming needs',      'All farmers with land records',                    '4% interest', 'https://www.nabard.org',          'Nearest bank',   TRUE),
  ('PM Krishi Sinchayee Yojana',        'PMKSY',      'irrigation',  '55% subsidy on drip/sprinkler irrigation systems',        'All farmers — priority to small/marginal farmers', '55% subsidy', 'https://pmksy.gov.in',            NULL,             TRUE),
  ('Soil Health Card Scheme',           'SHC',        'technology',  'Free soil testing every 2 years with nutrient report',    'All farmers',                                      'Free',        'https://soilhealth.dac.gov.in',   NULL,             TRUE),
  ('National Agriculture Market',       'eNAM',       'market',      'Online mandi platform — sell to buyers across India',     'Farmers registered with local APMC mandi',        'Free',        'https://enam.gov.in',             NULL,             TRUE),
  ('Rashtriya Krishi Vikas Yojana',     'RKVY',       'financial',   'Grants for agriculture infra and agri-startups',          'States — applied through agriculture department',   'Varies',      'https://rkvy.nic.in',             NULL,             TRUE);

-- ============================================
-- TABLE 5: contact_queries
-- Stores messages submitted via contact form
-- ============================================
CREATE TABLE IF NOT EXISTS contact_queries (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  phone       VARCHAR(15),
  email       VARCHAR(150),
  state       VARCHAR(60),
  topic       VARCHAR(100),
  message     TEXT NOT NULL,
  status      ENUM('new','in_progress','resolved') DEFAULT 'new',
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at  TIMESTAMP NULL
);

-- ============================================
-- TABLE 6: market_prices
-- Mandi prices for common crops
-- ============================================
CREATE TABLE IF NOT EXISTS market_prices (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  crop_name   VARCHAR(100) NOT NULL,
  state       VARCHAR(60)  NOT NULL,
  mandi       VARCHAR(100),
  price_min   DECIMAL(8,2),   -- ₹ per quintal
  price_max   DECIMAL(8,2),
  price_modal DECIMAL(8,2),   -- most common traded price
  recorded_on DATE NOT NULL
);

INSERT INTO market_prices (crop_name, state, mandi, price_min, price_max, price_modal, recorded_on) VALUES
  ('Wheat',    'Punjab',       'Ludhiana',  2100, 2250, 2180, CURDATE()),
  ('Rice',     'Haryana',      'Karnal',    1900, 2100, 2020, CURDATE()),
  ('Cotton',   'Maharashtra',  'Akola',     6200, 6800, 6500, CURDATE()),
  ('Maize',    'Karnataka',    'Davangere', 1600, 1800, 1700, CURDATE()),
  ('Soybean',  'MP',           'Indore',    3900, 4200, 4050, CURDATE()),
  ('Mustard',  'Rajasthan',    'Kota',      4800, 5200, 5000, CURDATE()),
  ('Groundnut','Gujarat',      'Rajkot',    5000, 5600, 5300, CURDATE()),
  ('Onion',    'Maharashtra',  'Nashik',     800, 1400, 1100, CURDATE());

-- ============================================
-- USEFUL ADMIN QUERIES (run in phpMyAdmin)
-- ============================================

-- View all new contact queries:
-- SELECT * FROM contact_queries WHERE status = 'new' ORDER BY submitted_at DESC;

-- View crop recommendations for clay soil in kharif:
-- SELECT crop_name, min_rainfall, max_rainfall FROM crop_data WHERE soil_type='clay' AND season='kharif';

-- View today's market prices:
-- SELECT crop_name, state, price_modal FROM market_prices WHERE recorded_on = CURDATE();

-- Mark a query as resolved:
-- UPDATE contact_queries SET status='resolved', resolved_at=NOW() WHERE id=1;
