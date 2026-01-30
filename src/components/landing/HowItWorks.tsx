import { FileText, Eye, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Compila il form",
    description: "Inserisci i dati della tua società e verrai ricontattato in breve tempo",
  },
  {
    number: "2",
    icon: Eye,
    title: "Testa il tuo sito",
    description: "Entro 24 ore riceverai un link per testare il tuo sito direttamente con noi",
  },
  {
    number: "3",
    icon: Rocket,
    title: "Sito online",
    description: "Approva il progetto e il tuo sito sarà online in pochi giorni",
  },
];

const HowItWorks = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="come-funziona" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Come funziona
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un processo semplice e veloce per ottenere il tuo sito web
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative text-center group"
            >
              {/* Connector line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-border" />
              )}

              {/* Step card */}
              <div className="relative bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all duration-200 hover:-translate-y-1">
                {/* Number badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-sm">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors duration-200">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-fade-in-up animation-delay-300">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-200 hover:scale-105"
          >
            Richiedi informazioni
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
