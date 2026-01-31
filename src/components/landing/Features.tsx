import { 
  Globe, 
  PenTool, 
  Smartphone, 
  Headphones, 
  BarChart, 
  Zap 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Globe,
    title: "Dominio personalizzato",
    description: "Creiamo noi il tuo dominio",
    description2: "es: www.iltuodominio.com",
  },
  {
    icon: PenTool,
    title: "Design completo",
    description: "Design professionale di alta qualità su misura per la tua azienda",
  },
  {
    icon: Smartphone,
    title: "Versione mobile",
    description: "Ottimizzato per versioni mobile come telefoni e tablet",
  },
  {
    icon: Headphones,
    title: "Supporto dedicato",
    description: "Assistenza tecnica sempre disponibile",
  },
  {
    icon: BarChart,
    title: "Ottimizzazione SEO",
    description: "Struttura ottimizzata per i motori di ricerca",
  },
  {
    icon: Zap,
    title: "Velocità estrema",
    description: "Siti ottimizzati per caricamenti rapidi",
  },
];

const sectionContent = {
  title: "I vantaggi di Sito24h",
  subtitle: "Tutto quello che ti serve per un sito web professionale",
};

const Features = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="vantaggi" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            {sectionContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {sectionContent.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-2 transition-all duration-150 animate-fade-in-up text-center"
              style={{ animationDelay: `${(index + 2) * 60}ms` }}
            >
              <div className="w-20 h-20 rounded-xl bg-accent flex items-center justify-center mb-5 mx-auto">
                <feature.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
              {feature.description2 && (
                <p className="text-muted-foreground text-sm mt-1">
                  {feature.description2}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-fade-in-up animation-delay-300">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-150 hover:scale-105"
          >
            Richiedi informazioni
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;
