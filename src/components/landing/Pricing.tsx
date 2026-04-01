import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Abbonamento Social",
    price: "249",
    description: "Gestione completa dei tuoi profili social",
    badge: "Canone mensile",
    features: [
      { text: "Analisi e posizionamento del brand", link: null },
      { text: "Piano editoriale iniziale strategico", link: null },
      { text: "5 contenuti professionali al mese", link: null },
      { text: "Calendario contenuti condiviso", link: null },
      { text: "Pubblicazione e gestione profili", link: null },
      { text: "Assistenza continua", link: null },
    ],
    recommended: false,
    ctaText: "Richiedi informazioni",
  },
  {
    name: "Sito Web",
    price: "299",
    description: "Ideale per presentare la tua attività",
    features: [
      { text: "Design personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
    ],
    recommended: false,
    ctaText: "Richiedi informazioni",
  },
  {
    name: "Sito Premium",
    price: "399",
    originalPrice: "499",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
      { text: "Restyling del logo incluso", link: null },
      { text: "Assistenza 12 mesi inclusa", link: null },
      { text: "Servizi digitali aggiuntivi", link: "#servizi-digitali" },
    ],
    recommended: true,
    ctaText: "Richiedi informazioni",
  },
  {
    name: "E-Commerce Express",
    price: "949",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      { text: "Sviluppo Rapido in 5 Giorni", link: null },
      { text: "Catalogo Prodotti Illimitato", link: null },
      { text: "Social Commerce Ready: Sincronizzazione con Instagram & Facebook", link: null },
      { text: "Pagamenti Sicuri: Configurazione Stripe, PayPal e Bonifico inclusa", link: null },
      { text: "Mobile First Design: Ottimizzato per acquisti da smartphone", link: null },
      { text: "Dashboard Vendite: Monitora ordini e fatturato in tempo reale", link: null },
    ],
    recommended: false,
    badge: "50% acconto e 50% alla consegna",
    ctaText: "Richiedi informazioni",
  },
];

const sectionContent = {
  title: "Scegli il piano più adatto alle esigenze della tua azienda",
  subtitle: "Prezzi trasparenti, nessun costo nascosto",
};

const Pricing = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up-dynamic">
            {sectionContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up-dynamic animation-delay-100">
            {sectionContent.subtitle}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-2xl animate-fade-in-up-dynamic group ${
                plan.recommended
                  ? "border-primary scale-105 z-10 animate-bounce-card"
                  : "border-border hover:-translate-y-3 hover:border-primary/50"
              }`}
              style={{ animationDelay: `${(index + 2) * 80}ms` }}
            >
              {/* Badge */}
              {'badge' in plan && (plan as any).badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-foreground text-accent px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                  {(plan as any).badge}
                </div>
              )}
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
                  {'priceSuffix' in plan && (plan as any).priceSuffix && (
                    <span className="text-sm text-primary font-medium mt-1 text-center">{(plan as any).priceSuffix}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => {
                  const featureText = feature.text;
                  const featureLink = feature.link;
                  
                  return (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      {featureLink ? (
                        <button 
                          onClick={() => scrollToSection(featureLink)}
                          className="text-primary text-sm hover:underline text-left"
                        >
                          {featureText}
                        </button>
                      ) : (
                        <span className="text-foreground text-sm">{featureText}</span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToForm}
                size="lg"
                className={`w-full transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  plan.recommended
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                    : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                }`}
              >
                {plan.ctaText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
