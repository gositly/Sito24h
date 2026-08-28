# Piano: correggere come appare Sito24h nei risultati Google

## Diagnosi (verificata)

Lo screenshot mostra due problemi, con cause diverse:

1. **Icona sbagliata (cuore arancione/blu invece del logo Sito24h)**
   - `public/favicon.png` è corretto (logo razzo Sito24h) ed è quello dichiarato in `index.html`.
   - Ma `public/favicon.ico` contiene ancora la **vecchia icona generica** (verificato estraendo l'immagine dal file .ico).
   - Google per la favicon nei risultati di ricerca scarica quasi sempre `/favicon.ico`, ignorando i `<link rel="icon">` PNG. Ecco perché in SERP appare l'icona sbagliata.

2. **Descrizione con "299€" invece di 399€**
   - Il sito live è già corretto: la home servita da https://sito24h.com/ riporta "a partire da 399€" in title, description e og:* (verificato con fetch live).
   - Google mostra ancora la **vecchia copia in cache**: lo snippet si aggiornerà alla prossima ri-scansione. L'ultima scansione risale a oggi 14:22 UTC e la sitemap è già stata inviata, quindi l'aggiornamento è in corso da solo.

## Modifiche previste

1. **`public/favicon.ico`** — rigenerarlo dal logo Sito24h (`public/favicon.png`): icona multi-size (16/32/48 px) con il razzo, al posto del cuore generico.
2. **`index.html`** — piccoli ritocchi head:
   - `lang="en"` → `lang="it"` (il sito è in italiano; aiuta Google a interpretare correttamente la pagina).
   - Rimozione dei commenti `TODO` residui e del meta `author` generico "Lovable".
3. Nessuna modifica a title/description: quelli live sono già corretti.

## Dopo il deploy

- Pubblicazione necessaria per rendere live il nuovo `favicon.ico`.
- **Tempistiche oneste**: Google aggiorna la favicon nella sua cache con tempi propri (da pochi giorni ad alcune settimane) e lo snippet testuale alla prossima scansione. Non è possibile forzare l'aggiornamento via API; si può solo attendere la ri-scansione, già favorita dalla sitemap inviata oggi.

## Note tecniche

- Generazione .ico con Pillow da `public/favicon.png` (resize a 16/32/48, formato ICO multi-size).
- Nessuna modifica a layout, contenuti o rotte del sito.
