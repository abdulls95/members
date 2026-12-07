BEGIN;

-- resource_profiles was created without Row Level Security (0005). Enable and
-- force RLS like the other CORNOD tables, and allow read-only access only to
-- the API and worker roles that already hold SELECT on it.
ALTER TABLE public.resource_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_profiles FORCE ROW LEVEL SECURITY;

CREATE POLICY resource_profiles_service_read ON public.resource_profiles
  FOR SELECT TO cornod_app, cornod_worker USING (true);

COMMIT;
