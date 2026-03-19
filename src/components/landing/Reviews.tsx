import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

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
    name: "Paolo La Fratta",
    rating: 5,
    text: "Vedere il sito prima di pagarlo ti dà una tranquillità incredibile. Personale preparato e sempre sul pezzo. Cinque stelle meritate.",
  },
  {
    name: "Leonardo Di Napoli",
    rating: 5,
    text: "Nessun costo nascosto e nessuna perdita di tempo. Il prezzo è fisso e il risultato lo vedi prima di pagare. Il ragazzo che ha gestito il mio progetto è stato super disponibile anche per qualche piccola modifica post-vendita. Molto soddisfatto.",
  },
  {
    name: "Amministrazione Plustik Service",
    rating: 5,
    text: "Sinceramente all'inizio ero un po' scettico: oggi online ti promettono tutti mari e monti. Ma la formula 'paghi solo se ti piace' mi ha tolto ogni dubbio, tanto non dovevo anticipare un euro. Abbiamo fatto una prima chiamata veloce per capire cosa mi servisse e, assurdo ma vero, il giorno dopo eravamo già in call a vedere la bozza pronta. Mi è piaciuto subito, abbiamo sistemato due cavolate in diretta e con un click era online. Zero stress e zero rischi.",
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

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
  <div className="bg-card border border-border rounded-xl p-6 flex flex-col shadow-sm h-full">
    <div className="flex items-center justify-between mb-3">
      <StarRating rating={review.rating} />
      <GoogleLogo />
    </div>

    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
      &ldquo;{review.text}&rdquo;
    </p>

    <div className="flex items-center gap-3 pt-3 border-t border-border">
      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <span className="text-sm font-semibold text-primary">
          {review.name.charAt(0)}
        </span>
      </div>
      <span className="font-medium text-foreground text-sm">
        {review.name}
      </span>
    </div>
  </div>
);

const Reviews = () => {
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

        <div className="max-w-5xl mx-auto px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({ delay: 5000, stopOnInteraction: true }),
            ]}
          >
            <CarouselContent>
              {reviews.map((review, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full md:basis-1/3"
                >
                  <ReviewCard review={review} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
