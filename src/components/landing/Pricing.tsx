import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Landing Page",
    price: "499",
    description: "Ideale per presentare la tua attività",
    features: [
      "1 pagina personalizzata",
      "Design responsive",
      "Form di contatto",
      "Ottimizzazione SEO base",
      "Hosting 12 mesi incluso",
    ],
    recommended: false,
  },
  {
    name: "Sito Completo",
    price: "999",
    description: "La soluzione completa per il tuo business",
    features: [
      "Fino a 5 pagine",
      "Design premium personalizzato",
      "Blog integrato",
      "Ottimizzazione SEO avanzata",
      "Hosting 12 mesi incluso",
      "Formazione e supporto",
    ],
    recommended: true,
  },
];

const Pricing = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Scegli il piano giusto per te
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Prezzi trasparenti, nessun costo nascosto
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-card rounded-2xl p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                plan.recommended
                  ? "border-primary scale-105"
                  : "border-border hover:-translate-y-1"
              }`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Consigliato
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    €{plan.price}
                  </span>
                  <span className="text-muted-foreground">/una tantum</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-success" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToForm}
                size="lg"
                className={`w-full ${
                  plan.recommended
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                    : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                }`}
              >
                Richiedi Preventivo
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
