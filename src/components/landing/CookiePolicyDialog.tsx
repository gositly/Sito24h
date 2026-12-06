import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";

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
          <div className="prose prose-sm max-w-none text-muted-foreground space-y-4 md:space-y-5">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Titolare</h3>
              <p>
                Il sito sito24h.com è gestito da MS HOLDING SRLS, Via Giacomo Peroni 130, 00131 Roma (RM),
                C.F. e P.IVA 17947571000, titolare del marchio Sito24h.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Cosa sono i cookie</h3>
              <p>
                I cookie sono piccoli file di testo che un sito salva nel browser di chi lo visita. Possono servire
                a far funzionare il sito (cookie tecnici) oppure a misurare le visite o a mostrare pubblicità
                personalizzata (cookie di statistica, profilazione e marketing).
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Cookie utilizzati da questo sito</h3>
              <p>
                Questo sito <strong>non utilizza cookie di profilazione, di marketing o di statistica</strong> e non
                installa cookie di terze parti. Usa solo gli strumenti tecnici strettamente necessari al suo
                funzionamento, che secondo la normativa (art. 122 del Codice Privacy e Linee guida del Garante del
                10 giugno 2021) non richiedono il consenso. Per questo il sito non mostra un banner per i cookie.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Link a siti esterni</h3>
              <p>
                Il sito contiene semplici link a Instagram, Facebook e Google Maps e, per i pagamenti, alla pagina
                di Revolut. Questi servizi non installano nulla finché non si clicca il link; una volta aperti, si
                applicano le loro informative sui cookie.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Gestione dei cookie dal browser</h3>
              <p>Ogni browser permette di vedere ed eliminare i cookie salvati:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-sm">
                <li><strong>Chrome:</strong> Impostazioni → Privacy e sicurezza → Cookie di terze parti / Elimina dati di navigazione</li>
                <li><strong>Firefox:</strong> Impostazioni → Privacy e sicurezza → Cookie e dati dei siti web</li>
                <li><strong>Safari:</strong> Impostazioni → Privacy → Gestisci dati siti web</li>
                <li><strong>Edge:</strong> Impostazioni → Cookie e autorizzazioni sito</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Modifiche</h3>
              <p>
                Se in futuro il sito userà cookie di statistica o di marketing, questa pagina verrà aggiornata e
                quei cookie saranno attivati solo dopo il consenso del visitatore.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-3">Contatti</h3>
              <p>
                Per domande su questa Cookie Policy o sul trattamento dei dati personali scrivi a{" "}
                <a href="mailto:info@sito24h.com" className="text-primary hover:underline">info@sito24h.com</a>{" "}
                oppure consulta la{" "}
                <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>.
              </p>
            </section>

            <p className="text-xs text-muted-foreground mt-6">Ultimo aggiornamento: 5 dicembre 2026</p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default CookiePolicyDialog;
