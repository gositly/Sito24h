import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import sfam from "@/assets/progetto-sfam.webp";
import valeriaAnfuso from "@/assets/progetto-valeria-anfuso.webp";
import comeACasa from "@/assets/progetto-come-a-casa.webp";
import studioRondinelli from "@/assets/progetto-studio-rondinelli.webp";
import agrSocCoop from "@/assets/progetto-agr-soc-coop.webp";
import buildingTechnologies from "@/assets/progetto-building-technologies.webp";
import loredanaPagliani from "@/assets/progetto-loredana-pagliani.webp";
import homeRestaurant from "@/assets/progetto-home-restaurant.webp";

// Tutti i progetti nello stesso mockup (portatile), con nome e settore
const projects = [
  { src: sfam, name: "SFAM", sector: "Sanità" },
  { src: studioRondinelli, name: "Studio Legale Rondinelli", sector: "Studio legale" },
  { src: comeACasa, name: "Come a Casa", sector: "Ristorazione" },
  { src: buildingTechnologies, name: "Building & Technologies", sector: "Edilizia" },
  { src: valeriaAnfuso, name: "Valeria Anfuso", sector: "Arte e ritratti" },
  { src: agrSocCoop, name: "AGR Soc. Coop.", sector: "Serramenti" },
  { src: homeRestaurant, name: "Home Restaurant", sector: "Ristorazione" },
  { src: loredanaPagliani, name: "Loredana Pagliani", sector: "Arte" },
];

const altOf = (p: (typeof projects)[number]) => `Sito web di ${p.name} (${p.sector})`;

const Projects = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="progetti" className="py-12 md:py-16 bg-white scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Progetti
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Alcuni dei nostri progetti: i siti web realizzati per i nostri clienti
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <button
                key={project.name}
                type="button"
                onClick={() => setLightbox(index)}
                aria-label={`Ingrandisci ${altOf(project)}`}
                className="group text-left rounded-2xl bg-secondary p-3 md:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={project.src}
                  alt={altOf(project)}
                  width={1000}
                  height={595}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <span className="text-sm md:text-base font-semibold text-foreground">{project.name}</span>
                  <span className="self-start sm:self-auto text-[11px] md:text-xs font-medium rounded-full bg-primary/10 text-primary px-2.5 py-1">
                    {project.sector}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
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
          <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              width={1000}
              height={595}
              src={projects[lightbox].src}
              alt={altOf(projects[lightbox])}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            <figcaption className="mt-3 text-center text-white">
              <span className="font-semibold">{projects[lightbox].name}</span>
              <span className="text-white/70"> · {projects[lightbox].sector}</span>
            </figcaption>
          </figure>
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
