import { Resend } from "https://esm.sh/resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

interface LeadData {
  nome: string;
  cognome: string;
  nome_societa?: string;
  email: string;
  telefono?: string;
  settore?: string;
  servizi_offerti?: string;
  indirizzo?: string;
  colori_preferiti?: string;
  descrizione_business?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const leadData: LeadData = await req.json();

    // Validate required fields
    if (!leadData.nome || !leadData.cognome || !leadData.email) {
      throw new Error("Campi obbligatori mancanti: nome, cognome, email");
    }

    // Email to admin with lead details
    const adminEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e293b, #334155); color: white; padding: 30px; border-radius: 12px 12px 0 0; }
          .content { background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; }
          .field { margin-bottom: 15px; }
          .label { font-weight: 600; color: #64748b; font-size: 12px; text-transform: uppercase; margin-bottom: 4px; }
          .value { color: #1e293b; font-size: 15px; }
          .highlight { background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">🎉 Nuovo Lead Sito24H</h1>
            <p style="margin: 10px 0 0; opacity: 0.9;">Hai ricevuto una nuova richiesta di preventivo</p>
          </div>
          <div class="content">
            <div class="highlight">
              <div class="field">
                <div class="label">Nome Completo</div>
                <div class="value" style="font-size: 18px; font-weight: 600;">${leadData.nome} ${leadData.cognome}</div>
              </div>
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${leadData.email}" style="color: #3b82f6;">${leadData.email}</a></div>
              </div>
              ${leadData.telefono ? `
              <div class="field">
                <div class="label">Telefono</div>
                <div class="value"><a href="tel:${leadData.telefono}" style="color: #3b82f6;">${leadData.telefono}</a></div>
              </div>
              ` : ''}
            </div>
            
            ${leadData.nome_societa ? `
            <div class="field">
              <div class="label">Nome Società</div>
              <div class="value">${leadData.nome_societa}</div>
            </div>
            ` : ''}
            
            ${leadData.settore ? `
            <div class="field">
              <div class="label">Settore</div>
              <div class="value">${leadData.settore}</div>
            </div>
            ` : ''}
            
            ${leadData.servizi_offerti ? `
            <div class="field">
              <div class="label">Servizi Offerti</div>
              <div class="value">${leadData.servizi_offerti}</div>
            </div>
            ` : ''}
            
            ${leadData.indirizzo ? `
            <div class="field">
              <div class="label">Indirizzo</div>
              <div class="value">${leadData.indirizzo}</div>
            </div>
            ` : ''}
            
            ${leadData.colori_preferiti ? `
            <div class="field">
              <div class="label">Colori Preferiti</div>
              <div class="value">${leadData.colori_preferiti}</div>
            </div>
            ` : ''}
            
            ${leadData.descrizione_business ? `
            <div class="field">
              <div class="label">Descrizione Business</div>
              <div class="value">${leadData.descrizione_business}</div>
            </div>
            ` : ''}
            
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
            <p style="color: #64748b; font-size: 13px; margin: 0;">
              Ricevuto il ${new Date().toLocaleString('it-IT', { dateStyle: 'full', timeStyle: 'short' })}
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email to admin
    const emailResponse = await resend.emails.send({
      from: "Sito24H <onboarding@resend.dev>",
      to: ["info@sito24h.it"], // Replace with your actual email
      subject: `Nuovo Lead: ${leadData.nome} ${leadData.cognome} - ${leadData.nome_societa || 'Privato'}`,
      html: adminEmailHtml,
    });

    console.log("Email inviata con successo:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Errore nell'invio dell'email:", errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

Deno.serve(handler);
