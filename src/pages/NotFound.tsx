import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 relative overflow-hidden flex items-center justify-center pt-32 pb-20">
        <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-4 relative text-center">
          <p className="text-8xl md:text-9xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent mb-4">
            404
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Pagina non trovata</h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">
            La pagina che cerchi non esiste o è stata spostata. Torna alla home per scoprire come avere il tuo sito in 24 ore.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto font-semibold">
              <Link to="/">
                <ArrowLeft className="mr-1" />
                Torna alla home
              </Link>
            </Button>
            <Button asChild size="lg" variant="accessible" className="w-full sm:w-auto font-semibold shadow-glow">
              <Link to="/#contatti">
                Ricevi la bozza gratuita
                <ArrowRight className="ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
