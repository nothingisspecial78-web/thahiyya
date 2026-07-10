-- Enable pgcrypto extension for uuid generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. profiles table
CREATE TABLE public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
    full_name text,
    email text,
    phone text,
    role text CHECK (role IN ('super_admin', 'admin', 'collector', 'student', 'gulf_coordinator', 'foreign_donor')),
    admission_no text,
    class_name text,
    department text,
    country text,
    gulf_chapter_id uuid, -- Reference added later
    status text DEFAULT 'pending',
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. students table
CREATE TABLE public.students (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    admission_no text UNIQUE,
    full_name text,
    class_name text,
    department text,
    phone text,
    email text,
    status text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. gulf_chapters table
CREATE TABLE public.gulf_chapters (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_name text,
    country text,
    city text,
    coordinator_id uuid REFERENCES public.profiles(id),
    contact_phone text,
    contact_email text,
    status text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Add foreign key constraints after tables exist
ALTER TABLE public.profiles
ADD CONSTRAINT fk_profiles_gulf_chapter FOREIGN KEY (gulf_chapter_id) REFERENCES public.gulf_chapters(id);

-- 4. campaigns table
CREATE TABLE public.campaigns (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title text,
    description text,
    target_amount numeric,
    minimum_amount numeric,
    fixed_amount numeric,
    campaign_type text,
    donation_scope text CHECK (donation_scope IN ('domestic', 'foreign', 'both')),
    start_date date,
    end_date date,
    status text,
    created_by uuid REFERENCES public.profiles(id),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. donations table
CREATE TABLE public.donations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    receipt_no text UNIQUE,
    donor_type text CHECK (donor_type IN ('student', 'local_donor', 'foreign_donor', 'gulf_group', 'alumni')),
    donor_name text,
    admission_no text,
    student_id uuid REFERENCES public.students(id),
    campaign_id uuid REFERENCES public.campaigns(id),
    amount numeric,
    currency text DEFAULT 'INR',
    exchange_rate numeric DEFAULT 1,
    amount_in_inr numeric,
    country text,
    gulf_chapter_id uuid REFERENCES public.gulf_chapters(id),
    payment_method text,
    payment_status text DEFAULT 'pending',
    collector_id uuid REFERENCES public.profiles(id),
    coordinator_id uuid REFERENCES public.profiles(id),
    transaction_id text,
    bank_reference_no text,
    screenshot_url text,
    transfer_proof_url text,
    notes text,
    paid_at timestamp with time zone,
    verified_by uuid REFERENCES public.profiles(id),
    verified_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. receipts table
CREATE TABLE public.receipts (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    donation_id uuid REFERENCES public.donations(id),
    receipt_no text UNIQUE,
    receipt_type text CHECK (receipt_type IN ('domestic', 'foreign')),
    pdf_url text,
    issued_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. audit_logs table
CREATE TABLE public.audit_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES public.profiles(id),
    action text,
    details jsonb,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Setup for realtime
alter publication supabase_realtime add table public.donations;
alter publication supabase_realtime add table public.campaigns;
