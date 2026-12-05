import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import project1 from "@/assets/project-1.webp.asset.json";
import project2 from "@/assets/project-2.webp.asset.json";
import project3 from "@/assets/project-3.webp.asset.json";
import project4 from "@/assets/project-4.webp.asset.json";
import project5 from "@/assets/project-5.webp.asset.json";
import anteprimaSfam from "@/assets/anteprima-sfam.webp";
import anteprimaValeria from "@/assets/anteprima-valeria-anfuso.webp";
import anteprimaComeACasa from "@/assets/anteprima-come-a-casa.webp";

// Siti in evidenza, mostrati in una cornice da browser
const featured = [
  { src: anteprimaSfam, alt: "Sito di SFAM, ambulatorio polispecialistico", name: "SFAM", sector: "Sanità" },
  { src: anteprimaValeria, alt: "Sito di Valeria Anfuso, ritratti realistici", name: "Valeria Anfuso", sector: "Arte e ritratti" },
  { src: anteprimaComeACasa, alt: "Sito di Come a Casa, bakery e bistrot", name: "Come a Casa", sector: "Ristorazione" },
];

const others = [
  { src: project1.url, alt: "Progetto cliente 1" },
  { src: project2.url, alt: "Progetto cliente 2" },
  { src: project3.url, alt: "Progetto cliente 3" },
  { src: project4.url, alt: "Progetto cliente 4" },
  { src: project5.url, alt: "Progetto cliente 5" },
];

// tutte le immagini, nell'ordine in cui si sfogliano ingrandite
const projects = [...featured.map(({ src, alt }) => ({ src, alt })), ...others];

const Projects = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="progetti" className="py-3 md:py-6 bg-white scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mt-8 mb-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Progetti
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Alcuni dei nostri progetti: i siti web realizzati per i nostri clienti
            </p>
          </div>

          {/* Siti in evidenza */}
          <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto mt-6">
            {featured.map((site, index) => (
              <button
                key={site.name}
                type="button"
                onClick={() => setLightbox(index)}
                aria-label={`Ingrandisci ${site.alt}`}
                className="group text-left rounded-xl border border-border bg-card shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* Barra del browser */}
                <div className="flex items-center gap-1.5 px-3 py-2 bg-muted border-b border-border" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <span className="ml-2 flex-1 truncate rounded bg-background px-2 py-0.5 text-[11px] text-muted-foreground">
                    {site.name}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={site.src}
                    alt={site.alt}
                    width={1400}
                    height={735}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-semibold text-foreground">{site.name}</span>
                  <span className="text-xs font-medium rounded-full bg-primary/10 text-primary px-2.5 py-1">{site.sector}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Altri lavori */}
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 max-w-5xl mx-auto mt-8 mb-8">
            {others.map((project, index) => (
              <button
                key={project.src}
                type="button"
                className="group overflow-hidden rounded-lg border border-border shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setLightbox(featured.length + index)}
                aria-label={`Ingrandisci ${project.alt}`}
              >
                <img
                  src={project.src}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                  width={1080}
                  height={1350}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            ))}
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
