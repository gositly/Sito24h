import { 
  Smartphone, 
  Zap, 
  Shield, 
  PenTool, 
  BarChart, 
  Headphones,
  Check 
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Design responsive per tutti i dispositivi",
  },
  {
    icon: Zap,
    title: "Velocità estrema",
    description: "Siti ottimizzati per caricamenti rapidi",
  },
  {
    icon: Shield,
    title: "Dominio personalizzato",
    description: "Dominio personalizzato incluso gratuitamente",
  },
  {
    icon: PenTool,
    title: "Design su misura",
    description: "Personalizzazione completa del layout",
  },
  {
    icon: BarChart,
    title: "Analytics integrato",
    description: "Monitoraggio delle visite in tempo reale",
  },
  {
    icon: Headphones,
    title: "Supporto dedicato",
    description: "Assistenza tecnica sempre disponibile",
  },
];

const highlights = [
  "Consegna bozza in 24 ore",
  "Revisioni del design incluse nel prezzo",
  "Formazione utilizzo inclusa",
  "Supporto ed assistenza dedicati",
];

const Features = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tutto quello che ti serve
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Funzionalità complete per un sito web professionale
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Highlights List */}
        <div className="bg-accent rounded-2xl p-8 md:p-12">
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {highlights.map((highlight) => (
              <div key={highlight} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-success-foreground" />
                </div>
                <span className="text-foreground font-medium">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
