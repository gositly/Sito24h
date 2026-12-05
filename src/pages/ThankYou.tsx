import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft, Mail } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const ThankYou = () => {
  const location = useLocation();
  const submissionConfirmed = (
    location.state as { submissionConfirmed?: boolean } | null
  )?.submissionConfirmed === true;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!submissionConfirmed) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-20 pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-8 animate-fade-in-up">
              <CheckCircle className="w-12 h-12 text-success" />
            </div>

            {/* Content */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up animation-delay-100">
              Grazie per la tua richiesta!
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 animate-fade-in-up animation-delay-200">
              Abbiamo ricevuto i tuoi dati, un nostro consulente dedicato analizzerà la tua richiesta e ti contatterà entro le prossime 24 ore per fornirti tutto il supporto necessario.
            </p>

            {/* Info Box */}
            <h2 className="sr-only">Prossimi passi</h2>
            <div className="bg-accent rounded-2xl p-6 md:p-8 mb-8 animate-fade-in-up animation-delay-300">
              <div className="flex items-start gap-4 text-left">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Controlla la tua email
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Ti invieremo una conferma all'indirizzo email fornito.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link to="/">
              <Button
                variant="outline"
                size="lg"
                className="animate-fade-in-up animation-delay-400"
              >
                <ArrowLeft className="mr-2 h-5 w-5" />
                Torna alla home
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ThankYou;
