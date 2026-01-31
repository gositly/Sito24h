import { Button } from "@/components/ui/button";
import { Check, Star, Share2 } from "lucide-react";

const plans = [
  {
    name: "Sito Web",
    price: "299",
    description: "Ideale per presentare la tua attività",
    features: [
      "Design personalizzato",
      "Ottimizzazione SEO base",
      "Visualizzazione su tutti i dispositivi",
    ],
    recommended: false,
    ctaType: "form" as const,
    ctaText: "Richiedi informazioni",
  },
  {
    name: "Sito Premium",
    price: "399",
    originalPrice: "499",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato", link: null },
      { text: "Ottimizzazione SEO avanzata", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
      { text: "Restyling del logo incluso", link: null },
      { text: "Servizi digitali aggiuntivi", link: "#servizi-digitali" },
    ],
    recommended: true,
    ctaType: "form" as const,
    ctaText: "Richiedi informazioni",
  },
  {
    name: "Sito premium + creazione e gestione social",
    price: "549",
    originalPrice: "699",
    pricePrefix: "a partire da",
    priceSuffix: "/199€ al mese per gestione completa",
    description: "Soluzioni complete per la tua presenza digitale",
    features: [
      { text: "Lancio profili Instagram e Facebook", link: null },
      { text: "Gestione settimanale della comunicazione", link: null },
      { text: "Boost alla visibilità dell'attività", link: null },
      { text: "Supporto dedicato", link: null },
      { text: "Formazione completa", link: null },
      { text: "Aggiornamenti inclusi", link: null },
      { text: "Assistenza prioritaria", link: null },
    ],
    recommended: false,
    ctaType: "email" as const,
    ctaText: "Contattaci",
    icon: Share2,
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

  const handleEmailClick = () => {
    window.location.href = "mailto:info@sito24h.com?subject=Richiesta%20informazioni%20Sito%20Premium%20%2B%20Social";
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            {sectionContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {sectionContent.subtitle}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-lg border-2 transition-all duration-150 hover:shadow-2xl animate-fade-in-up group ${
                plan.recommended
                  ? "border-primary scale-105 z-10 animate-bounce-card"
                  : "border-border hover:-translate-y-2 hover:border-primary/50"
              }`}
              style={{ animationDelay: `${(index + 2) * 60}ms` }}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Consigliato
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                {plan.icon && (
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                    <plan.icon className="w-6 h-6 text-primary" />
                  </div>
                )}
                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex flex-col items-center justify-center">
                  {plan.pricePrefix && (
                    <span className="text-sm text-muted-foreground">{plan.pricePrefix}</span>
                  )}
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
                    <span className="text-sm text-primary font-medium mt-1">{plan.priceSuffix}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => {
                  const featureText = typeof feature === 'string' ? feature : feature.text;
                  const featureLink = typeof feature === 'string' ? null : feature.link;
                  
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
              {plan.ctaType === "form" ? (
                <Button
                  onClick={scrollToForm}
                  size="lg"
                  className={`w-full transition-all duration-150 hover:scale-105 hover:shadow-lg ${
                    plan.recommended
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                      : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                  }`}
                >
                  {plan.ctaText}
                </Button>
              ) : (
                <Button
                  onClick={handleEmailClick}
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-150 hover:scale-105 hover:shadow-lg"
                >
                  {plan.ctaText}
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
