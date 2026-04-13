-- Create tables for the Children Reunification Platform
-- This script creates the core tables and sets up basic structure

-- 1. Team Users (for internal dashboard access)
CREATE TABLE IF NOT EXISTS team_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT DEFAULT 'verifier', -- 'admin' or 'verifier'
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Missing Children (reported as lost/disappeared)
CREATE TABLE IF NOT EXISTS missing_children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  age INT,
  gender TEXT,
  description TEXT, -- physical description
  last_seen_location TEXT,
  last_seen_date DATE,
  photo_url TEXT,
  reporter_name TEXT NOT NULL,
  reporter_phone TEXT NOT NULL,
  reporter_email TEXT,
  additional_info TEXT,
  status TEXT DEFAULT 'open', -- 'open', 'found', 'closed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Found Children (reported as found/rescued)
CREATE TABLE IF NOT EXISTS found_children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT,
  last_name TEXT,
  estimated_age INT,
  gender TEXT,
  description TEXT, -- physical description
  found_location TEXT,
  found_date DATE,
  photo_url TEXT,
  finder_name TEXT NOT NULL,
  finder_phone TEXT NOT NULL,
  finder_email TEXT,
  additional_info TEXT,
  status TEXT DEFAULT 'unmatched', -- 'unmatched', 'matched', 'reunited'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Matches (potential reunifications)
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  missing_child_id UUID NOT NULL REFERENCES missing_children(id) ON DELETE CASCADE,
  found_child_id UUID NOT NULL REFERENCES found_children(id) ON DELETE CASCADE,
  confidence_score INT, -- 0-100, based on matching algorithm
  verified_by UUID REFERENCES team_users(id),
  confirmed_by UUID REFERENCES team_users(id),
  status TEXT DEFAULT 'pending', -- 'pending', 'verified', 'confirmed', 'rejected'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  verified_at TIMESTAMP WITH TIME ZONE,
  confirmed_at TIMESTAMP WITH TIME ZONE
);

-- 5. Activity Log (for audit trail)
CREATE TABLE IF NOT EXISTS activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES team_users(id),
  action TEXT NOT NULL, -- 'create', 'update', 'match', 'verify', 'confirm'
  entity_type TEXT NOT NULL, -- 'missing_child', 'found_child', 'match'
  entity_id UUID NOT NULL,
  changes JSONB,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_missing_children_status ON missing_children(status);
CREATE INDEX IF NOT EXISTS idx_missing_children_created ON missing_children(created_at);
CREATE INDEX IF NOT EXISTS idx_found_children_status ON found_children(status);
CREATE INDEX IF NOT EXISTS idx_found_children_created ON found_children(created_at);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);
CREATE INDEX IF NOT EXISTS idx_matches_missing_child ON matches(missing_child_id);
CREATE INDEX IF NOT EXISTS idx_matches_found_child ON matches(found_child_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_user ON activity_log(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_created ON activity_log(created_at);
CREATE INDEX IF NOT EXISTS idx_team_users_email ON team_users(email);
