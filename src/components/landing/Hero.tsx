import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.png";

// Configurazione testi modificabili
const heroContent = {
  headline: "Il tuo sito web pronto in 24 ore a soli 299€",
  subheadline: "Ricevi una bozza visiva in sole 24 ore, se ti piace lo acquisti, altrimenti non paghi nulla",
  ctaPrimary: "Richiedi Preventivo",
  ctaSecondary: "Come funziona",
};

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Hero image as background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Dark overlay for readability - reduced opacity */}
      <div className="absolute inset-0 bg-navy/70" />
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{ background: "var(--gradient-hero)" }}
      />
      
      {/* Content */}
      <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-foreground mb-6 animate-fade-in-up drop-shadow-lg">
            {heroContent.headline}
          </h1>
          <p className="text-lg md:text-xl text-navy-foreground/90 mb-8 animate-fade-in-up animation-delay-100 drop-shadow-md">
            {heroContent.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
            <Button
              size="lg"
              onClick={() => scrollToSection("#form")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 shadow-glow transition-all hover:scale-105 border-2 border-primary-foreground/20"
            >
              {heroContent.ctaPrimary}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              onClick={() => scrollToSection("#come-funziona")}
              variant="outline"
              className="bg-transparent border-2 border-navy-foreground text-navy-foreground hover:bg-navy-foreground/10 text-lg px-8 py-6 transition-all hover:scale-105"
            >
              {heroContent.ctaSecondary}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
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
