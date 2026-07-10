-- Enable RLS for all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gulf_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Utility Function to get current user's role
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- Profiles Policies
-- Users can read their own profile
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT 
USING ( auth.uid() = id );

-- Admin/Super Admin can read all profiles
CREATE POLICY "Admins can view all profiles" 
ON public.profiles FOR SELECT 
USING ( public.get_user_role() IN ('admin', 'super_admin') );

-- Users can update their own profile
CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING ( auth.uid() = id );

-- Admins can update all profiles
CREATE POLICY "Admins can update all profiles" 
ON public.profiles FOR UPDATE 
USING ( public.get_user_role() IN ('admin', 'super_admin') );

-- Campaigns Policies
-- Public can view active campaigns
CREATE POLICY "Public can view campaigns" 
ON public.campaigns FOR SELECT 
USING ( true );

-- Admin/Super Admin can create and update campaigns
CREATE POLICY "Admins can insert campaigns" 
ON public.campaigns FOR INSERT 
WITH CHECK ( public.get_user_role() IN ('admin', 'super_admin') );

CREATE POLICY "Admins can update campaigns" 
ON public.campaigns FOR UPDATE 
USING ( public.get_user_role() IN ('admin', 'super_admin') );


-- Donations Policies
-- Students can see only their own donations.
CREATE POLICY "Students can view own donations" 
ON public.donations FOR SELECT 
USING ( 
    (public.get_user_role() = 'student' AND student_id IN (SELECT id FROM public.students WHERE email = (SELECT email FROM auth.users WHERE id = auth.uid())))
    OR (donor_type = 'student' AND donor_name = (SELECT full_name FROM public.profiles WHERE id = auth.uid()))
);

-- Collectors can see donations created by themselves.
CREATE POLICY "Collectors can view own collected donations" 
ON public.donations FOR SELECT 
USING ( 
    public.get_user_role() = 'collector' AND collector_id = auth.uid() 
);

-- Gulf coordinators can see only their own chapter donations.
CREATE POLICY "Gulf coordinators can view chapter donations" 
ON public.donations FOR SELECT 
USING ( 
    public.get_user_role() = 'gulf_coordinator' AND gulf_chapter_id = (SELECT gulf_chapter_id FROM public.profiles WHERE id = auth.uid()) 
);

-- Admin and super_admin can see all records.
CREATE POLICY "Admins can view all donations" 
ON public.donations FOR SELECT 
USING ( 
    public.get_user_role() IN ('admin', 'super_admin') 
);

-- Public users can insert donation requests (pending state)
CREATE POLICY "Public can insert donations" 
ON public.donations FOR INSERT 
WITH CHECK ( payment_status = 'pending' );

-- Only admin/super_admin can verify (update) payments.
CREATE POLICY "Admins can verify/update donations" 
ON public.donations FOR UPDATE 
USING ( 
    public.get_user_role() IN ('admin', 'super_admin') 
) WITH CHECK (
    public.get_user_role() IN ('admin', 'super_admin') 
);


-- Receipts Policies
-- Similar to donations read access
CREATE POLICY "Users can view related receipts"
ON public.receipts FOR SELECT
USING (
    donation_id IN (SELECT id FROM public.donations) -- RLS on donations restricts this subquery appropriately
);

CREATE POLICY "Admins can insert/update receipts"
ON public.receipts FOR ALL
USING ( public.get_user_role() IN ('admin', 'super_admin') );


-- Gulf Chapters Policies
CREATE POLICY "Public can view gulf chapters"
ON public.gulf_chapters FOR SELECT
USING (true);

CREATE POLICY "Admins can manage gulf chapters"
ON public.gulf_chapters FOR ALL
USING ( public.get_user_role() IN ('admin', 'super_admin') );


-- Students Policies
CREATE POLICY "Admins can manage students"
ON public.students FOR ALL
USING ( public.get_user_role() IN ('admin', 'super_admin') );


-- Audit Logs Policies
CREATE POLICY "Admins can view audit logs"
ON public.audit_logs FOR SELECT
USING ( public.get_user_role() IN ('admin', 'super_admin') );

CREATE POLICY "Admins can insert audit logs"
ON public.audit_logs FOR INSERT
WITH CHECK ( public.get_user_role() IN ('admin', 'super_admin') );
