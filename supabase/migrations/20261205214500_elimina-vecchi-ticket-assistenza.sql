-- Rimozione del vecchio modulo di assistenza (sostituito dall'area clienti del CRM).
-- Decisione del titolare (5/12/2026): i vecchi ticket non servono più.
-- Il bucket "assistance-files" è già privato e senza accessi anonimi (migrazione 20261205213000);
-- i suoi file si eliminano dal pannello Storage, perché Supabase non consente di cancellarli via SQL.
DROP TABLE IF EXISTS public.assistance_requests;
