/*
  # Create account applications table

  1. New Tables
    - `account_applications`
      - `id` (uuid, primary key) - Unique identifier for each application
      - `first_name` (text) - Applicant's first name
      - `last_name` (text) - Applicant's last name
      - `email` (text) - Applicant's email address
      - `phone` (text) - Applicant's phone number
      - `company` (text, nullable) - Company name if applicable
      - `investor_type` (text) - Type of investor (individual, institutional, family_office)
      - `investment_amount` (text) - Expected investment amount range
      - `accredited_investor` (boolean) - Whether applicant is an accredited investor
      - `investment_experience` (text) - Description of investment experience
      - `status` (text) - Application status (pending, reviewing, approved, rejected)
      - `created_at` (timestamptz) - Application submission timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `account_applications` table
    - Add policy for public insert (anyone can submit an application)
    - Add policy for authenticated staff to view all applications
*/

CREATE TABLE IF NOT EXISTS account_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company text,
  investor_type text NOT NULL,
  investment_amount text NOT NULL,
  accredited_investor boolean NOT NULL DEFAULT false,
  investment_experience text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE account_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an application"
  ON account_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all applications"
  ON account_applications
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update applications"
  ON account_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_account_applications_email ON account_applications(email);
CREATE INDEX IF NOT EXISTS idx_account_applications_status ON account_applications(status);
CREATE INDEX IF NOT EXISTS idx_account_applications_created_at ON account_applications(created_at DESC);
