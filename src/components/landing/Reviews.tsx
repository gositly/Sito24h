import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?sca_esv=945a4ea532ea43f8&nfpr=1&sxsrf=ANbL-n61eUw6Fb-SEYAdmiRrMMIqx4k8fA:1773934805918&q=sito24h&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOe9227wNbTP1OgYyJZMfyMlJQuXU7RAknVQoq6n-JU_MhiBC4vkmVCo2dY3NkOBeUR9FxL0%3D&uds=ALYpb_kK6YhFHQxo2hGQSXFiioX3z0MBd7WDo4pC0QjKSJQnoZvBlbiA4CFq7F34ccEWSiAO4u5oCIB58ODjIECAF60WJzhZHH7b7hyrO4Z2WbeKz33fwwc&sa=X&ved=2ahUKEwj5ltiPpqyTAxW3hv0HHZKSLiIQ3PALegQIGhAE&biw=1280&bih=551&dpr=1.5";

const reviews = [
  {
    name: "Lara Loi",
    rating: 5,
    text: "Professionali e disponibili, hanno realizzato il nostro sito in modo preciso e moderno, rispettando tempi e richieste. Li consigliamo!",
  },
  {
    name: "Filippo Spina",
    rating: 5,
    text: "Molto professionali, molto attenti ai dettagli e soprattutto sempre disponibili. Lo consiglio vivamente a tutti.",
  },
  {
    name: "Monica Passalacqua",
    rating: 5,
    text: "Ho fatto una call veloce per spiegare cosa mi servisse e il giorno dopo eravamo già in videochiamata a vedere la bozza. Mi è piaciuto subito, abbiamo cliccato e siamo andati online. Prezzo onestissimo e zero sbatti.",
  },
  {
    name: "Marco Bianchi",
    rating: 5,
    text: "Servizio eccellente! Hanno capito subito le nostre esigenze e ci hanno consegnato un sito professionale in tempi record. Comunicazione impeccabile dall'inizio alla fine.",
  },
  {
    name: "Giulia Ferretti",
    rating: 5,
    text: "Esperienza fantastica. Il sito è esattamente come lo volevamo, veloce e moderno. Ci hanno seguito passo passo con grande pazienza e competenza. Super consigliati!",
  },
  {
    name: "Alessandro Conti",
    rating: 5,
    text: "Rapidi, precisi e con un ottimo rapporto qualità-prezzo. Il nostro nuovo sito ha già portato nuovi clienti. Non potevamo chiedere di meglio, torneremo sicuramente per altri progetti.",
  },
];

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-label="Google">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
      />
    ))}
  </div>
);

const ITEMS_PER_PAGE = 3;

const Reviews = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE);
  const visibleReviews = reviews.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  return (
    <section id="recensioni" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cosa dicono i nostri clienti
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Le recensioni verificate dei nostri clienti su Google
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Navigation arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute -left-4 md:-left-14 top-1/2 -translate-y-1/2 z-10 rounded-full h-10 w-10 border-border bg-card shadow-sm"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0}
            aria-label="Recensioni precedenti"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute -right-4 md:-right-14 top-1/2 -translate-y-1/2 z-10 rounded-full h-10 w-10 border-border bg-card shadow-sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages - 1}
            aria-label="Recensioni successive"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((review, index) => (
              <div
                key={page * ITEMS_PER_PAGE + index}
                className="bg-card border border-border rounded-xl p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <StarRating rating={review.rating} />
                  <GoogleLogo />
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium text-foreground text-sm">
                    {review.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === page ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                aria-label={`Vai alla pagina ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Google reviews link */}
        <div className="text-center mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Visualizza tutte le recensioni su Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
