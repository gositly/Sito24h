import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import project1 from "@/assets/project-1.webp.asset.json";
import project2 from "@/assets/project-2.webp.asset.json";
import project3 from "@/assets/project-3.webp.asset.json";
import project4 from "@/assets/project-4.webp.asset.json";
import project5 from "@/assets/project-5.webp.asset.json";

const projects = [
  { src: project1.url, alt: "Progetto cliente 1" },
  { src: project2.url, alt: "Progetto cliente 2" },
  { src: project3.url, alt: "Progetto cliente 3" },
  { src: project4.url, alt: "Progetto cliente 4" },
  { src: project5.url, alt: "Progetto cliente 5" },
];

const Projects = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="progetti" className="py-3 md:py-6 bg-white scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mt-10 mb-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Alcuni dei nostri progetti
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guarda alcuni dei siti web realizzati per i nostri clienti
            </p>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
                dragFree: true,
                containScroll: false,
              }}
              plugins={[
                AutoScroll({
                  speed: 0.6,
                  startDelay: 0,
                  stopOnInteraction: false,
                  stopOnMouseEnter: true,
                }),
              ]}
            >
              <CarouselContent>
                {projects.map((project, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-full"
                  >
                    <div
                      className="cursor-pointer overflow-hidden px-12 md:px-32 lg:px-56 xl:px-72"
                      onClick={() => setLightbox(index)}
                    >
                      <img
                        src={project.src}
                        alt={project.alt}
                        loading="lazy"
                        decoding="async"
                        width={1080}
                        height={1350}
                        className="w-full h-auto object-contain rounded-lg transition-transform hover:scale-[1.02]"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-white/80"
            onClick={() => setLightbox(null)}
            aria-label="Chiudi"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + projects.length) % projects.length);
            }}
            aria-label="Precedente"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <img
            width={1080}
            height={1350}
            src={projects[lightbox].src}
            alt={projects[lightbox].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % projects.length);
            }}
            aria-label="Successivo"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      )}
    </>
  );
};

export default Projects;
