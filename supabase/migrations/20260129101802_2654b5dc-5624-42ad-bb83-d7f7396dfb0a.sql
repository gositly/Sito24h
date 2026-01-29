-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Allow public inserts" ON public.leads;

-- Create a more restrictive policy that still allows public inserts
-- but validates that required fields are provided
CREATE POLICY "Allow public inserts with validation" 
ON public.leads 
FOR INSERT 
TO anon, authenticated
WITH CHECK (
  -- Ensure required fields are not empty
  nome IS NOT NULL AND nome <> '' AND
  cognome IS NOT NULL AND cognome <> '' AND
  email IS NOT NULL AND email <> '' AND
  -- Basic email format check
  email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
);