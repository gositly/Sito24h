import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";

const GOOGLE_REVIEWS_URL =
  "https://www.google.it/search?sca_esv=945a4ea532ea43f8&sxsrf=ANbL-n5VQNeIQ5DqO9SsYDWz1ov1c9jW8w:1773873291864&q=Sito24h+Recensioni&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2NDAxNrOwMDY0MrUwMDc2NLEw3cDI-IpRKDizJN_IJEMhKDU5Na84Mz8vcxErFkEA-3-IdUQAAAA&rldimm=1043688312580731485&tbm=lcl&hl=it-IT&sa=X&ved=2ahUKEwiFqsD7wKqTAxWa1wIHHbHQN-oQ9fQKegQIQBAG&biw=1280&bih=551&dpr=1.5#lkt=LocalPoiReviews";

const reviews = [
  {
    name: "Filippo Mensi",
    rating: 5,
    text: "Servizio super professionale ed esaustivo. Si sono premurati sin dall'inizio di guidarmi passo passo nel comprendere quale fosse l'impostazione e l'organizzazione migliore per il mio sito. Ho apprezzato molto la pazienza, la disponibilità e l'attenzione ai dettagli.",
  },
  {
    name: "Alberto Piovan",
    rating: 5,
    text: "Servizio, professionalità e disponibilità ai massimi livelli. Personalmente mi sono sempre trovato benissimo. Stra Consigliato!",
  },
  {
    name: "Giacomo Cossu",
    rating: 5,
    text: "Realizzazione impeccabile! Puntuale e professionale. Ottima comunicazione e risultati. Consiglio vivamente Kevin ed i suoi servizi.",
  },
  {
    name: "Denis Imperiale",
    rating: 5,
    text: "Ho avuto il piacere di lavorare con Kevin alla realizzazione del sito web per la mia attività. Puntuale e professionale nelle consegne e sempre disponibile, nel campo dell'informatica credo sia uno dei migliori!",
  },
  {
    name: "Paola Panozzo",
    rating: 5,
    text: "Kevin ha dimostrato una grande professionalità nel creare il nostro nuovo sito. Un sito dinamico e intuitivo con una grafica stupenda. Grazie ancora di cuore per la tua grande disponibilità.",
  },
  {
    name: "Mattia Donini",
    rating: 5,
    text: "La realizzazione del sito è stata perfetta. Hanno curato l'aspetto estetico mantenendolo in linea con il target della clientela, rispettando anche le mie richieste. Ottimo lavoro!",
  },
  {
    name: "Annamaria Piccinali",
    rating: 5,
    text: "Professionista di alto livello, ci ha aiutati con la nostra azienda di telecomunicazioni. Grafiche sempre impeccabili e serietà nel lavoro. Siamo tutti entusiasti!",
  },
  {
    name: "Enrico Lanati",
    rating: 5,
    text: "Kevin è un ottimo professionista. Ha svolto alcuni lavori di grafica per la mia società e siamo sempre rimasti soddisfatti. È sempre stato puntuale nelle consegne. Qualità rara!",
  },
  {
    name: "Martino Battistoni",
    rating: 5,
    text: "Affidabilità e competenza, una combinazione perfetta. Abbiamo ristrutturato l'immagine online della nostra azienda grazie a Kevin e siamo entusiasti del risultato.",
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

const Reviews = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  // Set up the callback when emblaApi is ready
  useEmblaCallback(emblaApi, onSelect);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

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

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background shadow-md border-border"
            aria-label="Recensione precedente"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background shadow-md border-border"
            aria-label="Recensione successiva"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-4">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3 pl-4"
                >
                  <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
                    {/* Header: Stars + Google logo */}
                    <div className="flex items-center justify-between mb-3">
                      <StarRating rating={review.rating} />
                      <GoogleLogo />
                    </div>

                    {/* Review text */}
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                      "{review.text}"
                    </p>

                    {/* Reviewer name */}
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
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Google reviews link */}
        <div className="text-center mt-10">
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

// Helper hook to register embla callbacks
function useEmblaCallback(
  emblaApi: ReturnType<typeof useEmblaCarousel>[1],
  onSelect: () => void
) {
  import("react").then(({ useEffect }) => {});
  // Use useEffect inline
  const { useEffect } = require("react");
  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);
}

export default Reviews;
