-- Create leads table for form submissions
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  cognome TEXT NOT NULL,
  nome_societa TEXT,
  email TEXT NOT NULL,
  telefono TEXT,
  settore TEXT,
  servizi_offerti TEXT,
  indirizzo TEXT,
  colori_preferiti TEXT,
  descrizione_business TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (for form submissions without auth)
CREATE POLICY "Allow public inserts" 
ON public.leads 
FOR INSERT 
WITH CHECK (true);

-- Only allow backend/edge functions to read (via service role)
CREATE POLICY "Allow service role read" 
ON public.leads 
FOR SELECT 
USING (false);