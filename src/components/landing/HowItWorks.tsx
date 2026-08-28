import { FileText, Eye, Rocket, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Compila il form",
    description: "Verrai contattato da un nostro consulente in breve tempo",
  },
  {
    number: "2",
    icon: Eye,
    title: "Testa il tuo sito",
    description: "Entro 24 ore riceverai il link del tuo sito per testarlo con noi",
  },
  {
    number: "3",
    icon: Rocket,
    title: "Sito online",
    description: "Se approvi il progetto, il tuo nuovo sito è immediatamente online",
  },
];

const HowItWorks = () => {
  const { ref: gridRef, visible } = useReveal<HTMLDivElement>(0.25);

  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="come-funziona" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 tech-glow pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Reveal from="up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Come funziona
            </h2>
          </Reveal>
          <Reveal from="up" delay={100}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Un processo semplice e veloce per ottenere il tuo sito web
            </p>
          </Reveal>
        </div>

        {/* Steps */}
        <div ref={gridRef} className="relative grid md:grid-cols-3 gap-12 md:gap-10 pt-6">
          {/* Animated connector rail (desktop) */}
          <div className="hidden md:block absolute top-[7.5rem] left-[16%] right-[16%] h-0.5 bg-border overflow-hidden rounded-full">
            <span
              className={`block h-full w-full bg-gradient-to-r from-primary/30 via-primary to-primary/30 origin-left transition-transform duration-[1200ms] ease-out ${
                visible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          {steps.map((step, index) => (
            <Reveal key={step.number} from="up" delay={index * 200} className="h-full">
              <div className="relative text-center group h-full">
                {/* Step card */}
                <div className="relative h-full card-premium rounded-2xl px-8 pb-8 pt-16 shadow-lg border border-border overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-glow group-hover:border-primary/50">
                  {/* Glow blob */}
                  <span className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Big step number watermark */}
                  <span className="absolute top-2 right-5 text-7xl font-extrabold leading-none text-primary/10 select-none transition-all duration-500 group-hover:text-primary/20 group-hover:scale-110">
                    {step.number}
                  </span>

                  {/* Animated icon medallion */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                    <div className="relative w-20 h-20">
                      {/* pulsing rings */}
                      <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                      <span className="absolute -inset-2 rounded-full border border-primary/30" />
                      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-glow ring-4 ring-background transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <step.icon className="w-9 h-9 text-primary-foreground" />
                      </div>
                      {/* number badge */}
                      <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-navy text-navy-foreground text-sm font-bold flex items-center justify-center ring-4 ring-background">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="relative text-xl font-bold text-foreground mb-3 mt-2">
                    {step.title}
                  </h3>
                  <p className="relative text-muted-foreground">{step.description}</p>

                  {/* bottom accent */}
                  <span className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
                </div>

                {/* Mobile connector arrow */}
                {index < steps.length - 1 && (
                  <span className="md:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 text-primary animate-bounce">
                    <ChevronDown className="w-7 h-7" />
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={200} className="text-center mt-12 block">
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

export default HowItWorks;
