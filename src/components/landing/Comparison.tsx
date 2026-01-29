import { Check, X } from "lucide-react";

// Configurazione testi modificabili
const comparisonContent = {
  title: "Perché scegliere noi",
  subtitle: "Confronta la nostra offerta con le agenzie tradizionali",
};

const ourPros = [
  { label: "Velocità", description: "Bozza visiva in 24 ore" },
  { label: "Costo", description: "A partire da soli 299€" },
  { label: "Paghi solo se ti piace", description: "Zero rischi per te" },
];

const competitorCons = [
  { label: "Tempi lunghi", description: "40–50 giorni di attesa" },
  { label: "Costi elevati", description: "Oltre 1000€ di investimento iniziale" },
  { label: "Modifiche a pagamento", description: "Ogni modifica costa extra" },
];

const Comparison = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            {comparisonContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {comparisonContent.subtitle}
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Noi - PRO */}
          <div className="bg-card rounded-2xl p-8 shadow-lg border-2 border-primary animate-fade-in-up animation-delay-200">
            <div className="text-center mb-6">
              <span className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
                Sito24H
              </span>
              <h3 className="text-xl font-bold text-foreground">I nostri vantaggi</h3>
            </div>
            <ul className="space-y-4">
              {ourPros.map((pro, index) => (
                <li
                  key={pro.label}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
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
                Agenzie tradizionali
              </span>
              <h3 className="text-xl font-bold text-foreground">Svantaggi tipici</h3>
            </div>
            <ul className="space-y-4">
              {competitorCons.map((con, index) => (
                <li
                  key={con.label}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 4) * 100}ms` }}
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
      </div>
    </section>
  );
};

export default Comparison;
