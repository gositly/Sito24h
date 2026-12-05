import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoCerchio from "@/assets/logo-cerchio.webp";

const heroContent = {
  headlineBold: "Sito web professionale",
  headlineLine2: "in 24 ore a soli 399€",
  subheadline: "Ricevi il link del tuo sito web in sole 24 ore, se ti piace lo acquisti, altrimenti non paghi nulla.",
};

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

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
            className="mx-auto mb-8 w-40 h-40 md:w-56 md:h-56 rounded-full ring-4 ring-white animate-fade-in-up-dynamic"
            style={{
              boxShadow:
                "0 25px 60px -12px rgba(15, 23, 42, 0.35), 0 0 70px 18px hsl(var(--primary) / 0.28), 0 0 140px 40px hsl(262 83% 70% / 0.18)",
            }}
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

          {/* Valutazione Google */}
          <a
            href="#recensioni"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("recensioni");
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 shadow-sm hover:border-primary/40 transition-colors duration-200 animate-fade-in-up-dynamic animation-delay-400"
          >
            <GoogleG />
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-foreground">4,9 su 5</span>
            <span className="text-sm text-muted-foreground">su Google</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
