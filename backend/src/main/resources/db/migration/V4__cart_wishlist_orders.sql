-- ====================================================================
-- The Corporate Meal — Cart, Wishlist, and à la carte Orders (V4)
-- ====================================================================

-- Meals so far were only priced as part of weekly/monthly subscription
-- plans. A cart needs a per-item price, so add one and backfill it from
-- the tier (roughly plan-weekly-price / 5 meals), halved for beverages.
ALTER TABLE meals ADD COLUMN price NUMERIC(10,2) NOT NULL DEFAULT 0;

UPDATE meals SET price = CASE
    WHEN category = 'BEVERAGE' AND tier = 'LITE'  THEN 79.00
    WHEN category = 'BEVERAGE' AND tier = 'PRO'   THEN 129.00
    WHEN category = 'BEVERAGE' AND tier = 'ELITE' THEN 179.00
    WHEN tier = 'LITE'  THEN 149.00
    WHEN tier = 'PRO'   THEN 199.00
    WHEN tier = 'ELITE' THEN 249.00
    ELSE 149.00
END;

-- Cart: one row per (user, meal), quantity tracks how many.
CREATE TABLE cart_items (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    meal_id     BIGINT NOT NULL REFERENCES meals(id) ON DELETE CASCADE,
    quantity    INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, meal_id)
);

CREATE INDEX idx_cart_items_user ON cart_items(user_id);

-- Wishlist: one row per (user, meal), no quantity.
CREATE TABLE wishlist_items (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    meal_id     BIGINT NOT NULL REFERENCES meals(id) ON DELETE CASCADE,
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, meal_id)
);

CREATE INDEX idx_wishlist_items_user ON wishlist_items(user_id);

-- À la carte orders placed from the cart (separate from the existing
-- subscription-day `orders` table, which models scheduled meal delivery).
CREATE TABLE cart_orders (
    id            BIGSERIAL PRIMARY KEY,
    user_id       BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status        VARCHAR(20) NOT NULL DEFAULT 'PLACED',
    total_amount  NUMERIC(10,2) NOT NULL,
    created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_cart_orders_user ON cart_orders(user_id);

-- Line items snapshot name/price at time of order so later menu edits
-- don't retroactively change a customer's order history.
CREATE TABLE cart_order_items (
    id          BIGSERIAL PRIMARY KEY,
    order_id    BIGINT NOT NULL REFERENCES cart_orders(id) ON DELETE CASCADE,
    meal_id     BIGINT REFERENCES meals(id),
    meal_name   VARCHAR(200) NOT NULL,
    unit_price  NUMERIC(10,2) NOT NULL,
    quantity    INT NOT NULL,
    line_total  NUMERIC(10,2) NOT NULL
);

CREATE INDEX idx_cart_order_items_order ON cart_order_items(order_id);

-- ====================================================================
-- End V4
-- ====================================================================
