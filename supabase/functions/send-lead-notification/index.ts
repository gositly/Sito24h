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
  ha_sito?: string;
  servizi_offerti?: string;
  indirizzo?: string;
  colori_preferiti?: string;
  descrizione_business?: string;
}

// HTML escape function to prevent XSS in email templates
const escapeHtml = (text: string | undefined | null): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
};

// Simple in-memory rate limiting (per function instance)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const checkRateLimit = (identifier: string): boolean => {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);
  
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  
  entry.count++;
  return true;
};

// Email format validation
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
};

// Input length validation
const MAX_FIELD_LENGTH = 500;
const validateFieldLength = (value: string | undefined, maxLength: number = MAX_FIELD_LENGTH): boolean => {
  if (!value) return true;
  return value.length <= maxLength;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('authorization');
    const apiKey = req.headers.get('apikey');
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY');
    
    const hasValidAuth = 
      (authHeader && authHeader.includes(supabaseAnonKey || '')) ||
      (apiKey === supabaseAnonKey);
    
    if (!hasValidAuth) {
      console.error("Unauthorized request - missing or invalid API key");
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const leadData: LeadData = await req.json();

    if (!checkRateLimit(leadData.email || 'unknown')) {
      console.error("Rate limit exceeded for:", leadData.email);
      return new Response(
        JSON.stringify({ error: "Troppe richieste. Riprova più tardi." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!leadData.nome || !leadData.cognome || !leadData.email) {
      throw new Error("Campi obbligatori mancanti: nome, cognome, email");
    }

    if (!isValidEmail(leadData.email)) {
      throw new Error("Formato email non valido");
    }

    const fieldsToValidate = [
      leadData.nome, leadData.cognome, leadData.email, leadData.nome_societa,
      leadData.telefono, leadData.settore, leadData.servizi_offerti,
      leadData.indirizzo, leadData.colori_preferiti, leadData.descrizione_business
    ];
    
    for (const field of fieldsToValidate) {
      if (!validateFieldLength(field)) {
        throw new Error("I campi non possono superare i 500 caratteri");
      }
    }

    const sanitizedData = {
      nome: escapeHtml(leadData.nome),
      cognome: escapeHtml(leadData.cognome),
      email: escapeHtml(leadData.email),
      nome_societa: escapeHtml(leadData.nome_societa),
      telefono: escapeHtml(leadData.telefono),
      settore: escapeHtml(leadData.settore),
      ha_sito: escapeHtml(leadData.ha_sito),
      servizi_offerti: escapeHtml(leadData.servizi_offerti),
      indirizzo: escapeHtml(leadData.indirizzo),
      colori_preferiti: escapeHtml(leadData.colori_preferiti),
      descrizione_business: escapeHtml(leadData.descrizione_business),
    };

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
            <h1 style="margin: 0; font-size: 24px;">🎉 Nuovo Lead Sito24h</h1>
            <p style="margin: 10px 0 0; opacity: 0.9;">Hai ricevuto una nuova richiesta di preventivo</p>
          </div>
          <div class="content">
            <div class="highlight">
              <div class="field">
                <div class="label">Nome Completo</div>
                <div class="value" style="font-size: 18px; font-weight: 600;">${sanitizedData.nome} ${sanitizedData.cognome}</div>
              </div>
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${sanitizedData.email}" style="color: #3b82f6;">${sanitizedData.email}</a></div>
              </div>
              ${sanitizedData.telefono ? `
              <div class="field">
                <div class="label">Telefono</div>
                <div class="value"><a href="tel:${sanitizedData.telefono}" style="color: #3b82f6;">${sanitizedData.telefono}</a></div>
              </div>
              ` : ''}
            </div>
            
            ${sanitizedData.nome_societa ? `
            <div class="field">
              <div class="label">Nome Società</div>
              <div class="value">${sanitizedData.nome_societa}</div>
            </div>
            ` : ''}
            
            ${sanitizedData.settore ? `
            <div class="field">
              <div class="label">Settore</div>
              <div class="value">${sanitizedData.settore}</div>
            </div>
            ` : ''}
            
            ${sanitizedData.ha_sito ? `
            <div class="field">
              <div class="label">Ha già un sito web</div>
              <div class="value">${sanitizedData.ha_sito === 'si' ? 'Sì' : 'No'}</div>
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

    // Welcome email to customer
    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #3b82f6, #1e40af); color: white; padding: 40px 30px; border-radius: 12px 12px 0 0; text-align: center; }
          .content { background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; }
          .highlight { background: white; padding: 25px; border-radius: 8px; border-left: 4px solid #10b981; margin: 20px 0; }
          .cta { text-align: center; margin-top: 30px; }
          .cta a { background: #3b82f6; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block; }
          .footer { text-align: center; padding: 20px; color: #64748b; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 28px;">Grazie per averci contattato!</h1>
            <p style="margin: 15px 0 0; opacity: 0.9; font-size: 16px;">Ciao ${sanitizedData.nome}, abbiamo ricevuto la tua richiesta</p>
          </div>
          <div class="content">
            <p style="font-size: 16px; color: #334155;">
              Siamo entusiasti di poterti aiutare a realizzare il tuo progetto web!
            </p>
            
            <div class="highlight">
              <h3 style="margin: 0 0 15px; color: #10b981;">✅ Cosa succede ora?</h3>
              <ul style="margin: 0; padding-left: 20px; color: #475569;">
                <li style="margin-bottom: 10px;">Un nostro consulente dedicato analizzerà la tua richiesta</li>
                <li style="margin-bottom: 10px;">Ti contatteremo entro le prossime <strong>24 ore</strong></li>
                <li style="margin-bottom: 10px;">Riceverai il link al tuo sito per testarlo insieme a noi</li>
              </ul>
            </div>
            
            <p style="font-size: 15px; color: #475569;">
              Nel frattempo, se hai domande o vuoi aggiungere dettagli alla tua richiesta, 
              non esitare a rispondere a questa email.
            </p>
            
            <div class="cta">
              <a href="https://sito24h.lovable.app">Visita il nostro sito</a>
            </div>
          </div>
          <div class="footer">
            <p style="margin: 0;">Il team di Sito24h</p>
            <p style="margin: 5px 0 0;">📧 info@sito24h.com</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email to admin
    const adminEmailResponse = await resend.emails.send({
      from: "Sito24h <onboarding@resend.dev>",
      to: ["info@sito24h.com"],
      subject: `Nuovo Lead: ${sanitizedData.nome} ${sanitizedData.cognome} - ${sanitizedData.nome_societa || 'Privato'}`,
      html: adminEmailHtml,
    });

    console.log("Admin email inviata:", adminEmailResponse);

    // Send welcome email to customer
    const customerEmailResponse = await resend.emails.send({
      from: "Sito24h <onboarding@resend.dev>",
      to: [leadData.email],
      subject: "Grazie per la tua richiesta! - Sito24h",
      html: customerEmailHtml,
    });

    console.log("Customer email inviata:", customerEmailResponse);

    return new Response(JSON.stringify({ 
      success: true, 
      adminEmail: adminEmailResponse,
      customerEmail: customerEmailResponse 
    }), {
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
