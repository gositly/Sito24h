import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Check, Shield, Clock, CreditCard, Star } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const plans = [
  {
    name: "Abbonamento Social",
    price: "249",
    priceSuffix: "Canone mensile",
    description: "Gestione completa dei tuoi profili social",
    features: [
      { text: "Analisi e posizionamento del brand", link: null },
      { text: "Piano editoriale iniziale strategico", link: null },
      { text: "5 contenuti professionali al mese", link: null },
      { text: "Calendario contenuti condiviso", link: null },
      { text: "Pubblicazione e gestione profili", link: null },
      { text: "Assistenza continua", link: null },
    ],
    recommended: false,
    checkoutUrl: "https://checkout.revolut.com/subscription/b4b64fc0-af43-423d-9b0a-c3d8a8ee2558",
  },
  {
    name: "Sito Web",
    price: "299",
    priceSuffix: "una tantum",
    description: "Ideale per presentare la tua attività",
    features: [
      { text: "Design personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
    ],
    recommended: false,
    checkoutUrl: "https://checkout.revolut.com/pay/c84cf10b-8c94-4f7a-94fd-eb5e9c604a0c",
  },
  {
    name: "Sito Premium",
    price: "399",
    originalPrice: "499",
    priceSuffix: "una tantum",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
      { text: "Restyling del logo incluso", link: null },
      { text: "Assistenza 12 mesi inclusa", link: null },
      { text: "Servizi digitali aggiuntivi", link: null },
    ],
    recommended: true,
    checkoutUrl: "https://checkout.revolut.com/pay/88d62bed-d847-4770-9fb6-5ea7200ac18e",
  },
  {
    name: "E-Commerce Express",
    price: "949",
    priceSuffix: "Acconto 50% e saldo alla consegna",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      { text: "Sviluppo Rapido in 5 Giorni", link: null },
      { text: "Catalogo Prodotti Illimitato", link: null },
      { text: "Pagamenti Sicuri: Configurazione con i principali sistemi di pagamento", link: null },
      { text: "Ottimizzato per acquisti da smartphone", link: null },
      { text: "Dashboard di monitoraggio delle vendite in tempo reale", link: null },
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

      <main className="flex-1 py-20 pt-32 bg-secondary">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Completa il tuo acquisto
            </h1>
            <p className="text-muted-foreground">
              Scegli il piano e procedi al pagamento sicuro
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 max-w-7xl mx-auto mb-12">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-2xl animate-fade-in-up group ${
                  plan.recommended
                    ? "border-primary scale-105 z-10"
                    : "border-border hover:-translate-y-3 hover:border-primary/50"
                }`}
                style={{ animationDelay: `${(index + 2) * 80}ms` }}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Consigliato
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex flex-col items-center justify-center">
                    {plan.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        €{plan.originalPrice}
                      </span>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-bold ${plan.recommended ? 'text-primary' : 'text-foreground'}`}>
                        €{plan.price}
                      </span>
                      <span className="text-sm text-muted-foreground">+ IVA</span>
                    </div>
                    {plan.priceSuffix && (
                      <span className="text-xs italic text-muted-foreground mt-1 text-center">{plan.priceSuffix}</span>
                    )}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-foreground text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => { window.location.href = plan.checkoutUrl; }}
                  size="lg"
                  className={`w-full transition-all duration-300 hover:scale-105 hover:shadow-lg ${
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
