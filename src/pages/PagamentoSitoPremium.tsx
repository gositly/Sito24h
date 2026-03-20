import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Shield, Clock, CreditCard, Star } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const features = [
  "Design premium personalizzato",
  "Ottimizzazione SEO avanzata",
  "Versione mobile per telefono e tablet",
  "Dominio incluso",
  "Restyling del logo incluso",
  "Assistenza 12 mesi inclusa",
  "Servizi digitali aggiuntivi",
];

const PagamentoSitoPremium = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePayment = () => {
    window.location.href = "https://checkout.revolut.com/pay/88d62bed-d847-4770-9fb6-5ea7200ac18e";
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-20 pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            {/* Title */}
            <div className="text-center mb-10 animate-fade-in-up">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Riepilogo ordine
              </h1>
              <p className="text-muted-foreground">
                Completa il pagamento per mandare live il tuo sito web
              </p>
            </div>

            {/* Order Card */}
            <div className="bg-card rounded-2xl border-2 border-primary shadow-lg p-6 md:p-8 mb-6 animate-fade-in-up animation-delay-100 relative">
              {/* Recommended Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <Star className="w-4 h-4" />
                Consigliato
              </div>

              <div className="flex items-center justify-between mb-6 pb-6 border-b border-border mt-2">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Sito Premium</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Sito completo, Restyling Logo e Servizi aggiuntivi
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-base text-muted-foreground line-through block">€499</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">€399</span>
                  </div>
                  <span className="text-xs text-muted-foreground">+ IVA</span>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                  Cosa include
                </h3>
                <ul className="space-y-3">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <span className="text-lg font-semibold text-foreground">Totale</span>
                <div className="text-right">
                  <span className="text-base text-muted-foreground line-through block">€499</span>
                  <span className="text-2xl font-bold text-primary">€399 <span className="text-sm font-normal text-muted-foreground">+ IVA</span></span>
                </div>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-200">
              <div className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-accent">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Pagamento sicuro</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-accent">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Online in 24h</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-accent">
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Pagamento unico</span>
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={handlePayment}
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold py-6 shadow-glow transition-all duration-150 hover:scale-105 animate-fade-in-up animation-delay-300"
            >
              Paga Ora
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PagamentoSitoPremium;
