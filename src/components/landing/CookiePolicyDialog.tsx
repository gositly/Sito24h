import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CookiePolicyDialogProps {
  children: React.ReactNode;
}

const CookiePolicyDialog = ({ children }: CookiePolicyDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Cookie Policy</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Cosa sono i Cookie?
              </h3>
              <p>
                I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo 
                quando visiti un sito web. Sono ampiamente utilizzati per far funzionare i siti 
                web in modo più efficiente e per fornire informazioni ai proprietari del sito.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Come utilizziamo i Cookie
              </h3>
              <p>
                Il nostro sito utilizza diversi tipi di cookie per migliorare la tua esperienza 
                di navigazione:
              </p>
            </section>

            <section>
              <h4 className="text-base font-semibold text-foreground mb-2">
                Cookie Tecnici (Necessari)
              </h4>
              <p>
                Questi cookie sono essenziali per il corretto funzionamento del sito web. 
                Includono cookie che consentono di navigare il sito e utilizzare le sue 
                funzionalità di base. Senza questi cookie, il sito potrebbe non funzionare 
                correttamente.
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
                <li>Cookie di sessione per la navigazione</li>
                <li>Cookie per ricordare le preferenze sui cookie</li>
              </ul>
            </section>

            <section>
              <h4 className="text-base font-semibold text-foreground mb-2">
                Cookie Analitici
              </h4>
              <p>
                Questi cookie ci aiutano a capire come i visitatori interagiscono con il 
                nostro sito web, raccogliendo informazioni in forma anonima. Utilizziamo 
                questi dati per migliorare continuamente il nostro sito.
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
                <li>Numero di visitatori</li>
                <li>Pagine più visitate</li>
                <li>Tempo di permanenza sul sito</li>
                <li>Provenienza del traffico</li>
              </ul>
            </section>

            <section>
              <h4 className="text-base font-semibold text-foreground mb-2">
                Cookie di Funzionalità
              </h4>
              <p>
                Questi cookie permettono al sito di ricordare le scelte che fai (come la 
                lingua o la regione) per fornirti un'esperienza più personalizzata.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Gestione dei Cookie
              </h3>
              <p>
                Puoi controllare e/o eliminare i cookie come desideri. La maggior parte 
                dei browser web accetta automaticamente i cookie, ma puoi modificare le 
                impostazioni del browser per rifiutarli se preferisci.
              </p>
              <p className="mt-2">
                Per gestire i cookie nel tuo browser:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
                <li><strong>Chrome:</strong> Impostazioni → Privacy e sicurezza → Cookie</li>
                <li><strong>Firefox:</strong> Opzioni → Privacy e sicurezza → Cookie</li>
                <li><strong>Safari:</strong> Preferenze → Privacy → Cookie</li>
                <li><strong>Edge:</strong> Impostazioni → Cookie e autorizzazioni sito</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Cookie di Terze Parti
              </h3>
              <p>
                Il nostro sito potrebbe includere funzionalità di terze parti (come 
                social media o strumenti di analisi) che potrebbero impostare i propri 
                cookie. Non abbiamo controllo su questi cookie e ti consigliamo di 
                consultare le rispettive politiche sui cookie.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Durata dei Cookie
              </h3>
              <p>
                I cookie possono essere:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
                <li>
                  <strong>Cookie di sessione:</strong> vengono eliminati automaticamente 
                  alla chiusura del browser
                </li>
                <li>
                  <strong>Cookie persistenti:</strong> rimangono sul dispositivo per un 
                  periodo determinato o fino a quando non vengono eliminati manualmente
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Aggiornamenti
              </h3>
              <p>
                Questa Cookie Policy potrebbe essere aggiornata periodicamente. Ti 
                invitiamo a controllare regolarmente questa pagina per rimanere 
                informato su eventuali modifiche.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Contatti
              </h3>
              <p>
                Per qualsiasi domanda riguardante questa Cookie Policy, puoi contattarci 
                all'indirizzo: <a href="mailto:info@sito24h.it" className="text-primary hover:underline">info@sito24h.it</a>
              </p>
            </section>

            <p className="text-xs text-muted-foreground mt-6">
              Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default CookiePolicyDialog;
