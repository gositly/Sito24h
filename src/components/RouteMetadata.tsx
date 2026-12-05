import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

export function getRobotsDirective(pathname: string): string {
  return pathname === "/" ? "index, follow" : "noindex, nofollow";
}

export default function RouteMetadata() {
  const { pathname } = useLocation();
  const pageUrl = `https://sito24h.com${pathname}`;

  return (
    <Helmet>
      <meta name="robots" content={getRobotsDirective(pathname)} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:url" content={pageUrl} />
    </Helmet>
  );
}