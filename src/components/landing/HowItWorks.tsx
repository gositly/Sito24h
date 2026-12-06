import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { FileText, Phone, Sparkles, Video, Rocket, Pencil, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "1",
    icon: FileText,
    tag: "Step 1",
    time: "Oggi",
    title: "Compila il form",
    description: "Ci lasci pochi dati sulla tua attività: bastano due minuti",
  },
  {
    number: "2",
    icon: Phone,
    tag: "Step 2",
    time: "Subito dopo",
    title: "Ti chiamiamo",
    description: "Un consulente ti chiama per conoscere la tua attività e capire cosa ti serve",
  },
  {
    number: "3",
    icon: Sparkles,
    tag: "Step 3",
    time: "Entro 24h",
    title: "Creiamo il tuo sito",
    description: "Grazie all'intelligenza artificiale sviluppiamo il tuo sito in sole 24 ore",
  },
  {
    number: "4",
    icon: Video,
    tag: "Step 4",
    time: "Videocall di 15-20 minuti",
    title: "Lo guardiamo insieme",
    description: "Ti mostriamo il link di prova e facciamo subito le modifiche insieme",
  },
];

// I tre scenari dopo la videocall
const scenarios = [
  { icon: Rocket, title: "Ti piace?", description: "Paghi e in 15 minuti è online" },
  { icon: Pencil, title: "Da cambiare?", description: "Lo modifichiamo insieme" },
  { icon: ShieldCheck, title: "Non ti convince?", description: "Nessun costo né vincolo" },
];


const HowItWorks = () => {
  const { ref: gridRef, visible } = useReveal<HTMLDivElement>(0.2);

  const scrollToForm = () => {
    const element = document.querySelector("#contatti");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="come-funziona" className="relative py-8 md:py-12 bg-navy overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-[0.25] pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-6 md:mb-8">
          <Reveal from="up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5">
              Il percorso
            </span>
          </Reveal>
          <Reveal from="up">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2 md:mb-3">
              Come funziona
            </h2>
          </Reveal>
          <Reveal from="up" delay={100}>
            <p className="text-lg text-navy-foreground/70 max-w-2xl mx-auto">
              Un processo semplice e veloce per ottenere il tuo sito web
            </p>
          </Reveal>
        </div>

        {/* Linea del tempo: orizzontale su computer, verticale su telefono */}
        <div ref={gridRef} className="relative max-w-6xl mx-auto">
          {/* linea che collega i passaggi (computer) */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-navy-foreground/15 overflow-hidden" aria-hidden="true">
            <span
              className={`block h-full bg-gradient-to-r from-primary via-sky-400 to-primary origin-left transition-transform duration-[1400ms] ease-out ${
                visible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>
          {/* linea verticale (telefono) */}
          <div className="md:hidden absolute top-8 bottom-8 left-8 w-0.5 bg-navy-foreground/15" aria-hidden="true" />

          <ol className="relative grid md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.number} as="li" from="up" delay={index * 150} className="block">
                <div className="flex md:flex-col items-start md:items-center gap-5 md:gap-4 md:text-center min-w-0">
                  <div
                    className="ring-pulse relative z-10 shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-sky-400 flex items-center justify-center shadow-glow ring-4 ring-navy"
                    style={{ "--ring-delay": `${index * 0.7}s` } as CSSProperties}
                  >
                    <step.icon className="w-7 h-7 text-primary-foreground" aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white text-navy text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <div className="min-w-0 w-full md:px-2">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-sky-300 mb-1.5">
                      {step.time}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-navy-foreground mb-1.5">{step.title}</h3>
                    <p className="text-sm text-navy-foreground/70 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Dopo la videocall: tre ipotesi in una riga */}
        <div className="mt-6 md:mt-8 max-w-4xl mx-auto rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 px-4 py-3 md:py-4 flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-6">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-navy-foreground/60 md:mr-1">
            Dopo la videocall
          </span>
          {scenarios.map((scenario) => (
            <span key={scenario.title} className="flex items-center gap-2 text-sm text-navy-foreground/90">
              <scenario.icon className="w-4 h-4 shrink-0 text-sky-300" aria-hidden="true" />
              <span>
                <span className="font-semibold text-navy-foreground">{scenario.title}</span> {scenario.description}
              </span>
            </span>
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={200} className="text-center mt-6 block">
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

export default HowItWorks;

