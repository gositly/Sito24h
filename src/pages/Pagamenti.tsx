import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Check, Shield, Clock, CreditCard, Star } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const plans = [
  {
    name: "Abbonamento Social",
    price: "249",
    description: "Gestione completa dei tuoi profili social",
    badge: "Canone mensile",
    features: [
      "Analisi e posizionamento del brand",
      "Piano editoriale iniziale strategico",
      "5 contenuti professionali al mese",
      "Calendario contenuti condiviso",
      "Pubblicazione e gestione profili",
      "Assistenza continua",
    ],
    recommended: false,
    checkoutUrl: "https://checkout.revolut.com/subscription/b4b64fc0-af43-423d-9b0a-c3d8a8ee2558",
  },
  {
    name: "Sito Web",
    price: "299",
    description: "Ideale per presentare la tua attività",
    features: [
      "Design personalizzato",
      "Versione mobile per telefono e tablet",
      "Dominio incluso",
    ],
    recommended: false,
    checkoutUrl: "https://checkout.revolut.com/pay/c84cf10b-8c94-4f7a-94fd-eb5e9c604a0c",
  },
  {
    name: "Sito Premium",
    price: "399",
    originalPrice: "499",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      "Design premium personalizzato",
      "Versione mobile per telefono e tablet",
      "Dominio incluso",
      "Restyling del logo incluso",
      "Assistenza 12 mesi inclusa",
      "Servizi digitali aggiuntivi",
    ],
    recommended: true,
    checkoutUrl: "https://checkout.revolut.com/pay/88d62bed-d847-4770-9fb6-5ea7200ac18e",
  },
  {
    name: "E-Commerce Express",
    price: "949",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      "Sviluppo Rapido in 5 Giorni",
      "Catalogo Prodotti Illimitato",
      "Social Commerce Ready: Sincronizzazione con Instagram & Facebook",
      "Pagamenti Sicuri: Configurazione Stripe, PayPal e Bonifico inclusa",
      "Mobile First Design: Ottimizzato per acquisti da smartphone",
      "Dashboard Vendite: Monitora ordini e fatturato in tempo reale",
    ],
    recommended: false,
    checkoutUrl: "https://checkout.revolut.com/pay/3246096a-38cf-41c0-8ef1-a9f9d797c176",
  },
];

const Pagamenti = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-20 pt-32">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-6 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Completa il tuo acquisto
            </h1>
            <p className="text-muted-foreground">
              Scegli il piano e procedi al pagamento sicuro
            </p>
          </div>

          {/* Banner 50% acconto */}
          <div className="max-w-7xl mx-auto mb-8 animate-fade-in-up">
            <div className="bg-primary/10 border border-primary/30 rounded-xl px-6 py-4 text-center">
              <span className="text-lg md:text-xl font-bold text-primary tracking-wide">
                50% ACCONTO E 50% ALLA CONSEGNA
              </span>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 max-w-7xl mx-auto mb-8">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-lg border-2 transition-all duration-300 animate-fade-in-up ${
                  plan.recommended
                    ? "border-primary scale-105 z-10"
                    : "border-border"
                }`}
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Badge */}
                {'badge' in plan && plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-foreground text-accent px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Consigliato
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-6 mt-2">
                  <h2 className="text-xl font-bold text-foreground mb-1">{plan.name}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex flex-col items-center">
                    {plan.originalPrice && (
                      <span className="text-base text-muted-foreground line-through">€{plan.originalPrice}</span>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className={`text-3xl font-bold ${plan.recommended ? 'text-primary' : 'text-foreground'}`}>€{plan.price}</span>
                      <span className="text-xs text-muted-foreground">+ IVA</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                    Cosa include
                  </h3>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-success" />
                        </div>
                        <span className="text-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Button
                  onClick={() => { window.location.href = plan.checkoutUrl; }}
                  size="lg"
                  className={`w-full transition-all duration-150 hover:scale-105 ${
                    plan.recommended
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                      : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                  }`}
                >
                  Paga Ora
                </Button>
              </div>
            ))}
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto animate-fade-in-up animation-delay-200">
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
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pagamenti;
