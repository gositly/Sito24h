DROP POLICY IF EXISTS "Allow anonymous uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public reads on assistance files" ON storage.objects;
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public.assistance_requests;
ALTER TABLE public.leads
  ADD CONSTRAINT leads_lunghezza_campi CHECK (
    char_length(nome) <= 200 AND char_length(cognome) <= 200 AND char_length(email) <= 200
    AND char_length(coalesce(nome_societa, '')) <= 300 AND char_length(coalesce(telefono, '')) <= 50
    AND char_length(coalesce(settore, '')) <= 500 AND char_length(coalesce(servizi_offerti, '')) <= 500
    AND char_length(coalesce(indirizzo, '')) <= 500 AND char_length(coalesce(colori_preferiti, '')) <= 500
    AND char_length(coalesce(descrizione_business, '')) <= 2000
  ) NOT VALID;