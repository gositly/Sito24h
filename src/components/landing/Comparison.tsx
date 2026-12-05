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

const ourPros = [
  { label: "Velocità", description: "Sito in 24 ore" },
  { label: "Costo", description: "A partire da soli 399€" },
  { label: "Paghi solo se ti piace", description: "Zero rischi per te" },
  { label: "Il sito è tuo", description: "Pagamento unico, nessun abbonamento" },
];

const competitorCons = [
  { label: "Tempi lunghi", description: "Oltre 20 giorni di attesa" },
  { label: "Costi elevati", description: "Oltre 1000€ di investimento iniziale" },
  { label: "Poca trasparenza", description: "Ogni modifica è un costo extra" },
  { label: "Canoni ricorrenti", description: "Abbonamenti mensili o annuali da pagare" },
];

const Comparison = () => {
  return (
    <section className="py-12 md:py-16 bg-navy">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-foreground mb-4 animate-fade-in-up">
            {comparisonContent.title}
          </h2>
          <p className="text-lg text-navy-foreground/70 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {comparisonContent.subtitle}
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Noi - PRO */}
          <div className="bg-card rounded-2xl p-8 shadow-lg border-2 border-primary animate-fade-in-up animation-delay-200">
            <div className="text-center mb-6">
              <span className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
                Sito24h
              </span>
              <h3 className="text-xl font-bold text-foreground">I nostri vantaggi</h3>
            </div>
            <ul className="space-y-4">
              {ourPros.map((pro, index) => (
                <li
                  key={pro.label}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 3) * 60}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-success-foreground" />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">{pro.label}</span>
                    <p className="text-sm text-muted-foreground">{pro.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Competitor - CONTRO */}
          <div className="bg-card rounded-2xl p-8 shadow-md border border-border animate-fade-in-up animation-delay-300">
            <div className="text-center mb-6">
              <span className="inline-block bg-muted text-muted-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
                Agenzie marketing tradizionali
              </span>
              <h3 className="text-xl font-bold text-foreground">Svantaggi tipici</h3>
            </div>
            <ul className="space-y-4">
              {competitorCons.map((con, index) => (
                <li
                  key={con.label}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 4) * 60}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">{con.label}</span>
                    <p className="text-sm text-muted-foreground">{con.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Garanzia: marchio, senza riquadro */}
        <div className="max-w-3xl mx-auto mt-10 flex flex-col md:flex-row items-center gap-5 md:gap-6 text-center md:text-left animate-fade-in-up">
          <div className="relative w-20 h-20 flex-shrink-0 rounded-full border-2 border-primary/70 flex items-center justify-center">
            <span className="absolute inset-1.5 rounded-full border border-dashed border-primary/50" aria-hidden="true" />
            <ShieldCheck className="w-9 h-9 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-navy-foreground mb-1">{guaranteeContent.title}</h3>
            <p className="text-navy-foreground/70 mb-3">{guaranteeContent.subtitle}</p>
            <ul className="flex flex-col sm:flex-row gap-x-6 gap-y-2 items-center md:items-start">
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
