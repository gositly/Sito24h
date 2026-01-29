-- Add restrictive UPDATE policy - deny all updates to leads (only service role can update)
CREATE POLICY "Deny public updates" 
ON public.leads 
FOR UPDATE 
TO anon, authenticated
USING (false)
WITH CHECK (false);

-- Add restrictive DELETE policy - deny all deletes to leads (only service role can delete)
CREATE POLICY "Deny public deletes" 
ON public.leads 
FOR DELETE 
TO anon, authenticated
USING (false);