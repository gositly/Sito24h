import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Eye, Star } from "lucide-react";
import { Reveal } from "@/hooks/useReveal";

const plans = [
  {
    name: "Sito Web",
    price: "399",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Ideale per presentare la tua attività",
    features: [
      { text: "Design personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
    ],
    recommended: false,
    ctaText: "Ricevi la bozza gratuita",
  },
  {
    name: "Sito Premium",
    price: "499",
    originalPrice: "599",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato", link: null },
      { text: "Versione mobile per telefono e tablet", link: null },
      { text: "Dominio incluso", link: null },
      { text: "Restyling del logo incluso", link: null },
      { text: "Assistenza 6 mesi inclusa", link: null },
      { text: "Servizi digitali aggiuntivi", link: "#servizi-digitali" },
    ],
    recommended: true,
    ctaText: "Ricevi la bozza gratuita",
  },
  {
    name: "E-Commerce Express",
    price: "799",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      { text: "Sviluppo rapido in 5 giorni", link: null },
      { text: "Paghi solo se ti piace", link: null },
      { text: "Catalogo prodotti incluso", link: null },
      { text: "Pagamenti sicuri: configurazione con i principali sistemi di pagamento", link: null },
      { text: "Dashboard di monitoraggio vendite e gestione e-shop", link: null },
      { text: "Ottimizzato per acquisti da mobile", link: null },
    ],
    recommended: false,
    ctaText: "Ricevi la bozza gratuita",
  },
  {
    name: "Company Profile",
    price: "49",
    priceSuffix: "una tantum",
    hideGuarantee: true,
    description: "La soluzione entry-level per essere subito online",
    features: [
      { text: "Profilo aziendale professionale", link: null },
      { text: "Presentazione attività e servizi", link: null },
      { text: "Contatti e riferimenti aziendali", link: null },
      { text: "Design responsive", link: null },
      { text: "Ottimizzazione per smartphone", link: null },
    ],
    recommended: false,
    ctaText: "Richiedi informazioni",
  },
];

const sectionContent = {
  title: "Piani",
  subtitle: "Scegli il piano più adatto alle esigenze della tua azienda. Prezzi trasparenti, nessun costo nascosto.",
};

const Pricing = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#contatti");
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
    <section id="pricing" className="relative py-10 md:py-16 bg-navy overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-[0.25] pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-10">
          <Reveal from="left">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-foreground mb-4">
              {sectionContent.title}
            </h2>
          </Reveal>
          <Reveal from="left" delay={120}>
            <p className="text-lg text-navy-foreground/70 max-w-2xl mx-auto">
              {sectionContent.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Pricing Cards */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl md:mx-auto items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:px-0 pt-5 md:pt-0 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} from="up" delay={index * 110} className={`h-full shrink-0 w-[85%] sm:w-[60%] md:w-auto snap-center ${plan.recommended ? "order-first md:order-none" : ""}`}>
              <div
                className={`relative h-full flex flex-col card-premium rounded-2xl p-6 lg:p-8 shadow-lg border-2 ${
                  plan.recommended
                    ? "border-primary lg:scale-[1.04] z-10 animate-bounce-card shadow-glow"
                    : "border-border"
                }`}
              >
                {plan.recommended && (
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
                      <span className={`text-4xl font-bold ${plan.recommended ? "text-primary" : "text-foreground"}`}>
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

                {/* Garanzia (non per il Company Profile) */}
                {!("hideGuarantee" in plan && plan.hideGuarantee) && (
                  <div className="flex items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-2 mb-6 text-sm font-medium text-foreground">
                    <Eye className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                    Vedi il sito prima di pagare
                  </div>
                )}

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      {feature.link ? (
                        <button
                          onClick={() => scrollToSection(feature.link!)}
                          className="text-primary text-sm hover:underline text-left"
                        >
                          {feature.text}
                        </button>
                      ) : (
                        <span className="text-foreground text-sm">{feature.text}</span>
                      )}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={scrollToForm}
                  size="lg"
                  className={`w-full mt-auto transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                    plan.recommended
                      ? "bg-accessible hover:bg-accessible-hover text-accessible-foreground font-semibold shadow-glow"
                      : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                  }`}
                >
                  {plan.ctaText}
                  <ArrowRight className="ml-1" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="md:hidden text-center text-xs text-navy-foreground/60 mt-1">Scorri di lato per vedere tutti i piani →</p>

        {/* Pagamento unico */}
        <p className="text-center text-navy-foreground/80 mt-8 max-w-2xl mx-auto">
          <span className="font-semibold text-navy-foreground">Pagamento unico:</span> nessun canone, nessun
          abbonamento, nessun costo mensile o annuale. Il sito è tuo e non ci devi più nulla.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
