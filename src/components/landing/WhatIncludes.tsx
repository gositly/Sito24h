const steps = [
  {
    number: "01",
    title: "Design personalizzato",
    description: "Layout moderno e responsive creato su misura per il tuo brand e settore.",
  },
  {
    number: "02",
    title: "Ottimizzazione SEO",
    description: "Struttura ottimizzata per i motori di ricerca per migliorare la visibilità.",
  },
  {
    number: "03",
    title: "Hosting e dominio",
    description: "Configurazione completa di hosting veloce e gestione del dominio.",
  },
];

const WhatIncludes = () => {
  return (
    <section id="cosa-include" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cosa include
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tutto ciò di cui hai bisogno per un sito web professionale
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="flex gap-6 md:gap-8 items-start group"
            >
              {/* Number */}
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-navy flex items-center justify-center group-hover:bg-primary transition-colors">
                <span className="text-2xl font-bold text-navy-foreground">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border group-hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIncludes;
