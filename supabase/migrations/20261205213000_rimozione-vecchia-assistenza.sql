-- Rimozione del vecchio modulo di assistenza (sostituito dall'area clienti del CRM).
-- Decisione del titolare (5/12/2026): i vecchi ticket e i file caricati non servono più.

-- 1. Vecchi ticket: tabella eliminata con tutto il contenuto
DROP TABLE IF EXISTS public.assistance_requests;

-- 2. Bucket dei file: subito privato e senza accessi anonimi.
--    I file si eliminano dal pannello Storage (Supabase non permette di cancellarli via SQL),
--    poi il bucket vuoto si può eliminare.
UPDATE storage.buckets SET public = false WHERE id = 'assistance-files';
DROP POLICY IF EXISTS "Allow anonymous uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public reads on assistance files" ON storage.objects;

-- 3. Lead del sito: limite di lunghezza dei campi (NOT VALID = le righe già presenti non vengono controllate)
ALTER TABLE public.leads
  ADD CONSTRAINT leads_lunghezza_campi CHECK (
    char_length(nome) <= 200 AND char_length(cognome) <= 200 AND char_length(email) <= 200
    AND char_length(coalesce(nome_societa, '')) <= 300 AND char_length(coalesce(telefono, '')) <= 50
    AND char_length(coalesce(settore, '')) <= 500 AND char_length(coalesce(servizi_offerti, '')) <= 500
    AND char_length(coalesce(indirizzo, '')) <= 500 AND char_length(coalesce(colori_preferiti, '')) <= 500
    AND char_length(coalesce(descrizione_business, '')) <= 2000
  ) NOT VALID;
