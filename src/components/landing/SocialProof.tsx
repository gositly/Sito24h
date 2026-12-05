import { Building2, Briefcase, Users } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

const SocialProof = () => {
  const companiesCount = useCountUp({ end: 1000, duration: 1800, prefix: "+" });
  const projectsCount = useCountUp({ end: 1250, duration: 1800, prefix: "+" });
  const satisfactionCount = useCountUp({ end: 97, duration: 1500, suffix: "%", prefix: "+" });

  return (
    <section className="py-10 md:py-14 bg-navy">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {/* Metric 1 - Aziende gestite */}
          <div
            ref={companiesCount.ref}
            className="text-center animate-fade-in-up"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {companiesCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">aziende gestite</p>
          </div>

          {/* Metric 2 - Progetti lavorati */}
          <div
            ref={projectsCount.ref}
            className="text-center animate-fade-in-up animation-delay-100"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {projectsCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">progetti lavorati</p>
          </div>

          {/* Metric 3 - Clienti soddisfatti */}
          <div
            ref={satisfactionCount.ref}
            className="text-center animate-fade-in-up animation-delay-200"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2">
              {satisfactionCount.formattedValue}
            </div>
            <p className="text-navy-foreground/70 text-sm">clienti soddisfatti</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
