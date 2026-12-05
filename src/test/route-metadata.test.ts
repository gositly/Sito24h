import { describe, expect, it } from "vitest";
import { getPageMetadata, getRobotsDirective } from "@/components/RouteMetadata";

const publicRoutes = ["/", "/grazie", "/pagamento/grazie", "/privacy-policy", "/pagamenti"];

describe("route indexing rules", () => {
  it("allows indexing on the homepage", () => {
    expect(getRobotsDirective("/")).toBe("index, follow");
  });

  it.each(["/grazie", "/pagamento/grazie", "/privacy-policy", "/pagamenti"])(
    "blocks indexing on %s",
    (pathname) => {
      expect(getRobotsDirective(pathname)).toBe("noindex, nofollow");
    },
  );
});

describe("route-specific search and sharing metadata", () => {
  it("keeps the approved homepage metadata unchanged", () => {
    expect(getPageMetadata("/")).toEqual({
      title: "Sito Web in 24 Ore a 399€ | Siti Internet per Aziende e B2B",
      description:
        "Realizzazione siti internet professionali in 24 ore a soli 399€. Soluzione chiavi in mano veloce, moderna e ottimizzata per aziende, imprese e professionisti.",
    });
  });

  it("gives every distinct route unique titles and descriptions", () => {
    const entries = publicRoutes.map((pathname) => getPageMetadata(pathname));

    expect(new Set(entries.map(({ title }) => title)).size).toBe(publicRoutes.length);
    expect(new Set(entries.map(({ description }) => description)).size).toBe(publicRoutes.length);
  });

  it.each([
    ["/grazie", "Richiesta Inviata | Sito24h"],
    ["/privacy-policy", "Privacy Policy | Sito24h"],
    ["/pagamenti", "Piani e Pagamenti Sicuri | Sito24h"],
    ["/pagamento/grazie", "Pagamento Confermato | Sito24h"],
    ["/pagina-inesistente", "Pagina Non Trovata | Sito24h"],
  ])("uses a page-specific title for %s", (pathname, title) => {
    expect(getPageMetadata(pathname).title).toBe(title);
    expect(getPageMetadata(pathname).description.length).toBeGreaterThan(40);
  });
});
