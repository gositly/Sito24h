-- Sicurezza: chiude gli accessi anonimi rimasti dal vecchio modulo di assistenza (non più usato dal sito).
-- Nessun dato viene cancellato: file e richieste restano consultabili dal pannello Supabase.

-- 1. Bucket dei file: non più pubblico, niente upload né letture/elenco anonimi
UPDATE storage.buckets SET public = false WHERE id = 'assistance-files';
DROP POLICY IF EXISTS "Allow anonymous uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public reads on assistance files" ON storage.objects;

-- 2. Richieste di assistenza: niente più inserimenti anonimi (la tabella e i dati restano)
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public.assistance_requests;

-- 3. Lead del sito: limite di lunghezza dei campi (NOT VALID = le righe già presenti non vengono controllate)
ALTER TABLE public.leads
  ADD CONSTRAINT leads_lunghezza_campi CHECK (
    char_length(nome) <= 200 AND char_length(cognome) <= 200 AND char_length(email) <= 200
    AND char_length(coalesce(nome_societa, '')) <= 300 AND char_length(coalesce(telefono, '')) <= 50
    AND char_length(coalesce(settore, '')) <= 500 AND char_length(coalesce(servizi_offerti, '')) <= 500
    AND char_length(coalesce(indirizzo, '')) <= 500 AND char_length(coalesce(colori_preferiti, '')) <= 500
    AND char_length(coalesce(descrizione_business, '')) <= 2000
  ) NOT VALID;
