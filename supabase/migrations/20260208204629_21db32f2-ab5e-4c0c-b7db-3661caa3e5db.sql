-- Drop the misleading "Allow service role read" policy
DROP POLICY IF EXISTS "Allow service role read" ON public.leads;

-- Create a proper SELECT policy that only allows service role access
-- This ensures leads can be read by backend services (edge functions, webhooks) 
-- but not by public/authenticated users directly
CREATE POLICY "Service role can read leads" 
ON public.leads 
FOR SELECT 
TO service_role
USING (true);

-- Add explicit deny policy for public/anon SELECT access
CREATE POLICY "Deny public reads" 
ON public.leads 
FOR SELECT 
TO anon, authenticated
USING (false);