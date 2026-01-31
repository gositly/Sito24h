import { Button } from "@/components/ui/button";
import { 
  FileDown, 
  Calculator, 
  MapPin, 
  ClipboardList, 
  Phone, 
  Calendar,
  Users,
  Star
} from "lucide-react";

const services = [
  {
    icon: FileDown,
    title: "Download pdf per cataloghi o servizi",
    description: "Link a cataloghi di beni e/o servizi",
  },
  {
    icon: Calculator,
    title: "Calcolatore dinamico di preventivo",
    description: "Modulo dinamico che calcola un prezzo indicativo in base alle scelte dell'utente",
  },
  {
    icon: MapPin,
    title: "Sezione di geolocalizzazione",
    description: "Mappa interattiva per localizzare la tua attività da tutti i dispositivi",
  },
  {
    icon: ClipboardList,
    title: "Form di contatto avanzata",
    description: "Campi condizionali che cambiano in base alle risposte dell'utente per qualificare meglio il contatto",
  },
  {
    icon: Phone,
    title: "Pulsanti per avviare chiamate, mail, WhatsApp",
    description: "CTA dinamiche che avviano immediatamente l'interazione del cliente con la tua attività",
  },
  {
    icon: Calendar,
    title: "Sistema di prenotazione online",
    description: "Calendario interattivo per prenotare appuntamenti, visite o servizi",
  },
  {
    icon: Users,
    title: "Lavora con noi",
    description: "Ricevi candidature direttamente dal tuo sito web",
  },
  {
    icon: Star,
    title: "Recensioni verificate",
    description: "Integrazione con Trustpilot, Google o Facebook",
  },
];

const DigitalServices = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servizi-digitali" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            Servizi digitali aggiuntivi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            Funzionalità avanzate per potenziare il tuo sito web
          </p>
        </div>

        {/* Services Grid - First 6 cards in 3 columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {services.slice(0, 6).map((service, index) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-2 transition-all duration-150 ease-out animate-fade-in-up text-center"
              style={{ animationDelay: `${(index + 2) * 60}ms` }}
            >
              <div className="w-16 h-16 rounded-xl bg-accent flex items-center justify-center mb-5 mx-auto">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Last 2 cards centered */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-5xl mx-auto mt-6 md:mt-8">
          {services.slice(6).map((service, index) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-2 transition-all duration-150 ease-out animate-fade-in-up text-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-21.33px)]"
              style={{ animationDelay: `${(index + 8) * 60}ms` }}
            >
              <div className="w-16 h-16 rounded-xl bg-accent flex items-center justify-center mb-5 mx-auto">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-fade-in-up animation-delay-300">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-150 hover:scale-105"
          >
            Richiedi informazioni
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DigitalServices;
