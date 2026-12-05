import { ArrowRight } from "lucide-react";
import { FileText, Eye, Rocket, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "1",
    icon: FileText,
    tag: "Step 1",
    time: "Oggi",
    title: "Compila il form",
    description: "Verrai contattato da un nostro consulente in breve tempo",
  },
  {
    number: "2",
    icon: Eye,
    tag: "Step 2",
    time: "Entro 24h",
    title: "Testa il tuo sito",
    description: "Entro 24 ore riceverai il link del tuo sito per testarlo con noi",
  },
  {
    number: "3",
    icon: Rocket,
    tag: "Step 3",
    time: "Subito dopo",
    title: "Sito online",
    description: "Se approvi il progetto, il tuo nuovo sito è immediatamente online",
  },
];

// Funnel taper: each stage slightly narrower than the previous one
const funnelWidths = ["100%", "92%", "84%"];

const HowItWorks = () => {
  const { ref: gridRef, visible } = useReveal<HTMLDivElement>(0.2);

  const scrollToForm = () => {
    const element = document.querySelector("#contatti");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="come-funziona" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="absolute inset-0 tech-glow pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-[0.35] pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-14">
          <Reveal from="up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5">
              Il percorso
            </span>
          </Reveal>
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

        {/* Funnel */}
        <div ref={gridRef} className="relative max-w-4xl mx-auto space-y-5 md:space-y-6">
          {/* Vertical flow rail */}
          <div className="absolute left-8 md:left-12 top-8 bottom-8 w-px bg-border overflow-hidden">
            <span
              className={`block w-full h-full bg-gradient-to-b from-primary/20 via-primary to-primary/20 origin-top transition-transform duration-[1400ms] ease-out ${
                visible ? "scale-y-100" : "scale-y-0"
              }`}
            />
          </div>

          {steps.map((step, index) => (
            <Reveal key={step.number} from="up" delay={index * 180} className="block">
              <div
                className="group relative mx-auto"
                style={{ width: funnelWidths[index] }}
              >
                <div className="relative flex items-center gap-5 md:gap-8 rounded-2xl card-premium border border-border bg-card/80 backdrop-blur-sm px-5 md:px-8 py-6 md:py-7 shadow-lg overflow-hidden transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-glow group-hover:-translate-y-1">
                  {/* stage gradient intensity grows down the funnel */}
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent transition-opacity duration-500"
                    style={{ opacity: 0.35 + index * 0.25 }}
                  />
                  {/* left accent bar */}
                  <span className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-primary/40 via-primary to-primary/40" />
                  {/* glow blob */}
                  <span className="pointer-events-none absolute -right-16 -top-16 w-48 h-48 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Medallion */}
                  <div className="relative shrink-0">
                    <span className="absolute inset-0 rounded-2xl bg-primary/20 animate-ping" />
                    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-glow ring-4 ring-background transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                      <step.icon className="w-7 h-7 md:w-9 md:h-9 text-primary-foreground" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-navy text-navy-foreground text-sm font-bold flex items-center justify-center ring-4 ring-background">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative text-left flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                        {step.tag}
                      </span>
                      <span className="text-[11px] font-medium rounded-full border border-border px-2 py-0.5 text-muted-foreground">
                        {step.time}
                      </span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-foreground mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {/* Watermark number */}
                  <span className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 text-8xl font-extrabold leading-none text-primary/[0.07] select-none transition-all duration-500 group-hover:text-primary/[0.14]">
                    {step.number}
                  </span>
                </div>

                {/* Connector arrow between stages */}
                {index < steps.length - 1 && (
                  <span className="absolute left-1/2 -bottom-[1.15rem] md:-bottom-[1.4rem] -translate-x-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-background border border-primary/40 text-primary animate-bounce">
                    <ChevronDown className="w-4 h-4" />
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
            Voglio il mio sito
            <ArrowRight className="ml-1" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default HowItWorks;

