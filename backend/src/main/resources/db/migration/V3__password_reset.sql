-- ====================================================================
-- The Corporate Meal — Forgot-password support (V3)
-- ====================================================================

CREATE TABLE password_reset_tokens (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  VARCHAR(255) UNIQUE NOT NULL,
    expires_at  TIMESTAMPTZ NOT NULL,
    used        BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_pwreset_user ON password_reset_tokens(user_id);
CREATE INDEX idx_pwreset_token ON password_reset_tokens(token_hash);

-- ====================================================================
-- End V3
-- ====================================================================
