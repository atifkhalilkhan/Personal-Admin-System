-- Update the trigger to prevent additional signups after first admin
-- This ensures the system remains single-admin only

-- Drop the existing triggers and function with CASCADE
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users CASCADE;
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users CASCADE;
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;

-- Create updated function that prevents additional signups
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  admin_count INTEGER;
BEGIN
  -- Check if an admin already exists
  SELECT COUNT(*) INTO admin_count FROM profiles WHERE role = 'admin';
  
  -- If an admin already exists, prevent signup
  IF admin_count > 0 THEN
    RAISE EXCEPTION 'System is limited to a single admin user. Signup is disabled.';
  END IF;
  
  -- Extract username from email (format: username@miaoda.com)
  INSERT INTO public.profiles (id, username, email, role)
  VALUES (
    NEW.id,
    SPLIT_PART(NEW.email, '@', 1),
    NEW.email,
    'admin'
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();