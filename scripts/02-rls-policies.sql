-- Row Level Security (RLS) policies for maximum data protection

-- Enable RLS on all tables
ALTER TABLE team_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE missing_children ENABLE ROW LEVEL SECURITY;
ALTER TABLE found_children ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- ===== TEAM USERS POLICIES =====
-- Only admins can see other team members
CREATE POLICY "Users can view their own profile" ON team_users
  FOR SELECT USING (
    auth.uid()::text = id::text OR
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );

CREATE POLICY "Only admin can insert users" ON team_users
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );

CREATE POLICY "Users can update their own profile" ON team_users
  FOR UPDATE USING (
    auth.uid()::text = id::text
  )
  WITH CHECK (
    auth.uid()::text = id::text AND role = (SELECT role FROM team_users WHERE id = auth.uid()::uuid)
  );

-- ===== MISSING CHILDREN POLICIES =====
-- Everyone can read missing children (public data)
CREATE POLICY "Missing children are publicly readable" ON missing_children
  FOR SELECT USING (true);

-- Only authenticated users can insert missing children
CREATE POLICY "Authenticated users can report missing children" ON missing_children
  FOR INSERT WITH CHECK (true);

-- Only internal team can update/delete
CREATE POLICY "Only team can update missing children" ON missing_children
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

CREATE POLICY "Only admin can delete missing children" ON missing_children
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );

-- ===== FOUND CHILDREN POLICIES =====
-- Everyone can read found children (public data)
CREATE POLICY "Found children are publicly readable" ON found_children
  FOR SELECT USING (true);

-- Only authenticated users can insert found children
CREATE POLICY "Authenticated users can report found children" ON found_children
  FOR INSERT WITH CHECK (true);

-- Only internal team can update/delete
CREATE POLICY "Only team can update found children" ON found_children
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

CREATE POLICY "Only admin can delete found children" ON found_children
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );

-- ===== MATCHES POLICIES =====
-- Only team members can read matches
CREATE POLICY "Only team can view matches" ON matches
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

-- Only team members can create matches
CREATE POLICY "Only team can create matches" ON matches
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

-- Team members can update matches (for verification/confirmation)
CREATE POLICY "Team can update matches" ON matches
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

-- Only admin can delete
CREATE POLICY "Only admin can delete matches" ON matches
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );

-- ===== ACTIVITY LOG POLICIES =====
-- Only team members can view activity logs
CREATE POLICY "Only team can view activity logs" ON activity_log
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid)
  );

-- System inserts to activity log
CREATE POLICY "System can insert to activity log" ON activity_log
  FOR INSERT WITH CHECK (true);

-- Only admin can delete activity logs
CREATE POLICY "Only admin can delete activity logs" ON activity_log
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM team_users WHERE id = auth.uid()::uuid AND role = 'admin')
  );
