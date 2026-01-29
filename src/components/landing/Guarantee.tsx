import { ShieldCheck, Check } from "lucide-react";

// Configurazione testi modificabili
const guaranteeContent = {
  title: "Garanzia Soddisfatto o Rimborsato",
  subtitle: "Prima vedi il sito, se ti piace lo compri, altrimenti non paghi nulla",
};

const guaranteePoints = [
  "Bozza visiva entro 24 ore dalla richiesta",
  "Soddisfatto o rimborsato al 100%",
  "Pagamento solo in caso di soddisfazione",
  "Revisioni gratuite incluse nel preventivo",
];

const Guarantee = () => {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--gradient-guarantee)" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-fade-in-up shadow-lg transition-transform duration-300 hover:scale-110">
            <ShieldCheck className="w-12 h-12 text-primary" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up animation-delay-100">
            {guaranteeContent.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            {guaranteeContent.subtitle}
          </p>

          {/* Guarantee Points */}
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border animate-fade-in-up animation-delay-300 transition-all duration-300 hover:shadow-xl hover:border-primary/30">
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {guaranteePoints.map((point, index) => (
                <div 
                  key={point} 
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 4) * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-success-foreground" />
                  </div>
                  <span className="text-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
