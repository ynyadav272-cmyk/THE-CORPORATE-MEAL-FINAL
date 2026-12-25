-- ====================================================================
-- The Corporate Meal — Initial schema (V1)
-- ====================================================================

-- Companies (corporate clients)
CREATE TABLE companies (
    id               BIGSERIAL PRIMARY KEY,
    name             VARCHAR(200) NOT NULL,
    gst_number       VARCHAR(50),
    email_domain     VARCHAR(100),
    subsidy_amount   NUMERIC(10,2) DEFAULT 0,
    billing_email    VARCHAR(255),
    created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- Offices (delivery hubs)
CREATE TABLE offices (
    id              BIGSERIAL PRIMARY KEY,
    company_id      BIGINT REFERENCES companies(id),
    name            VARCHAR(200) NOT NULL,
    address         TEXT,
    city            VARCHAR(100),
    pincode         VARCHAR(10),
    lat             NUMERIC(9,6),
    lng             NUMERIC(9,6),
    delivery_slot   TIME,
    contact_person  VARCHAR(150),
    contact_phone   VARCHAR(20),
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Users (all roles)
CREATE TABLE users (
    id              BIGSERIAL PRIMARY KEY,
    email           VARCHAR(255) UNIQUE NOT NULL,
    phone           VARCHAR(20) UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    full_name       VARCHAR(150) NOT NULL,
    role            VARCHAR(30) NOT NULL DEFAULT 'EMPLOYEE',
    photo_url       TEXT,
    email_verified  BOOLEAN DEFAULT FALSE,
    phone_verified  BOOLEAN DEFAULT FALSE,
    is_active       BOOLEAN DEFAULT TRUE,
    company_id      BIGINT REFERENCES companies(id),
    office_id       BIGINT REFERENCES offices(id),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_company ON users(company_id);

-- User dietary preferences
CREATE TABLE user_preferences (
    user_id         BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    diet_type       VARCHAR(20),
    allergens       TEXT,
    protein_goal_g  INT,
    calorie_goal    INT,
    activity_level  VARCHAR(20),
    height_cm       INT,
    weight_kg       NUMERIC(5,2),
    fitness_goal    VARCHAR(30),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Refresh tokens
CREATE TABLE refresh_tokens (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT REFERENCES users(id) ON DELETE CASCADE,
    token_hash  VARCHAR(255) UNIQUE NOT NULL,
    expires_at  TIMESTAMPTZ NOT NULL,
    revoked     BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_refresh_user ON refresh_tokens(user_id);

-- Meals (catalog)
CREATE TABLE meals (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(200) NOT NULL,
    description     TEXT,
    image_url       TEXT,
    diet_type       VARCHAR(20),
    cuisine         VARCHAR(50),
    protein_g       NUMERIC(5,2),
    carbs_g         NUMERIC(5,2),
    fats_g          NUMERIC(5,2),
    calories        INT,
    allergens       TEXT,
    ingredients     TEXT,
    tier            VARCHAR(10),
    is_active       BOOLEAN DEFAULT TRUE,
    avg_rating      NUMERIC(3,2) DEFAULT 0,
    rating_count    INT DEFAULT 0,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_meals_active ON meals(is_active);

-- Weekly meal scheduling
CREATE TABLE meal_schedule (
    id          BIGSERIAL PRIMARY KEY,
    meal_id     BIGINT REFERENCES meals(id),
    serve_date  DATE NOT NULL,
    slot        VARCHAR(20),
    tier        VARCHAR(10),
    UNIQUE(serve_date, slot, tier, meal_id)
);

-- Plans
CREATE TABLE plans (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    tier            VARCHAR(10),
    duration_days   INT,
    meals_per_day   INT DEFAULT 1,
    price           NUMERIC(10,2) NOT NULL,
    description     TEXT,
    is_active       BOOLEAN DEFAULT TRUE
);

-- Subscriptions
CREATE TABLE subscriptions (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT REFERENCES users(id),
    plan_id          BIGINT REFERENCES plans(id),
    start_date       DATE NOT NULL,
    end_date         DATE NOT NULL,
    status           VARCHAR(20),
    auto_renew       BOOLEAN DEFAULT TRUE,
    total_paid       NUMERIC(10,2),
    razorpay_sub_id  VARCHAR(100),
    created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sub_user_status ON subscriptions(user_id, status);

-- Skip dates
CREATE TABLE subscription_skips (
    id               BIGSERIAL PRIMARY KEY,
    subscription_id  BIGINT REFERENCES subscriptions(id) ON DELETE CASCADE,
    skip_date        DATE NOT NULL,
    reason           VARCHAR(255),
    refund_credited  BOOLEAN DEFAULT FALSE,
    created_at       TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(subscription_id, skip_date)
);

-- Orders (per-meal, per-day)
CREATE TABLE orders (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT REFERENCES users(id),
    subscription_id BIGINT REFERENCES subscriptions(id),
    meal_id         BIGINT REFERENCES meals(id),
    office_id       BIGINT REFERENCES offices(id),
    serve_date      DATE NOT NULL,
    slot            VARCHAR(20),
    status          VARCHAR(20),
    qr_code         VARCHAR(255),
    picked_up_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_orders_user_date ON orders(user_id, serve_date);
CREATE INDEX idx_orders_office_date ON orders(office_id, serve_date);

-- Meal ratings
CREATE TABLE meal_ratings (
    id          BIGSERIAL PRIMARY KEY,
    order_id    BIGINT UNIQUE REFERENCES orders(id),
    user_id     BIGINT REFERENCES users(id),
    meal_id     BIGINT REFERENCES meals(id),
    rating      INT CHECK (rating BETWEEN 1 AND 5),
    feedback    TEXT,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Payments
CREATE TABLE payments (
    id                  BIGSERIAL PRIMARY KEY,
    user_id             BIGINT REFERENCES users(id),
    subscription_id     BIGINT REFERENCES subscriptions(id),
    amount              NUMERIC(10,2),
    currency            VARCHAR(5) DEFAULT 'INR',
    razorpay_order_id   VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    status              VARCHAR(20),
    invoice_url         TEXT,
    created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Wallets
CREATE TABLE wallets (
    user_id     BIGINT PRIMARY KEY REFERENCES users(id),
    balance     NUMERIC(10,2) DEFAULT 0,
    updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE wallet_transactions (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT REFERENCES users(id),
    amount      NUMERIC(10,2),
    type        VARCHAR(30),
    reference   VARCHAR(100),
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- SEED DATA — for demo / local development
-- ====================================================================

-- Sample company + office
INSERT INTO companies (name, gst_number, email_domain, subsidy_amount, billing_email) VALUES
('Demo Tech Solutions', '27AABCD1234E1Z5', 'demotech.com', 50.00, 'billing@demotech.com');

INSERT INTO offices (company_id, name, address, city, pincode, delivery_slot, contact_person, contact_phone) VALUES
(1, 'Demo Tech HQ', '5th Floor, Tech Park, Hinjewadi Phase 3', 'Pune', '411057', '12:30:00', 'Reception Desk', '+91-9876543210');

-- Plans
INSERT INTO plans (name, tier, duration_days, meals_per_day, price, description, is_active) VALUES
('Lite Weekly',     'LITE',  5,  1,  745.00, '5 lunches, 25g protein each',          TRUE),
('Lite Monthly',    'LITE',  22, 1, 3278.00, '22 lunches, 25g protein each',         TRUE),
('Pro Weekly',      'PRO',   5,  1,  995.00, '5 lunches, 40g protein each (popular)', TRUE),
('Pro Monthly',     'PRO',   22, 1, 4378.00, '22 lunches, 40g protein each (popular)', TRUE),
('Pro Quarterly',   'PRO',   66, 1,12540.00, '66 lunches, 5% off, 40g protein each', TRUE),
('Elite Weekly',    'ELITE', 5,  1, 1245.00, '5 lunches, 60g protein each',          TRUE),
('Elite Monthly',   'ELITE', 22, 1, 5478.00, '22 lunches, 60g protein each',         TRUE);

-- Sample meals
INSERT INTO meals (name, description, image_url, diet_type, cuisine, protein_g, carbs_g, fats_g, calories, allergens, ingredients, tier, is_active) VALUES
('Paneer Tikka Bowl',     'Marinated paneer with brown rice, mixed veggies', '/images/paneer-tikka.jpg', 'VEG',      'INDIAN',       42, 55, 14, 530, 'DAIRY',         'paneer,brown rice,bell pepper,onion,spices', 'PRO',   TRUE),
('Chicken Tikka Wrap',    'Whole-wheat wrap with chicken tikka and salad',   '/images/chicken-wrap.jpg', 'NON_VEG',  'INDIAN',       38, 48, 12, 480, NULL,            'chicken,wrap,lettuce,onion,yogurt sauce',   'PRO',   TRUE),
('Quinoa Power Bowl',     'Quinoa, chickpeas, roasted veggies, tahini',      '/images/quinoa-bowl.jpg',  'VEGAN',    'MEDITERRANEAN', 28, 60, 11, 470, NULL,            'quinoa,chickpeas,sweet potato,tahini,kale','LITE',  TRUE),
('Grilled Salmon Plate',  'Grilled salmon, brown rice, steamed broccoli',    '/images/salmon.jpg',       'NON_VEG',  'CONTINENTAL',  60, 45, 18, 600, 'SEAFOOD',       'salmon,brown rice,broccoli,olive oil',     'ELITE', TRUE),
('Egg White Omelette Bowl','Egg-white omelette, oats, fruit',                '/images/egg-white.jpg',    'EGGETARIAN','CONTINENTAL', 35, 50, 8,  430, 'EGG',           'egg whites,oats,banana,berries',           'PRO',   TRUE),
('Lentil Protein Bowl',   'High-protein dal with millet rice',               '/images/lentil-bowl.jpg',  'VEG',      'INDIAN',       30, 65, 9,  490, NULL,            'lentils,millet,spinach,spices',            'LITE',  TRUE);

-- Sample admin user (password: admin123, bcrypt hash)
-- Hash for 'admin123' = $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
INSERT INTO users (email, password_hash, full_name, role, email_verified, is_active) VALUES
('admin@corporatemeal.test', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Demo Admin', 'SUPER_ADMIN', TRUE, TRUE);

-- ====================================================================
-- End V1
-- ====================================================================
