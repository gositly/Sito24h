import { Globe, Users, Clock } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

const SocialProof = () => {
  const sitesCount = useCountUp({ end: 1250, duration: 2000, prefix: "+" });
  const satisfactionCount = useCountUp({ end: 97, duration: 2000, suffix: "%" });
  const hoursCount = useCountUp({ end: 24, duration: 1500, suffix: "h" });

  return (
    <section className="py-16 md:py-20 bg-navy">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {/* Metric 1 */}
          <div
            ref={sitesCount.ref}
            className="text-center animate-fade-in-up"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {sitesCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">siti realizzati nel 2025</p>
          </div>

          {/* Metric 2 */}
          <div
            ref={satisfactionCount.ref}
            className="text-center animate-fade-in-up animation-delay-100"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {satisfactionCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">clienti soddisfatti</p>
          </div>

          {/* Metric 3 */}
          <div
            ref={hoursCount.ref}
            className="text-center animate-fade-in-up animation-delay-200"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {hoursCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">lanci il tuo sito online</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
