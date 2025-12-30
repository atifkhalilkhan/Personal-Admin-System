-- Add data column to reports table to store report summary
ALTER TABLE reports ADD COLUMN IF NOT EXISTS data JSONB;