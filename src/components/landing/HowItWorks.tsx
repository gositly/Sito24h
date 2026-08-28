import { FileText, Eye, Rocket } from "lucide-react";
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
        <div ref={gridRef} className="relative grid md:grid-cols-3 gap-10 md:gap-12">
          {/* Animated connector rail (desktop) */}
          <div className="hidden md:block absolute top-14 left-[16%] right-[16%] h-0.5 bg-border overflow-hidden rounded-full">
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
                <div className="relative h-full card-premium rounded-2xl p-8 pt-12 shadow-lg border border-border">
                  {/* Big step number watermark */}
                  <span className="absolute top-3 right-5 text-6xl font-extrabold leading-none text-primary/10 select-none">
                    {step.number}
                  </span>

                  {/* Number badge */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-lg shadow-glow ring-4 ring-background">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="relative w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-glow">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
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
