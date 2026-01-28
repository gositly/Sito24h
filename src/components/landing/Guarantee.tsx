import { ShieldCheck, Check } from "lucide-react";

const guaranteePoints = [
  "Bozza visiva entro 24 ore dalla richiesta",
  "Soddisfatto o rimborsato al 100%",
  "Pagamento solo in caso di soddisfazione del cliente",
  "Revisioni gratuite incluse nel preventivo",
];

const Guarantee = () => {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--gradient-guarantee)" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Garanzia Soddisfatto o Rimborsato
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Non rischi nulla. Se la bozza non ti convince, ti rimborsiamo completamente.
          </p>

          {/* Guarantee Points */}
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border">
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {guaranteePoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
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
