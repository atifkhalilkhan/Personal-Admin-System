-- Add user_id column to all data tables for proper data isolation
-- This ensures each admin only sees their own data

-- Add user_id to companies table
ALTER TABLE companies ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to clients table
ALTER TABLE clients ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to skills table
ALTER TABLE skills ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to todos table
ALTER TABLE todos ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to passwords table
ALTER TABLE passwords ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to transactions table
ALTER TABLE transactions ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to files table
ALTER TABLE files ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Add user_id to reports table
ALTER TABLE reports ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Assign existing data to the first admin user (oldest account)
DO $$
DECLARE
  first_admin_id UUID;
BEGIN
  -- Get the first admin user ID
  SELECT id INTO first_admin_id FROM profiles WHERE role = 'admin' ORDER BY created_at ASC LIMIT 1;
  
  IF first_admin_id IS NOT NULL THEN
    -- Update all tables to assign existing data to first admin
    UPDATE companies SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE clients SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE skills SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE todos SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE passwords SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE transactions SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE files SET user_id = first_admin_id WHERE user_id IS NULL;
    UPDATE reports SET user_id = first_admin_id WHERE user_id IS NULL;
  END IF;
END $$;

-- Make user_id NOT NULL after assigning existing data
ALTER TABLE companies ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE clients ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE skills ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE todos ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE passwords ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE transactions ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE files ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE reports ALTER COLUMN user_id SET NOT NULL;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_companies_user_id ON companies(user_id);
CREATE INDEX IF NOT EXISTS idx_clients_user_id ON clients(user_id);
CREATE INDEX IF NOT EXISTS idx_skills_user_id ON skills(user_id);
CREATE INDEX IF NOT EXISTS idx_todos_user_id ON todos(user_id);
CREATE INDEX IF NOT EXISTS idx_passwords_user_id ON passwords(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_files_user_id ON files(user_id);
CREATE INDEX IF NOT EXISTS idx_reports_user_id ON reports(user_id);

-- Drop old RLS policies
DROP POLICY IF EXISTS "Admin full access to companies" ON companies;
DROP POLICY IF EXISTS "Admin full access to clients" ON clients;
DROP POLICY IF EXISTS "Admin full access to skills" ON skills;
DROP POLICY IF EXISTS "Admin full access to todos" ON todos;
DROP POLICY IF EXISTS "Admin full access to passwords" ON passwords;
DROP POLICY IF EXISTS "Admin full access to transactions" ON transactions;
DROP POLICY IF EXISTS "Admin full access to files" ON files;
DROP POLICY IF EXISTS "Admin full access to reports" ON reports;

-- Create new RLS policies that filter by user_id
CREATE POLICY "Users can manage their own companies"
  ON companies FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own clients"
  ON clients FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own skills"
  ON skills FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own todos"
  ON todos FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own passwords"
  ON passwords FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own transactions"
  ON transactions FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own files"
  ON files FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage their own reports"
  ON reports FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());