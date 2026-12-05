import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FileDown,
  Calculator,
  MapPin,
  ClipboardList,
  Phone,
  Calendar,
  Users,
  Star,
  KeyRound,
} from "lucide-react";
import { Reveal } from "@/hooks/useReveal";

type Service = {
  icon: typeof Star;
  title: string;
  description: string;
  /** Servizio non compreso nei prezzi del listino */
  excluded?: boolean;
};

const services: Service[] = [
  {
    icon: FileDown,
    title: "Download PDF",
    description: "Link diretto a cataloghi di beni/servizi offerti",
  },
  {
    icon: Calculator,
    title: "Calcolatore preventivi",
    description: "Modulo dinamico di calcolo dei prezzi in base alle scelte dell'utente",
  },
  {
    icon: MapPin,
    title: "Sezione di geolocalizzazione",
    description: "Mappa interattiva per localizzare la tua attività da tutti i dispositivi",
  },
  {
    icon: ClipboardList,
    title: "Modulo di contatto avanzato",
    description:
      "Campi condizionali che cambiano in base alle risposte dell'utente per qualificare meglio il contatto",
  },
  {
    icon: Phone,
    title: "Pulsanti per avviare chiamate, mail, WhatsApp",
    description:
      "CTA dinamiche che avviano immediatamente l'interazione del cliente con la tua attività",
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
  {
    icon: KeyRound,
    title: "Area riservata",
    description: "Area clienti o area riservata con accesso personale",
    excluded: true,
  },
];


const ServiceCard = ({ service, delay }: { service: Service; delay: number }) => (
  <Reveal from="up" delay={delay} className="h-full">
    <div className="relative group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      {service.excluded && (
        <span className="absolute top-3 right-3 rounded-full bg-pink-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
          Escluso dal listino
        </span>
      )}
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-primary">
        <service.icon className="w-6 h-6 text-primary transition-colors duration-300 group-hover:text-primary-foreground" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1.5 pr-2">{service.title}</h3>
      <p className="text-sm text-muted-foreground">{service.description}</p>
    </div>
  </Reveal>
);

const DigitalServices = () => {
  const scrollToForm = () => {
    const element = document.querySelector("#contatti");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servizi-digitali" className="relative py-12 md:py-16 bg-background overflow-hidden">
            <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-10">
          <Reveal from="up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Servizi digitali aggiuntivi
            </h2>
          </Reveal>
          <Reveal from="up" delay={100}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Funzionalità avanzate per potenziare il tuo sito web
            </p>
          </Reveal>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} delay={(index % 3) * 90} />
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={120} className="text-center mt-8 block">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-accessible hover:bg-accessible-hover text-accessible-foreground font-semibold px-8 py-6 text-lg shadow-glow transition-all duration-300 hover:scale-105"
          >
            Voglio il mio sito
            <ArrowRight className="ml-1" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default DigitalServices;
