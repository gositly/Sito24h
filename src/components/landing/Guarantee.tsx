import { ShieldCheck, Check } from "lucide-react";

const guaranteeContent = {
  title: "Zero rischi, nessun costo anticipato",
  subtitle: "Prima vedi il sito, se ti piace lo compri, altrimenti non paghi nulla",
};

const guaranteePoints = [
  "Nessun vincolo",
  "Pagamento solo in caso di soddisfazione",
];

const guaranteePointCentered = "Revisioni gratuite incluse nel preventivo";

const Guarantee = () => {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--gradient-guarantee)" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-fade-in-up shadow-lg transition-transform duration-150 hover:scale-110">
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
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border animate-fade-in-up animation-delay-300 transition-all duration-150 hover:shadow-xl hover:border-primary/30">
            {/* First row - 2 items side by side */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-12">
              {guaranteePoints.map((point, index) => (
                <div 
                  key={point} 
                  className="flex items-center gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 4) * 60}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-success-foreground" />
                  </div>
                  <span className="text-foreground">{point}</span>
                </div>
              ))}
            </div>
            {/* Second row - centered item */}
            <div className="flex justify-center mt-4">
              <div 
                className="flex items-center gap-3 animate-fade-in-up"
                style={{ animationDelay: `360ms` }}
              >
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-success-foreground" />
                </div>
                <span className="text-foreground">{guaranteePointCentered}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
