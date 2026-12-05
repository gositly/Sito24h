import logo from "@/assets/logo-about.webp.asset.json";

const aboutContent = {
  title: "Chi siamo",
  paragraph1: "Da oltre 5 anni trasformiamo business in esperienze digitali ad alte prestazioni. Siamo un team giovane che ha scelto di sfidare il mercato con una formula unica: siti web di alta qualità, tempi record e zero rischi per il cliente.",
  paragraph2: "Solo nel 2025 abbiamo aiutato oltre 1.250 aziende a creare la propria presenza online, unendo una velocità d'esecuzione imbattibile a una cura maniacale per il dettaglio. Il nostro obiettivo è trasformare la tua idea in un sito professionale d'eccellenza, capace di convertire ogni visitatore in cliente. Se la tua visione merita di essere online, noi la rendiamo realtà oggi stesso."
};

const AboutUs = () => {
  return (
    <section id="chi-siamo" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Logo e titolo */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6 animate-fade-in-up">
            <img 
              alt="Sito24h Logo" 
              className="h-20 md:h-24 w-auto object-contain" 
              src={logo.url}
              width={221}
              height={250}
              loading="lazy"
              decoding="async" 
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 animate-fade-in-up animation-delay-100">
            {aboutContent.title}
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-lg text-muted-foreground animate-fade-in-up animation-delay-200">
              {aboutContent.paragraph1}
            </p>
            <p className="text-lg text-muted-foreground animate-fade-in-up animation-delay-300">
              {aboutContent.paragraph2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
