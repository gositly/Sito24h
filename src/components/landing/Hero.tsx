import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.webp.asset.json";
import { useDeferredHeroVideo } from "@/hooks/useDeferredHeroVideo";
import heroVideo from "@/assets/hero-video.mp4.asset.json";

const heroContent = {
  headlineBold: "Sito web professionale",
  headlineLine2: "in 24 ore a soli 399€",
  subheadline: "Ricevi il link del tuo sito web in sole 24 ore, se ti piace lo acquisti, altrimenti non paghi nulla.",
};

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  const videoEnabled = useDeferredHeroVideo();
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImage.url}
        width={1920}
        height={1080}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {videoEnabled && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={heroVideo.url}
          poster={heroImage.url}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-navy/70" />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-50"
        style={{ background: "var(--gradient-hero)" }}
      />
      {/* Subtle tech grid */}
      <div className="absolute inset-0 tech-grid opacity-30" />

      {/* Content */}
      <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-navy-foreground mb-6 animate-fade-in-up-dynamic drop-shadow-lg">
            <span className="sr-only">Sito 24h — </span>
            <span className="font-bold">{heroContent.headlineBold}</span>
            <br />
            <span className="font-normal">{heroContent.headlineLine2}</span>
          </h1>
          <p className="text-lg md:text-xl text-navy-foreground/90 animate-fade-in-up-dynamic animation-delay-200 drop-shadow-md max-w-2xl mx-auto">
            {heroContent.subheadline}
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
              className="w-full sm:w-auto px-8 py-6 text-lg font-semibold bg-transparent text-navy-foreground border-navy-foreground/40 hover:bg-navy-foreground/10 hover:text-navy-foreground"
            >
              Guarda i nostri siti
            </Button>
          </div>
          <p className="sr-only">
            Sito24h è una piattaforma che crea siti web professionali pronti in 24 ore. Offriamo siti veloci, moderni e ottimizzati per convertire, con un modello prova prima di pagare.
          </p>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
