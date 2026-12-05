import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CookiePolicyDialog from "./CookiePolicyDialog";
import { X } from "lucide-react";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie_consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-fade-in-up">
      <div className="container mx-auto">
        <div className="bg-card rounded-2xl shadow-xl border border-border p-6 md:flex md:items-center md:justify-between gap-6">
          <div className="flex-1 mb-4 md:mb-0">
            <p className="text-foreground text-sm">
              Utilizziamo i cookie per migliorare la tua esperienza sul nostro sito. 
              Continuando a navigare, accetti la nostra{" "}
              <CookiePolicyDialog>
                <Button variant="link" className="text-accessible-link h-auto p-0 text-sm font-normal align-baseline underline">
                  Cookie Policy
                </Button>
              </CookiePolicyDialog>{" "}
              e la{" "}
              <Link to="/privacy-policy" className="text-accessible-link underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={declineCookies}
              className="text-muted-foreground"
            >
              Rifiuta
            </Button>
            <Button
              size="sm"
              onClick={acceptCookies}
              variant="accessible"
            >
              Accetta
            </Button>
          </div>
          <button
            onClick={declineCookies}
            className="absolute top-2 right-2 md:hidden p-2 text-muted-foreground hover:text-foreground"
            aria-label="Chiudi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
