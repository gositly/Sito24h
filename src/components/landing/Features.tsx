import {
  Globe,
  PenTool,
  Smartphone,
  Headphones,
  BarChart,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/hooks/useReveal";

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
    description: "Design integrato nelle versioni mobile",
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
    <section id="vantaggi" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 tech-glow pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Reveal from="up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {sectionContent.title}
            </h2>
          </Reveal>
          <Reveal from="up" delay={100}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {sectionContent.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Reveal key={feature.title} from="up" delay={index * 90} className="h-full">
              <div className="group relative h-full card-premium rounded-2xl p-6 md:p-8 shadow-md border border-border text-center overflow-hidden">
                {/* Top accent line */}
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                <div className="relative w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mb-5 mx-auto transition-all duration-300 group-hover:shadow-glow group-hover:scale-105">
                  <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <feature.icon className="w-10 h-10 text-primary relative" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
                {feature.description2 && (
                  <p className="text-muted-foreground text-sm mt-1">
                    {feature.description2}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={120} className="text-center mt-12 block">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-300 hover:scale-105"
          >
            Richiedi informazioni
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;
