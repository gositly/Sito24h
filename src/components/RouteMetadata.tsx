import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

type PageMetadata = {
  title: string;
  description: string;
};

const pageMetadata: Record<string, PageMetadata> = {
  "/": {
    title: "Sito Web in 24 Ore a 399€ | Siti Internet per Aziende e B2B",
    description:
      "Realizzazione siti internet professionali in 24 ore a soli 399€. Soluzione chiavi in mano veloce, moderna e ottimizzata per aziende, imprese e professionisti.",
  },
  "/grazie": {
    title: "Richiesta Inviata | Sito24h",
    description:
      "La tua richiesta è stata inviata a Sito24h. Un consulente ti contatterà entro 24 ore per parlare del tuo nuovo sito web.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Sito24h",
    description:
      "Consulta come Sito24h raccoglie, utilizza e protegge i dati personali inviati tramite il modulo di contatto.",
  },
  "/pagamenti": {
    title: "Piani e Pagamenti Sicuri | Sito24h",
    description:
      "Scegli il piano Sito24h più adatto alla tua attività e completa l'acquisto tramite pagamento sicuro.",
  },
  "/pagamento/grazie": {
    title: "Pagamento Confermato | Sito24h",
    description:
      "Il pagamento è stato confermato. Il team Sito24h attiverà il tuo progetto e ti invierà i dettagli per la messa online.",
  },
};

const notFoundMetadata: PageMetadata = {
  title: "Pagina Non Trovata | Sito24h",
  description:
    "La pagina che cerchi non è disponibile. Torna alla home di Sito24h per scoprire i servizi di realizzazione siti web.",
};

export function getRobotsDirective(pathname: string): string {
  return pathname === "/" ? "index, follow" : "noindex, nofollow";
}

export function getPageMetadata(pathname: string): PageMetadata {
  return pageMetadata[pathname] ?? notFoundMetadata;
}

export default function RouteMetadata() {
  const { pathname } = useLocation();
  const pageUrl = `https://sito24h.com${pathname}`;
  const { title, description } = getPageMetadata(pathname);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={getRobotsDirective(pathname)} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}