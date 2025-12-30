-- Create user role enum
CREATE TYPE user_role AS ENUM ('admin');

-- Create profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT,
  role user_role NOT NULL DEFAULT 'admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create helper function to check admin
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Profiles RLS policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

-- Create trigger to sync auth.users to profiles
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, username, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.email,
    'admin'::user_role
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- Create companies table
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  website TEXT,
  hosting_info TEXT,
  domain_info TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  status TEXT DEFAULT 'active',
  bio TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create skills table
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  notes TEXT,
  resources TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create todo status enum
CREATE TYPE todo_status AS ENUM ('pending', 'completed', 'missed');

-- Create todo entity type enum
CREATE TYPE todo_entity_type AS ENUM ('company', 'client', 'skill', 'none');

-- Create todos table
CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  status todo_status NOT NULL DEFAULT 'pending',
  entity_type todo_entity_type NOT NULL DEFAULT 'none',
  entity_id UUID,
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create password category enum
CREATE TYPE password_category AS ENUM (
  'employee_email',
  'hosting',
  'domain',
  'google',
  'instagram',
  'facebook',
  'twitter',
  'linkedin',
  'youtube',
  'tiktok',
  'other'
);

-- Create passwords table (encrypted)
CREATE TABLE passwords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category password_category NOT NULL,
  username TEXT,
  encrypted_password TEXT NOT NULL,
  url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create transaction type enum
CREATE TYPE transaction_type AS ENUM ('income', 'expense');

-- Create transaction source enum
CREATE TYPE transaction_source AS ENUM ('company', 'client', 'other');

-- Create transactions table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type transaction_type NOT NULL,
  source transaction_source NOT NULL DEFAULT 'other',
  source_id UUID,
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create file category enum
CREATE TYPE file_category AS ENUM (
  'marketing',
  'branding',
  'development',
  'icons',
  'office',
  'general'
);

-- Create file entity type enum
CREATE TYPE file_entity_type AS ENUM ('company', 'client', 'skill');

-- Create files table
CREATE TABLE files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type file_entity_type NOT NULL,
  entity_id UUID NOT NULL,
  category file_category NOT NULL DEFAULT 'general',
  filename TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create reports table
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  file_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create wallet table (single row for balance tracking)
CREATE TABLE wallet (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  balance DECIMAL(10, 2) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert initial wallet record
INSERT INTO wallet (balance) VALUES (0);

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;
ALTER TABLE passwords ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet ENABLE ROW LEVEL SECURITY;

-- Create policies for all tables (admin only access)
CREATE POLICY "Admin full access to companies" ON companies
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to clients" ON clients
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to skills" ON skills
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to todos" ON todos
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to passwords" ON passwords
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to transactions" ON transactions
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to files" ON files
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to reports" ON reports
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Admin full access to wallet" ON wallet
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Create storage bucket for files
INSERT INTO storage.buckets (id, name, public)
VALUES ('app-8htq955mv401_files', 'app-8htq955mv401_files', false);

-- Storage policies for admin
CREATE POLICY "Admin can upload files" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'app-8htq955mv401_files' AND is_admin(auth.uid()));

CREATE POLICY "Admin can view files" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'app-8htq955mv401_files' AND is_admin(auth.uid()));

CREATE POLICY "Admin can delete files" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'app-8htq955mv401_files' AND is_admin(auth.uid()));

-- Create indexes for performance
CREATE INDEX idx_companies_name ON companies(name);
CREATE INDEX idx_clients_name ON clients(name);
CREATE INDEX idx_skills_name ON skills(name);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_due_date ON todos(due_date);
CREATE INDEX idx_todos_entity ON todos(entity_type, entity_id);
CREATE INDEX idx_passwords_category ON passwords(category);
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_source ON transactions(source, source_id);
CREATE INDEX idx_files_entity ON files(entity_type, entity_id);
CREATE INDEX idx_files_category ON files(category);