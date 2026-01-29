import { Heart, Briefcase, Zap } from "lucide-react";
import logo from "@/assets/logo-sito24h.png";

// Configurazione testi modificabili
const aboutContent = {
  title: "Chi siamo",
  description:
    "Siamo un'azienda giovane con un team che opera nel digitale da più di 5 anni. Trasformiamo idee e business in siti web professionali, curati nei dettagli e pensati per convertire.",
};

const boxes = [
  {
    icon: Heart,
    title: "Valori",
    items: ["Focus su qualità", "Trasparenza", "Orientamento ai risultati"],
  },
  {
    icon: Briefcase,
    title: "Servizi offerti",
    items: [
      "Creazione e restyling di siti web",
      "Creazione Company Profile",
      "Servizi digitali aggiuntivi",
    ],
  },
  {
    icon: Zap,
    title: "Velocità di presa in carico",
    items: [
      "Analisi rapida del progetto",
      "Avvio immediato",
      "Consegna e test in tempi ridotti",
    ],
  },
];

const AboutUs = () => {
  return (
    <section id="chi-siamo" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Logo e titolo */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-2xl p-4 shadow-lg animate-fade-in-up">
              <img
                src={logo}
                alt="Sito24H Logo"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up animation-delay-100">
            {aboutContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            {aboutContent.description}
          </p>
        </div>

        {/* 3 Box */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {boxes.map((box, index) => (
            <div
              key={box.title}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5 mx-auto">
                <box.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4 text-center">
                {box.title}
              </h3>
              <ul className="space-y-2">
                {box.items.map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground text-sm text-center"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
