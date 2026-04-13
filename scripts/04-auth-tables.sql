-- Add password_hash column to team_users if it doesn't exist
ALTER TABLE team_users ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- Create sessions table for managing team member sessions
CREATE TABLE IF NOT EXISTS team_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES team_users(id) ON DELETE CASCADE,
  session_token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT
);

-- Create index for session lookups
CREATE INDEX IF NOT EXISTS idx_team_sessions_user_id ON team_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_team_sessions_token ON team_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_team_sessions_expires ON team_sessions(expires_at);

-- Enable RLS on sessions table
ALTER TABLE team_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only see their own sessions
CREATE POLICY team_sessions_own_policy ON team_sessions
  FOR SELECT USING (user_id = auth.uid());

-- Create audit log table
CREATE TABLE IF NOT EXISTS auth_audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES team_users(id),
  action TEXT NOT NULL,
  details JSONB,
  ip_address TEXT,
  success BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for audit logs
CREATE INDEX IF NOT EXISTS idx_auth_audit_log_user ON auth_audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_auth_audit_log_created ON auth_audit_log(created_at);

-- Enable RLS on audit log (only admins can view)
ALTER TABLE auth_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY auth_audit_log_admin_policy ON auth_audit_log
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM team_users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
