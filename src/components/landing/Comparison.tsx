import { Check, ShieldCheck, X } from "lucide-react";

const comparisonContent = {
  title: "Perché scegliere noi",
  subtitle: "Confronta la nostra offerta con le agenzie tradizionali",
};

const guaranteeContent = {
  title: "Zero rischi, nessun costo anticipato",
  subtitle: "Prima vedi il sito, se ti piace lo compri, altrimenti non paghi nulla",
  points: ["Nessun vincolo", "Pagamento solo in caso di soddisfazione"],
};

// Confronto riga per riga: Sito24h contro agenzie tradizionali
const rows = [
  { topic: "Tempi", ours: "Sito in 24 ore", theirs: "Oltre 20 giorni di attesa" },
  { topic: "Costo", ours: "A partire da soli 399€", theirs: "Oltre 1000€ di investimento iniziale" },
  { topic: "Rischio", ours: "Paghi solo se ti piace", theirs: "Paghi prima di vedere il risultato" },
  { topic: "Modifiche", ours: "Le facciamo insieme in videocall", theirs: "Ogni modifica è un costo extra" },
  { topic: "Proprietà", ours: "Il sito è tuo, pagamento unico", theirs: "Canoni e abbonamenti ricorrenti" },
];

const Comparison = () => {
  return (
    <section className="py-8 md:py-12 bg-navy">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2 md:mb-3 animate-fade-in-up">
            {comparisonContent.title}
          </h2>
          <p className="text-lg text-navy-foreground/70 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {comparisonContent.subtitle}
          </p>
        </div>

        {/* Tabella di confronto */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-card shadow-xl overflow-hidden animate-fade-in-up animation-delay-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="w-1/4 px-3 md:px-6 py-4">
                  <span className="sr-only">Aspetto</span>
                </th>
                <th scope="col" className="w-[37.5%] px-3 md:px-6 py-4 bg-primary/5">
                  <span className="inline-block rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs md:text-sm font-semibold">
                    Sito24h
                  </span>
                </th>
                <th scope="col" className="w-[37.5%] px-3 md:px-6 py-4">
                  <span className="inline-block rounded-full bg-muted text-muted-foreground px-3 py-1 text-xs md:text-sm font-semibold">
                    Agenzie tradizionali
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.topic} className="border-b border-border last:border-0">
                  <th scope="row" className="px-3 md:px-6 py-4 font-semibold text-foreground align-top">
                    {row.topic}
                  </th>
                  <td className="px-3 md:px-6 py-4 bg-primary/5 align-top">
                    <span className="flex items-start gap-2 text-foreground font-medium">
                      <Check className="w-4 h-4 md:w-5 md:h-5 mt-0.5 shrink-0 text-success" aria-label="Sì" />
                      {row.ours}
                    </span>
                  </td>
                  <td className="px-3 md:px-6 py-4 align-top">
                    <span className="flex items-start gap-2 text-muted-foreground">
                      <X className="w-4 h-4 md:w-5 md:h-5 mt-0.5 shrink-0 text-destructive" aria-label="No" />
                      {row.theirs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Garanzia: marchio, senza riquadro */}
        <div className="max-w-3xl mx-auto mt-6 md:mt-8 flex flex-col items-center gap-3 text-center animate-fade-in-up">
          <div className="relative w-20 h-20 flex-shrink-0 rounded-full border-2 border-primary/70 flex items-center justify-center">
            <span className="absolute inset-1.5 rounded-full border border-dashed border-primary/50" aria-hidden="true" />
            <ShieldCheck className="w-9 h-9 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-navy-foreground mb-1">{guaranteeContent.title}</h3>
            <p className="text-navy-foreground/70 mb-3">{guaranteeContent.subtitle}</p>
            <ul className="flex flex-col sm:flex-row justify-center gap-x-6 gap-y-2 items-center">
              {guaranteeContent.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-navy-foreground/90">
                  <Check className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
