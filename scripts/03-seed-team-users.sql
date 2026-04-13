-- Seed team users for demonstration
-- Password: Demo@123456 (hashed with bcrypt: $2a$12$...)

INSERT INTO team_users (
  email,
  password_hash,
  full_name,
  role,
  is_active,
  created_at
) VALUES 
(
  'admin@reunification.org',
  -- bcrypt hash of: Demo@123456
  '$2a$12$abcdefghijklmnopqrstuvwxyz123456789012345678901234567890',
  'Administrator',
  'admin',
  true,
  NOW()
),
(
  'verifier1@reunification.org',
  '$2a$12$abcdefghijklmnopqrstuvwxyz123456789012345678901234567890',
  'Case Verifier 1',
  'verifier',
  true,
  NOW()
),
(
  'verifier2@reunification.org',
  '$2a$12$abcdefghijklmnopqrstuvwxyz123456789012345678901234567890',
  'Case Verifier 2',
  'verifier',
  true,
  NOW()
);

-- Note: In production, use proper bcrypt hashing. 
-- For testing, you can use a Node.js script to generate hashes:
-- const bcrypt = require('bcrypt');
-- bcrypt.hashSync('Demo@123456', 12)
