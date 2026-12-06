import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/* Telefono: pulsante sempre a portata di pollice.
   Compare dopo l'hero e si nasconde quando il modulo contatti è sullo schermo. */
const MobileStickyCta = () => {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer: IntersectionObserver | undefined;
    const form = document.getElementById("contatti");
    if (form && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.1 });
      observer.observe(form);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !formVisible;

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <Button
        onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })}
        size="lg"
        variant="accessible"
        tabIndex={visible ? 0 : -1}
        className="btn-shine w-full h-12 text-base font-semibold shadow-glow"
      >
        Ricevi la bozza gratuita
        <ArrowRight className="ml-1" />
      </Button>
      <p className="mt-1.5 text-center text-[11px] text-muted-foreground">Paghi solo se ti piace · nessun abbonamento</p>
    </div>
  );
};

export default MobileStickyCta;
