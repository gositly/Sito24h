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
import bgDominio from "@/assets/feature-dominio.webp.asset.json";
import bgDesign from "@/assets/feature-design.webp.asset.json";
import bgMobile from "@/assets/feature-mobile.webp.asset.json";
import bgSupporto from "@/assets/feature-supporto.webp.asset.json";
import bgSeo from "@/assets/feature-seo.webp.asset.json";
import bgVelocita from "@/assets/feature-velocita.webp.asset.json";

const features = [
  {
    icon: Globe,
    title: "Dominio personalizzato",
    description: "Creiamo noi il tuo dominio",
    description2: "es: www.iltuodominio.com",
    image: bgDominio,
  },
  {
    icon: PenTool,
    title: "Design completo",
    description: "Design professionale di alta qualità su misura per la tua azienda",
    image: bgDesign,
  },
  {
    icon: Smartphone,
    title: "Versione mobile",
    description: "Design integrato nelle versioni mobile",
    image: bgMobile,
  },
  {
    icon: Headphones,
    title: "Supporto dedicato",
    description: "Assistenza tecnica sempre disponibile",
    image: bgSupporto,
  },
  {
    icon: BarChart,
    title: "Ottimizzazione SEO",
    description: "Struttura ottimizzata per i motori di ricerca",
    image: bgSeo,
  },
  {
    icon: Zap,
    title: "Velocità estrema",
    description: "Siti ottimizzati per caricamenti rapidi",
    image: bgVelocita,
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
    <section id="cosa-include" className="relative py-20 md:py-28 bg-background overflow-hidden">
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Reveal key={feature.title} from="up" delay={index * 90} className="h-full">
              <div className="group relative h-full min-h-[280px] md:min-h-[320px] rounded-2xl overflow-hidden shadow-lg border border-border flex flex-col justify-end text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
                {/* Background image */}
                <img
                  src={feature.image.url}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  width={768}
                  height={512}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Readability overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/45" />

                <div className="relative p-6 md:p-8">
                  <div className="relative w-16 h-16 rounded-2xl bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center mb-5 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-navy-foreground mb-2 drop-shadow">
                    {feature.title}
                  </h3>
                  <p className="text-navy-foreground/85 text-sm">{feature.description}</p>
                  {feature.description2 && (
                    <p className="text-navy-foreground/85 text-sm mt-1">
                      {feature.description2}
                    </p>
                  )}
                </div>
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
            Voglio il mio sito
            <ArrowRight className="ml-1" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;
