import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoCerchio from "@/assets/logo-cerchio.webp";

const heroContent = {
  headlineBold: "Sito web professionale",
  headlineLine2: "in 24 ore a soli 399€",
  subheadline: "Ricevi il link del tuo sito web in sole 24 ore, se ti piace lo acquisti, altrimenti non paghi nulla.",
};

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Griglia leggera e alone colorato dietro il logo */}
      <div className="absolute inset-0 tech-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-24 -translate-x-1/2 w-[720px] h-[520px] max-w-full rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, hsl(262 83% 70% / 0.2) 45%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo circolare grande */}
          <img
            src={logoCerchio}
            width={560}
            height={560}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="mx-auto mb-8 w-40 h-40 md:w-56 md:h-56 rounded-full shadow-xl ring-4 ring-white animate-fade-in-up-dynamic"
          />

          <h1 className="text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 tracking-tight animate-fade-in-up-dynamic">
            <span className="sr-only">Sito 24h — </span>
            <span className="font-bold">{heroContent.headlineBold}</span>
            <br />
            <span className="font-bold bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent">
              {heroContent.headlineLine2}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground animate-fade-in-up-dynamic animation-delay-200 max-w-2xl mx-auto">
            {heroContent.subheadline}
          </p>
          <p className="sr-only">
            Sito24h è una piattaforma che crea siti web professionali pronti in 24 ore. Offriamo siti veloci, moderni e ottimizzati per convertire, con un modello prova prima di pagare.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up-dynamic animation-delay-300">
            <Button
              onClick={() => scrollTo("contatti")}
              size="lg"
              variant="accessible"
              className="w-full sm:w-auto px-8 py-6 text-lg font-semibold shadow-glow transition-transform duration-150 hover:scale-105"
            >
              Voglio il mio sito
              <ArrowRight className="ml-1" />
            </Button>
            <Button
              onClick={() => scrollTo("progetti")}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto px-8 py-6 text-lg font-semibold"
            >
              Guarda i nostri siti
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
