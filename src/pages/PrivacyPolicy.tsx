import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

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
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                1. Titolare del Trattamento
              </h2>
              <p>
                Il Titolare del trattamento dei dati personali è MS HOLDING SRLS (di seguito "Titolare"), 
                titolare del marchio Sito24h, con sede legale in Via Giacomo Peroni 130, 00131 Roma (RM), 
                C.F. e P.IVA 17947571000. Per qualsiasi informazione riguardante il trattamento dei dati 
                personali, è possibile contattare il Titolare all'indirizzo email:{" "}
                <a href="mailto:info@sito24h.com" className="text-primary hover:underline">info@sito24h.com</a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                2. Dati Personali Raccolti
              </h2>
              <p>
                I dati personali raccolti attraverso il sito web includono:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Nome e Cognome</li>
                <li>Nome della società</li>
                <li>Indirizzo email</li>
                <li>Numero di telefono</li>
                <li>Indirizzo</li>
                <li>Settore di attività</li>
                <li>Descrizione dei servizi offerti</li>
                <li>Preferenze relative ai colori</li>
                <li>Descrizione del business</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                3. Finalità del Trattamento
              </h2>
              <p>
                I dati personali sono trattati per le seguenti finalità:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Gestione delle richieste di preventivo</li>
                <li>Comunicazioni relative ai servizi richiesti</li>
                <li>Adempimento di obblighi contrattuali e precontrattuali</li>
                <li>Invio di comunicazioni commerciali (previo consenso)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                4. Base Giuridica del Trattamento
              </h2>
              <p>
                Il trattamento dei dati personali si basa su:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Consenso dell'interessato</li>
                <li>Esecuzione di un contratto o misure precontrattuali</li>
                <li>Adempimento di obblighi legali</li>
                <li>Legittimo interesse del Titolare</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                5. Conservazione dei Dati
              </h2>
              <p>
                I dati personali saranno conservati per il tempo necessario al conseguimento 
                delle finalità per le quali sono stati raccolti e comunque non oltre i termini 
                previsti dalla normativa vigente. I dati relativi ai preventivi saranno 
                conservati per un periodo di 24 mesi dalla raccolta.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                6. Diritti dell'Interessato
              </h2>
              <p>
                Ai sensi degli articoli 15-22 del Regolamento UE 2016/679 (GDPR), 
                l'interessato ha diritto di:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Accedere ai propri dati personali</li>
                <li>Ottenere la rettifica o la cancellazione dei dati</li>
                <li>Ottenere la limitazione del trattamento</li>
                <li>Opporsi al trattamento</li>
                <li>Richiedere la portabilità dei dati</li>
                <li>Revocare il consenso in qualsiasi momento</li>
                <li>Proporre reclamo all'Autorità di controllo (Garante Privacy)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                7. Sicurezza dei Dati
              </h2>
              <p>
                Il Titolare adotta misure tecniche e organizzative adeguate per garantire 
                un livello di sicurezza appropriato al rischio, inclusa la cifratura dei 
                dati personali e la protezione contro l'accesso non autorizzato.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                8. Modifiche alla Privacy Policy
              </h2>
              <p>
                Il Titolare si riserva il diritto di modificare la presente Privacy Policy 
                in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                9. Contatti
              </h2>
              <p>
                Per esercitare i propri diritti o per qualsiasi domanda riguardante la 
                presente Privacy Policy, è possibile contattare il Titolare all'indirizzo 
                email: <a href="mailto:info@sito24h.com" className="text-primary hover:underline">info@sito24h.com</a>
              </p>
            </section>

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
