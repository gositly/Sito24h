import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Mail, Rocket } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const PagamentoGrazie = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 relative overflow-hidden pt-32 pb-16 md:pt-36 md:pb-20">
        <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-16 -translate-x-1/2 w-[640px] h-[380px] max-w-full rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, hsl(262 83% 70% / 0.2) 45%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pagamento effettuato con successo</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Grazie per aver scelto Sito24h! Il tuo sito sarà online entro 15 minuti.
            </p>

            <h2 className="sr-only">Dettagli della conferma</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-left mb-8">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Rocket className="w-5 h-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Il tuo sito va online</h3>
                  <p className="text-sm text-muted-foreground">Lo pubblichiamo entro 15 minuti dal pagamento.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold text-foreground mb-1">Conferma via email</p>
                  <p className="text-sm text-muted-foreground">
                    Ricevi la conferma del pagamento e tutti i dettagli all'indirizzo email che ci hai indicato.
                  </p>
                </div>
              </div>
            </div>

            <Button asChild variant="outline" size="lg">
              <Link to="/">
                <ArrowLeft className="mr-1" />
                Torna alla home
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PagamentoGrazie;
