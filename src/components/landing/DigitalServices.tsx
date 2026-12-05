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
import bgPdf from "@/assets/service-pdf.jpg";
import bgCalcolatore from "@/assets/service-calcolatore.jpg";
import bgGeo from "@/assets/service-geo.jpg";
import bgForm from "@/assets/service-form.jpg";
import bgContatti from "@/assets/service-contatti.jpg";
import bgPrenotazione from "@/assets/service-prenotazione.jpg";
import bgLavora from "@/assets/service-lavora.jpg";
import bgRecensioni from "@/assets/service-recensioni.jpg";

type Service = {
  icon: typeof Star;
  title: string;
  description: string;
  image?: string;
  /** Servizio non compreso nei prezzi del listino */
  excluded?: boolean;
};

const services: Service[] = [
  {
    icon: FileDown,
    title: "Download PDF",
    description: "Link diretto a cataloghi di beni/servizi offerti",
    image: bgPdf,
  },
  {
    icon: Calculator,
    title: "Calcolatore preventivi",
    description: "Modulo dinamico di calcolo dei prezzi in base alle scelte dell'utente",
    image: bgCalcolatore,
  },
  {
    icon: MapPin,
    title: "Sezione di geolocalizzazione",
    description: "Mappa interattiva per localizzare la tua attività da tutti i dispositivi",
    image: bgGeo,
  },
  {
    icon: ClipboardList,
    title: "Modulo di contatto avanzato",
    description:
      "Campi condizionali che cambiano in base alle risposte dell'utente per qualificare meglio il contatto",
    image: bgForm,
  },
  {
    icon: Phone,
    title: "Pulsanti per avviare chiamate, mail, WhatsApp",
    description:
      "CTA dinamiche che avviano immediatamente l'interazione del cliente con la tua attività",
    image: bgContatti,
  },
  {
    icon: Calendar,
    title: "Sistema di prenotazione online",
    description: "Calendario interattivo per prenotare appuntamenti, visite o servizi",
    image: bgPrenotazione,
  },
  {
    icon: Users,
    title: "Lavora con noi",
    description: "Ricevi candidature direttamente dal tuo sito web",
    image: bgLavora,
  },
  {
    icon: Star,
    title: "Recensioni verificate",
    description: "Integrazione con Trustpilot, Google o Facebook",
    image: bgRecensioni,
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
    <div className="group relative h-full min-h-[300px] md:min-h-[340px] rounded-2xl overflow-hidden shadow-lg border border-border flex flex-col justify-end text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
      {service.image ? (
        <img
          src={service.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={768}
          height={512}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 tech-grid opacity-40" aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/45" />
      {service.excluded && (
        <span className="absolute top-3 right-3 z-10 rounded-full bg-pink-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md">
          Escluso dal listino
        </span>
      )}

      <div className="relative p-6 md:p-8">
        <div className="w-16 h-16 rounded-xl bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center mb-5 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
          <service.icon className="w-8 h-8 text-primary-foreground" />
        </div>
        <h3 className="text-lg md:text-xl font-bold text-navy-foreground mb-2 drop-shadow">
          {service.title}
        </h3>
        <p className="text-navy-foreground/85 text-sm">{service.description}</p>
      </div>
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
      <div className="absolute inset-0 tech-glow pointer-events-none" />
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard key={service.title} service={service} delay={index * 90} />
          ))}
        </div>

        {/* Last 2 cards centered */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-6xl mx-auto mt-6 md:mt-8">
          {services.slice(6).map((service, index) => (
            <div
              key={service.title}
              className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-21.33px)]"
            >
              <ServiceCard service={service} delay={index * 90} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <Reveal from="up" delay={120} className="text-center mt-8 block">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-glow transition-all duration-300 hover:scale-105"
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
