import { useState, useEffect } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const ExitIntentPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(() => {
    return sessionStorage.getItem("exitIntentShown") === "true";
  });

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger only when mouse moves to top of viewport (exit intent)
      if (e.clientY <= 0 && !hasShown) {
        setShowPopup(true);
        setHasShown(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  const scrollToForm = () => {
    setShowPopup(false);
    const element = document.querySelector("#form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AlertDialog open={showPopup} onOpenChange={setShowPopup}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl text-center">
            Sei sicuro di lasciare il sito?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-base">
            Non perdere l'opportunità di avere il tuo sito web professionale in sole 24 ore!
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel className="sm:flex-1">
            Esci dal sito
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={scrollToForm}
            className="sm:flex-1 bg-primary hover:bg-primary/90"
          >
            Richiedi informazioni
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ExitIntentPopup;
