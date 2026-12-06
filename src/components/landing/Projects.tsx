import { ExternalLink } from "lucide-react";

import sfam from "@/assets/progetto-sfam.webp";
import sfamSmall from "@/assets/progetto-sfam-480.webp";
import valeriaAnfuso from "@/assets/progetto-valeria-anfuso.webp";
import valeriaAnfusoSmall from "@/assets/progetto-valeria-anfuso-480.webp";
import comeACasa from "@/assets/progetto-come-a-casa.webp";
import comeACasaSmall from "@/assets/progetto-come-a-casa-480.webp";
import studioRondinelli from "@/assets/progetto-studio-rondinelli.webp";
import studioRondinelliSmall from "@/assets/progetto-studio-rondinelli-480.webp";
import agrSocCoop from "@/assets/progetto-agr-soc-coop.webp";
import agrSocCoopSmall from "@/assets/progetto-agr-soc-coop-480.webp";
import buildingTechnologies from "@/assets/progetto-building-technologies.webp";
import buildingTechnologiesSmall from "@/assets/progetto-building-technologies-480.webp";
import loredanaPaglioni from "@/assets/progetto-loredana-pagliani.webp";
import loredanaPaglioniSmall from "@/assets/progetto-loredana-pagliani-480.webp";
import homeRestaurant from "@/assets/progetto-home-restaurant.webp";
import homeRestaurantSmall from "@/assets/progetto-home-restaurant-480.webp";

// Tutti i progetti nello stesso mockup (portatile), con nome e settore
type Project = { src: string; srcSmall: string; name: string; sector: string; url?: string };

const projects: Project[] = [
  { src: sfam, srcSmall: sfamSmall, name: "SFAM", sector: "Sanità" },
  { src: studioRondinelli, srcSmall: studioRondinelliSmall, name: "Studio Legale Rondinelli", sector: "Studio legale", url: "https://studiolegalerondinelli.com/" },
  { src: comeACasa, srcSmall: comeACasaSmall, name: "Come a Casa", sector: "Ristorazione" },
  { src: buildingTechnologies, srcSmall: buildingTechnologiesSmall, name: "Building & Technologies", sector: "Edilizia" },
  { src: valeriaAnfuso, srcSmall: valeriaAnfusoSmall, name: "Valeria Anfuso", sector: "Arte e ritratti", url: "https://valeriaanfusoart.it/" },
  { src: agrSocCoop, srcSmall: agrSocCoopSmall, name: "AGR Soc. Coop.", sector: "Serramenti" },
  { src: homeRestaurant, srcSmall: homeRestaurantSmall, name: "Home Restaurant", sector: "Ristorazione" },
  { src: loredanaPaglioni, srcSmall: loredanaPaglioniSmall, name: "Loredana Paglioni", sector: "Arte", url: "https://loredanapaglioni.com/" },
];

const altOf = (p: Project) => `Sito web di ${p.name} (${p.sector})`;

const ProjectContent = ({ project }: { project: Project }) => (
  <>
    <img
      src={project.srcSmall}
      srcSet={`${project.srcSmall} 480w, ${project.src} 1000w`}
      sizes="(min-width: 1024px) 300px, 50vw"
      alt={altOf(project)}
      width={1000}
      height={595}
      loading="lazy"
      decoding="async"
      className={`w-full h-auto ${project.url ? "transition-transform duration-500 group-hover:scale-[1.03]" : ""}`}
    />
    <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
      <span className="text-sm md:text-base font-semibold text-foreground">{project.name}</span>
      <span className="self-start sm:self-auto text-[11px] md:text-xs font-medium rounded-full bg-primary/10 text-primary px-2.5 py-1">
        {project.sector}
      </span>
    </div>
    {project.url && (
      <span className="mt-2 inline-flex items-center gap-1 text-xs md:text-sm font-medium text-accessible-link group-hover:underline">
        Visita il sito
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    )}
  </>
);

const Projects = () => (
  <section id="progetti" className="py-8 md:py-12 bg-background scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 md:mb-3">
          Progetti
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Alcuni dei nostri progetti: i siti web realizzati per i nostri clienti
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
        {projects.map((project) =>
          project.url ? (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visita il sito di ${project.name} (si apre in una nuova scheda)`}
              className="group block rounded-2xl bg-secondary p-3 md:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ProjectContent project={project} />
            </a>
          ) : (
            <div key={project.name} className="rounded-2xl bg-secondary p-3 md:p-4">
              <ProjectContent project={project} />
            </div>
          ),
        )}
      </div>
    </div>
  </section>
);

export default Projects;
