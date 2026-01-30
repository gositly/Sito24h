import { Button } from "@/components/ui/button";
import { 
  FileDown, 
  Calculator, 
  MapPin, 
  ClipboardList, 
  Phone, 
  Calendar 
} from "lucide-react";

const services = [
  {
    icon: FileDown,
    title: "Download PDF",
    description: "Per cataloghi o servizi",
  },
  {
    icon: Calculator,
    title: "Calcolatore dinamico",
    description: "Di preventivo",
  },
  {
    icon: MapPin,
    title: "Geolocalizzazione",
    description: "Con mappa interattiva",
  },
  {
    icon: ClipboardList,
    title: "Form avanzato",
    description: "Con campi condizionali",
  },
  {
    icon: Phone,
    title: "Pulsanti rapidi",
    description: "Chiamata, mail e WhatsApp",
  },
  {
    icon: Calendar,
    title: "Prenotazione online",
    description: "Sistema integrato",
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
    <section className="py-20 md:py-28 bg-secondary">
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

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-2 transition-all duration-200 ease-out animate-fade-in-up text-center"
              style={{ animationDelay: `${(index + 2) * 80}ms` }}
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
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-200 hover:scale-105"
          >
            Richiedi informazioni
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DigitalServices;
