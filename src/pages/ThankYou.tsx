import { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Phone, Sparkles, Video } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const PHONE_DISPLAY = "+39 344 143 7763";
const PHONE_HREF = "tel:+393441437763";

const nextSteps = [
  { icon: Phone, title: "Ti chiamiamo", text: "Un nostro consulente ti contatta entro poche ore per conoscere la tua attività." },
  { icon: Sparkles, title: "Creiamo il tuo sito", text: "In sole 24 ore prepariamo il tuo sito con l'intelligenza artificiale." },
  { icon: Video, title: "Lo guardiamo insieme", text: "In una videocall di 15-20 minuti lo vediamo e facciamo subito le modifiche." },
];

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

      <main className="flex-1 relative overflow-hidden pt-32 pb-16 md:pt-36 md:pb-20">
        <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-16 -translate-x-1/2 w-[640px] h-[380px] max-w-full rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, hsl(262 83% 70% / 0.2) 45%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 animate-fade-in-up">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up animation-delay-100">
              Grazie per la tua richiesta!
            </h1>
            <p className="text-lg text-muted-foreground mb-10 animate-fade-in-up animation-delay-200">
              Abbiamo ricevuto i tuoi dati. Ecco cosa succede adesso.
            </p>

            <h2 className="sr-only">Prossimi passi</h2>

            {/* Prossimi passi */}
            <ol className="grid sm:grid-cols-3 gap-4 text-left mb-8">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">Passo {index + 1}</span>
                  </div>
                  <p className="font-bold text-foreground mb-1">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>

            {/* Numero da salvare */}
            <div className="rounded-2xl bg-navy text-navy-foreground p-6 md:p-7 text-left flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <span className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-primary" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-0.5">Salva il nostro numero</h3>
                <p className="text-sm text-navy-foreground/70">
                  Ti chiameremo da questo numero: salvalo in rubrica così riconosci la chiamata.
                </p>
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center rounded-lg bg-white text-navy font-semibold px-4 py-2.5 whitespace-nowrap hover:bg-white/90 transition-colors"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <Button asChild variant="outline" size="lg" className="animate-fade-in-up animation-delay-400">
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

export default ThankYou;
