import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Clock, CreditCard, Lock, Rocket, Star } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import mastercardLogo from "@/assets/mastercard.webp.asset.json";
import visaLogo from "@/assets/visa.webp.asset.json";
import amexLogo from "@/assets/amex.webp.asset.json";
import applePayLogo from "@/assets/apple-pay.webp.asset.json";
import googlePayLogo from "@/assets/google-pay.webp.asset.json";

type Plan = {
  name: string;
  price: string;
  originalPrice?: string;
  priceSuffix: string | null;
  description: string;
  features: { text: string }[];
  checkoutUrl: string;
  recommended?: boolean;
};

const plans: Plan[] = [
  {
    name: "Company Profile",
    price: "49",
    priceSuffix: "una tantum, nessun abbonamento",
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
  {
    name: "Sito Web",
    price: "399",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Ideale per presentare la tua attività",
    features: [
      { text: "Design personalizzato" },
      { text: "Versione mobile per telefono e tablet" },
      { text: "Dominio incluso" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/a5ddc774-7198-4005-a5d0-7559c645489b",
  },
  {
    name: "Sito Premium",
    recommended: true,
    price: "499",
    originalPrice: "599",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Sito completo, Restyling Logo e Servizi aggiuntivi",
    features: [
      { text: "Design premium personalizzato" },
      { text: "Versione mobile per telefono e tablet" },
      { text: "Dominio incluso" },
      { text: "Restyling del logo incluso" },
      { text: "Assistenza 6 mesi inclusa" },
      { text: "Servizi digitali aggiuntivi" },
    ],
    checkoutUrl: "https://checkout.revolut.com/pay/8e1bb238-0be5-45a3-ad5e-dcd373d6234a",
  },
  {
    name: "E-Commerce Express",
    price: "799",
    priceSuffix: "una tantum, nessun abbonamento",
    description: "Soluzione rapida per vendere i tuoi prodotti e servizi online",
    features: [
      { text: "Sviluppo rapido in 5 giorni" },
      { text: "Paghi solo se ti piace" },
      { text: "Catalogo prodotti incluso" },
      { text: "Pagamenti sicuri: configurazione con i principali sistemi di pagamento" },
      { text: "Dashboard di monitoraggio vendite e gestione e-shop" },
      { text: "Ottimizzato per acquisti da mobile" },
    ],
    checkoutUrl: "https://checkout.revolut.com/payment-link/a91a12a5-91dc-4194-8012-47adcd391887",
  },
];

const paymentLogos = [
  { src: visaLogo.url, alt: "Visa", width: 144 },
  { src: mastercardLogo.url, alt: "Mastercard", width: 96 },
  { src: amexLogo.url, alt: "American Express", width: 171 },
  { src: applePayLogo.url, alt: "Apple Pay", width: 96 },
  { src: googlePayLogo.url, alt: "Google Pay", width: 96 },
];

const trustSignals = [
  { icon: Lock, title: "Pagamento sicuro", text: "Su piattaforma Revolut" },
  { icon: Rocket, title: "Online in 15 minuti", text: "Subito dopo il pagamento" },
  { icon: CreditCard, title: "Pagamento unico", text: "Nessun canone o abbonamento" },
];

const Pagamenti = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 relative overflow-hidden pt-32 pb-16 md:pt-36 md:pb-20">
        <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-16 -translate-x-1/2 w-[720px] h-[420px] max-w-full rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, hsl(262 83% 70% / 0.2) 45%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 relative">
          {/* Titolo */}
          <div className="text-center mb-10 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Pagamento sicuro
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
              Completa il tuo acquisto
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Scegli il piano concordato in videocall e paga in sicurezza: in 15 minuti il tuo sito è online.
            </p>
          </div>

          {/* Piani */}
          <h2 className="sr-only">Piani disponibili</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative h-full flex flex-col rounded-2xl p-6 lg:p-7 bg-card border-2 shadow-lg transition-transform duration-200 hover:-translate-y-1 ${
                  plan.recommended ? "border-primary shadow-glow" : "border-border"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5" aria-hidden="true" />
                    Consigliato
                  </div>
                )}

                <div className="text-center mb-5">
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 min-h-[2.5rem]">{plan.description}</p>
                  {plan.originalPrice && (
                    <span className="block text-lg text-muted-foreground line-through">€{plan.originalPrice}</span>
                  )}
                  <div className="flex items-baseline justify-center gap-1">
                    <span className={`text-4xl font-bold ${plan.recommended ? "text-primary" : "text-foreground"}`}>
                      €{plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground">+ IVA</span>
                  </div>
                  {plan.priceSuffix && (
                    <span className="block text-xs italic text-muted-foreground mt-1">{plan.priceSuffix}</span>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-2 mb-5 text-sm font-medium text-foreground">
                  <Clock className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  Online in 15 minuti
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </span>
                      <span className="text-foreground text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => {
                    window.location.href = plan.checkoutUrl;
                  }}
                  size="lg"
                  variant={plan.recommended ? "accessible" : "default"}
                  className={`w-full mt-auto font-semibold transition-transform duration-200 hover:scale-[1.02] ${
                    plan.recommended ? "shadow-glow" : "bg-secondary-foreground hover:bg-secondary-foreground/90 text-secondary"
                  }`}
                >
                  Paga ora
                  <ArrowRight className="ml-1" />
                </Button>
              </div>
            ))}
          </div>

          {/* Garanzie e metodi di pagamento */}
          <div className="max-w-4xl mx-auto mt-10 rounded-2xl bg-card border border-border shadow-md p-6 md:p-8">
            <div className="grid sm:grid-cols-3 gap-5">
              {trustSignals.map((signal) => (
                <div key={signal.title} className="flex items-center gap-3 justify-center sm:justify-start">
                  <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <signal.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-semibold text-foreground">{signal.title}</span>
                    <span className="block text-xs text-muted-foreground">{signal.text}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-border flex flex-wrap items-center justify-center gap-5">
              {paymentLogos.map((logo) => (
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pagamenti;
