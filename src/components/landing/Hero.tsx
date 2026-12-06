import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoCerchio from "@/assets/logo-cerchio.webp";

const heroContent = {
  headlineBold: "Sito web professionale",
  headlineLine2: "in 24 ore a soli 399€",
  subheadline: "Ricevi il link del tuo sito web in sole 24 ore, se ti piace lo acquisti, altrimenti non paghi nulla.",
};

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-12 md:pt-40 md:pb-24">
      {/* Griglia a quadri ampi, color lavanda, che sfuma verso il basso */}
      <div
        className="absolute inset-0 pointer-events-none motion-grid"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(hsl(250 60% 70% / 0.14) 1px, transparent 1px), linear-gradient(90deg, hsl(250 60% 70% / 0.14) 1px, transparent 1px)",
          backgroundSize: "112px 112px",
          backgroundPosition: "center top",
          maskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
        }}
      />
      {/* Alone viola e azzurro in alto, dietro il logo */}
      <div
        className="absolute left-1/2 -top-24 -translate-x-1/2 w-[900px] h-[560px] max-w-[140%] pointer-events-none blur-2xl motion-glow"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 40% 45%, hsl(262 83% 78% / 0.45) 0%, transparent 55%), radial-gradient(ellipse at 62% 50%, hsl(213 94% 80% / 0.4) 0%, transparent 55%)",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo circolare grande, in rilievo come un medaglione */}
          <div className="motion-float mx-auto mb-5 md:mb-8 w-32 h-32 md:w-64 md:h-64">
          <div
            className="w-full h-full rounded-full p-1.5 md:p-2.5 animate-fade-in-up-dynamic"
            style={{
              background: "linear-gradient(160deg, #ffffff 0%, #eef0f6 45%, #d5d9e4 100%)",
              boxShadow:
                "0 30px 50px -20px rgba(15, 23, 42, 0.35), 0 12px 24px -12px rgba(15, 23, 42, 0.25), inset 0 2px 2px rgba(255, 255, 255, 0.95), inset 0 -3px 6px rgba(15, 23, 42, 0.12)",
            }}
          >
            <img
              src={logoCerchio}
              width={560}
              height={560}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full rounded-full"
              style={{ boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.15)" }}
            />
          </div>
          </div>

          <h1 className="text-[2rem] leading-tight md:text-5xl lg:text-6xl text-foreground mb-4 md:mb-6 tracking-tight animate-fade-in-up-dynamic">
            <span className="sr-only">Sito 24h — </span>
            <span className="font-bold">{heroContent.headlineBold}</span>
            <br />
            <span className="font-bold bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent text-shimmer">
              {heroContent.headlineLine2}
            </span>
          </h1>
          <p className="text-base md:text-xl text-muted-foreground animate-fade-in-up-dynamic animation-delay-200 max-w-2xl mx-auto">
            {heroContent.subheadline}
          </p>
          <p className="sr-only">
            Sito24h è una piattaforma che crea siti web professionali pronti in 24 ore. Offriamo siti veloci, moderni e ottimizzati per convertire, con un modello prova prima di pagare.
          </p>
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up-dynamic animation-delay-300">
            <Button
              onClick={() => scrollTo("contatti")}
              size="lg"
              variant="accessible"
              className="btn-shine w-full sm:w-auto px-8 py-6 text-lg font-semibold shadow-glow transition-transform duration-150 hover:scale-105"
            >
              Ricevi la bozza gratuita
              <ArrowRight className="ml-1" />
            </Button>
          </div>

          {/* Valutazione Google */}
          <a
            href="#recensioni"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("recensioni");
            }}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 shadow-sm hover:border-primary/40 transition-colors duration-200 animate-fade-in-up-dynamic animation-delay-400"
          >
            <GoogleG />
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span className="text-xs font-semibold text-foreground">4,9 su 5</span>
            <span className="text-xs text-muted-foreground">su Google</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
