import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Check, Star, Shield, Clock, CreditCard } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Reveal } from "@/hooks/useReveal";

const plans = [
  {
    name: "Sito Web",
    price: "399",
    priceSuffix: "una tantum",
    description: "Ideale per presentare la tua attività",
    features: [
      { text: "Design personalizzato" },
      { text: "Versione mobile per telefono e tablet" },
      { text: "Dominio incluso" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/c84cf10b-8c94-4f7a-94fd-eb5e9c604a0c",
  },
  {
    name: "Sito Premium",
    price: "499",
    originalPrice: "599",
    priceSuffix: "una tantum",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato" },
      { text: "Versione mobile per telefono e tablet" },
      { text: "Dominio incluso" },
      { text: "Restyling del logo incluso" },
      { text: "Assistenza 12 mesi inclusa" },
      { text: "Servizi digitali aggiuntivi" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/8e1bb238-0be5-45a3-ad5e-dcd373d6234a",
  },
  {
    name: "E-Commerce Express",
    price: "949",
    priceSuffix: "Acconto 50% e saldo alla consegna",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      { text: "Sviluppo Rapido in 5 Giorni" },
      { text: "Catalogo Prodotti Illimitato" },
      { text: "Pagamenti Sicuri: Configurazione con i principali sistemi di pagamento" },
      { text: "Ottimizzato per acquisti da smartphone" },
      { text: "Dashboard di monitoraggio delle vendite in tempo reale" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/3246096a-38cf-41c0-8ef1-a9f9d797c176",
  },
  {
    name: "Company Profile",
    price: "49",
    priceSuffix: "una tantum",
    description: "La soluzione entry-level per essere subito online",
    features: [
      { text: "Profilo aziendale professionale" },
      { text: "Presentazione attività e servizi" },
      { text: "Contatti e riferimenti aziendali" },
      { text: "Design responsive" },
      { text: "Ottimizzazione per smartphone" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/75ca5c00-b3eb-4ad6-a846-8f64c101ebd9",
  },
];

const Pagamenti = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-20 pt-32 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 tech-glow pointer-events-none" />
        <div className="container mx-auto px-4 relative">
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
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 max-w-7xl mx-auto mb-12 items-stretch">
            {plans.map((plan, index) => (
              <Reveal key={plan.name} from="up" delay={index * 110} className="h-full">
                <div
                  className={`relative h-full flex flex-col card-premium rounded-2xl p-6 lg:p-8 shadow-lg border-2 ${
                    plan.name === "Sito Premium"
                      ? "border-primary lg:scale-[1.04] z-10 animate-bounce-card shadow-glow"
                      : "border-border"
                  }`}
                >
                  {plan.name === "Sito Premium" && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-lg">
                      <Star className="w-4 h-4" />
                      Consigliato
                    </div>
                  )}
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 min-h-[2.5rem]">
                      {plan.description}
                    </p>
                    <div className="flex flex-col items-center justify-center">
                      {plan.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          €{plan.originalPrice}
                        </span>
                      )}
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-foreground">
                          €{plan.price}
                        </span>
                        <span className="text-sm text-muted-foreground">+ IVA</span>
                      </div>
                      {plan.priceSuffix && (
                        <span className="text-xs italic text-muted-foreground mt-1 text-center">
                          {plan.priceSuffix}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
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
                    onClick={() => {
                      window.location.href = plan.checkoutUrl;
                    }}
                    size="lg"
                    className="w-full mt-auto bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    Paga Ora
                  </Button>
                </div>
              </Reveal>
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
