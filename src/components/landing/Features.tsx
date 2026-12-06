import { ArrowRight } from "lucide-react";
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
  title: "Cosa include",
  subtitle: "Tutto quello che ti serve per un sito web professionale",
};

const Features = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#contatti");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="cosa-include" className="relative py-8 md:py-12 bg-background overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-6 md:mb-8">
          <Reveal from="up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">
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
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Reveal key={feature.title} from="up" delay={index * 90} className="h-full">
              <div className="group h-full rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 md:mb-4 transition-colors duration-300 group-hover:bg-primary">
                  <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" aria-hidden="true" />
                </div>
                <h3 className="text-sm md:text-lg font-bold text-foreground mb-1 md:mb-1.5 leading-snug">{feature.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{feature.description}</p>
                {feature.description2 && (
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">{feature.description2}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={120} className="text-center mt-6 block">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="btn-shine bg-accessible hover:bg-accessible-hover text-accessible-foreground font-semibold px-8 py-6 text-lg shadow-glow transition-all duration-300 hover:scale-105"
          >
            Ricevi la bozza gratuita
            <ArrowRight className="ml-1" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;
