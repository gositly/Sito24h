import type { ReactNode } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const EMAIL = (
  <a href="mailto:info@sito24h.com" className="text-primary hover:underline">
    info@sito24h.com
  </a>
);

const list = (items: string[]) => (
  <ul className="list-disc pl-6 mt-2 space-y-2">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "1. Titolare del Trattamento",
    content: (
      <p>
        Il Titolare del trattamento dei dati personali è MS HOLDING SRLS (di seguito "Titolare"), titolare del
        marchio Sito24h, con sede legale in Via Giacomo Peroni 130, 00131 Roma (RM), C.F. e P.IVA 17947571000.
        Per qualsiasi informazione riguardante il trattamento dei dati personali è possibile scrivere a {EMAIL}.
      </p>
    ),
  },
  {
    title: "2. Dati Personali Trattati",
    content: (
      <>
        <p>
          <strong>Dati forniti tramite il modulo di contatto:</strong>
        </p>
        {list(["Nome e cognome", "Nome dell'azienda", "Numero di telefono", "Indirizzo email"])}
        <p className="mt-4">
          <strong>Dati di navigazione:</strong> i sistemi che fanno funzionare il sito trattano dati tecnici come
          l'indirizzo IP e il tipo di browser, necessari per mostrare le pagine e proteggere il sito. Per impedire
          invii automatici del modulo (spam), l'indirizzo IP viene conservato solo in forma cifrata e non
          reversibile, e cancellato entro un'ora.
        </p>
        <p className="mt-4">
          <strong>Pagamenti:</strong> i pagamenti avvengono sulla piattaforma Revolut. Il Titolare non riceve né
          conserva i dati della carta di pagamento.
        </p>
      </>
    ),
  },
  {
    title: "3. Finalità e Base Giuridica del Trattamento",
    content: list([
      "Rispondere alla richiesta inviata con il modulo, ricontattare l'interessato (telefono, email o WhatsApp) e presentare la proposta o il preventivo: esecuzione di misure precontrattuali richieste dall'interessato (art. 6.1.b GDPR).",
      "Realizzare il sito acquistato, gestire il rapporto con il cliente, l'assistenza post-vendita e l'area clienti: esecuzione del contratto (art. 6.1.b GDPR).",
      "Fatturazione e adempimenti fiscali e contabili: obblighi di legge (art. 6.1.c GDPR).",
      "Sicurezza del sito e prevenzione di spam e abusi: legittimo interesse del Titolare (art. 6.1.f GDPR).",
    ]),
  },
  {
    title: "4. Natura del Conferimento",
    content: (
      <p>
        I campi del modulo contrassegnati con l'asterisco sono necessari: senza questi dati non è possibile
        rispondere alla richiesta.
      </p>
    ),
  },
  {
    title: "5. Destinatari dei Dati",
    content: (
      <>
        <p>
          I dati sono trattati dal personale autorizzato del Titolare e, per conto del Titolare, da fornitori
          nominati responsabili del trattamento (art. 28 GDPR), tra cui:
        </p>
        {list([
          "servizi di hosting e database del sito e del gestionale clienti (Lovable, Supabase);",
          "servizio di invio delle email (Resend);",
          "strumenti di lavoro e calendario per fissare le videochiamate (Google);",
          "consulenti e commercialista, per gli adempimenti amministrativi e fiscali.",
        ])}
        <p className="mt-4">
          Se l'interessato sceglie di comunicare tramite WhatsApp, i messaggi transitano sul servizio di Meta. I
          pagamenti sono gestiti da Revolut, che opera come titolare autonomo. I dati possono essere comunicati alle
          autorità quando previsto dalla legge. I dati non vengono venduti né diffusi.
        </p>
      </>
    ),
  },
  {
    title: "6. Trasferimento dei Dati fuori dall'Unione Europea",
    content: (
      <p>
        Alcuni fornitori possono trattare i dati anche al di fuori dello Spazio Economico Europeo (ad esempio negli
        Stati Uniti). In questi casi il trasferimento avviene sulla base di una decisione di adeguatezza della
        Commissione Europea (EU-U.S. Data Privacy Framework) o delle clausole contrattuali standard approvate dalla
        Commissione.
      </p>
    ),
  },
  {
    title: "7. Conservazione dei Dati",
    content: list([
      "Richieste che non diventano un ordine: 24 mesi dalla raccolta.",
      "Clienti: per tutta la durata del rapporto e, successivamente, per 10 anni per gli obblighi fiscali e contabili.",
      "Dati tecnici usati contro lo spam: al massimo un'ora.",
    ]),
  },
  {
    title: "8. Diritti dell'Interessato",
    content: (
      <>
        <p>Ai sensi degli articoli 15-22 del Regolamento UE 2016/679 (GDPR), l'interessato ha diritto di:</p>
        {list([
          "accedere ai propri dati personali;",
          "ottenerne la rettifica o la cancellazione;",
          "ottenere la limitazione del trattamento;",
          "opporsi al trattamento basato sul legittimo interesse;",
          "richiedere la portabilità dei dati;",
          "proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
        ])}
        <p className="mt-4">
          Per esercitare i diritti è sufficiente scrivere a {EMAIL}. Non vengono prese decisioni basate unicamente
          su trattamenti automatizzati, compresa la profilazione.
        </p>
      </>
    ),
  },
  {
    title: "9. Sicurezza dei Dati",
    content: (
      <p>
        Il Titolare adotta misure tecniche e organizzative adeguate al rischio: connessioni cifrate (HTTPS),
        accesso ai dati riservato al personale autorizzato con credenziali personali e protezione contro
        l'accesso non autorizzato e gli invii automatici.
      </p>
    ),
  },
  {
    title: "10. Cookie",
    content: (
      <p>
        Il sito utilizza solo cookie e strumenti tecnici necessari al suo funzionamento, ad esempio per ricordare
        la scelta fatta sul banner dei cookie. Non vengono usati cookie di profilazione o di marketing. Maggiori
        dettagli sono disponibili nella Cookie Policy, accessibile dal banner.
      </p>
    ),
  },
  {
    title: "11. Modifiche alla Privacy Policy",
    content: (
      <p>
        Il Titolare può modificare la presente Privacy Policy. Le modifiche vengono pubblicate su questa pagina
        con la data di aggiornamento.
      </p>
    ),
  },
  {
    title: "12. Contatti",
    content: (
      <p>
        Per esercitare i propri diritti o per qualsiasi domanda sulla presente Privacy Policy è possibile scrivere
        a {EMAIL}.
      </p>
    ),
  },
];

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Indietro
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-semibold text-foreground mb-4">{section.title}</h2>
                {section.content}
              </section>
            ))}

            <p className="text-sm text-muted-foreground mt-8">
              Ultimo aggiornamento: 5 dicembre 2026
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
