import { useRef, useState } from "react";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";

const GOOGLE_RATING = "4,9";

const reviews = [
  {
    name: "Go Sitly",
    rating: 5,
    text: "Persone eccezionali.. Giovani, capaci e veloci, consigliatissimi!",
  },
  {
    name: "Cedolix Team",
    rating: 4,
    text: "Ci siamo trovati benissimo! Persone serie, capaci e, soprattutto, hanno capito sin da subito la nostra idea di business",
  },
  {
    name: "Gabriele Perri",
    rating: 5,
    text: "Con una breve chiamata hanno capito subito quelle che erano le esigenze della mia azienda, in 24 avevo già il sito pronto, giusto qualche piccola modifica e il sito era perfetto.",
  },
  {
    name: "Giovanni Russo",
    rating: 5,
    text: "Persone serie e concrete oltre che di grande professionalità. Abbiamo realizzato il sito in meno di 24 e continueremo la nostra collaborazione, li consiglio vivamente",
  },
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
    name: "Simone Mancini",
    rating: 5,
    text: "Ho parlato con Francesco per la consulenza, un ragazzo d'oro e super preparato. Ha capito subito che tipo di sito serviva alla mia attività. Zero perdite di tempo e disponibilità massima pure dopo la messa online.",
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
  <div className="bg-card border border-border rounded-xl p-5 flex flex-col shadow-sm h-full">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <span className="text-xs font-semibold text-primary">
          {review.name.charAt(0)}
        </span>
      </div>
      <span className="font-medium text-foreground text-sm">
        {review.name}
      </span>
    </div>

    <div className="flex items-center justify-between mb-2">
      <StarRating rating={review.rating} />
      <GoogleLogo />
    </div>

    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4">
      &ldquo;{review.text}&rdquo;
    </p>
  </div>
);

/* Telefono: una recensione per schermata, si sfoglia con il dito, con i puntini sotto */
const MobileReviews = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = listRef.current;
    if (!el || !el.firstElementChild) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 12;
    setActive(Math.min(reviews.length - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (index: number) => {
    const el = listRef.current;
    const item = el?.children[index] as HTMLElement | undefined;
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <div className="md:hidden">
      <div
        ref={listRef}
        onScroll={onScroll}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, index) => (
          <div key={index} className="shrink-0 w-[85%] snap-center">
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 mt-4">
        {reviews.map((review, index) => (
          <button
            key={review.name}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Recensione ${index + 1} di ${reviews.length}`}
            className="p-1.5"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                index === active ? "w-5 bg-sky-300" : "w-2 bg-navy-foreground/30"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

const Reviews = () => {
  return (
    <section id="recensioni" className="py-8 md:py-12 bg-navy">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-foreground mb-2 md:mb-3">
            Dicono di noi
          </h2>
          <p className="text-navy-foreground/70 max-w-2xl mx-auto">
            Cosa dicono i nostri clienti: le recensioni verificate su Google
          </p>

          {/* Valutazione Google in evidenza */}
          <div className="mt-5 inline-flex items-center gap-3 rounded-xl bg-card px-4 py-2.5 shadow-md">
            <GoogleLogo />
            <span className="text-2xl font-bold text-foreground leading-none">{GOOGLE_RATING}</span>
            <div className="text-left">
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                <span className="sr-only">Valutazione {GOOGLE_RATING} </span>su 5 su Google
              </p>
            </div>
          </div>
        </div>

        <MobileReviews />

        <div className="hidden md:block max-w-5xl mx-auto px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
              containScroll: false,
            }}
            plugins={[
              AutoScroll({
                speed: 0.7,
                startDelay: 0,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              }),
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

        {/* Google Reviews Link */}
        <div className="text-center mt-8">
          <a
            href="https://www.google.com/maps/place/Sito24h/@41.9365311,12.6300739,17z/data=!4m16!1m9!3m8!1s0x132f7b4eb9707931:0xe7becfd9799f25d!2sSito24h!8m2!3d41.9365271!4d12.6326488!9m1!1b1!16s%2Fg%2F11z2c3pzwr!3m5!1s0x132f7b4eb9707931:0xe7becfd9799f25d!8m2!3d41.9365271!4d12.6326488!16s%2Fg%2F11z2c3pzwr?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 font-semibold hover:underline transition-colors inline-flex items-center gap-2"
          >
            Leggi tutte le recensioni su Google →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
