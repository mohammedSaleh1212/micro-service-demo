-- This script runs automatically when the Postgres container starts
CREATE TABLE IF NOT EXISTS appointments (
    id SERIAL PRIMARY KEY,
    user_email VARCHAR(255) NOT NULL,
    slot_time TIMESTAMP NOT NULL,
    status VARCHAR(50) DEFAULT 'CONFIRMED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);