import { Globe, Users, Clock } from "lucide-react";

// Configurazione metriche modificabili
const metrics = [
  {
    icon: Globe,
    value: "+1250",
    label: "siti realizzati nel 2025",
  },
  {
    icon: Users,
    value: "97%",
    label: "clienti soddisfatti",
  },
  {
    icon: Clock,
    value: "3 giorni",
    label: "tempo medio di lancio online",
  },
];

const SocialProof = () => {
  return (
    <section className="py-16 md:py-20 bg-navy">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <metric.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
                {metric.value}
              </div>
              <p className="text-navy-foreground/70 text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
