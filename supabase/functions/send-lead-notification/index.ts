// Funzione disattivata: il sito non la usa più (i lead vanno direttamente al CRM, che manda le email).
// Era raggiungibile con la chiave pubblica e poteva inviare email da info@sito24h.com a qualsiasi indirizzo.
// Ora risponde sempre 410 e non invia nulla.
const handler = (_req: Request): Response =>
  new Response(JSON.stringify({ error: "Servizio non più disponibile" }), {
    status: 410,
    headers: { "Content-Type": "application/json" },
  });

Deno.serve(handler);
