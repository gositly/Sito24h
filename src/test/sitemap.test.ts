import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { getRobotsDirective } from "../components/RouteMetadata";

const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");

describe("public indexing files", () => {
  it("allows all bots and declares the sitemap on sito24h.com", () => {
    expect(robots).toMatch(/User-agent: \*\s+Allow: \//);
    expect(robots).not.toMatch(/^Disallow:\s*\S/m);
    expect(robots).toContain("Sitemap: https://sito24h.com/sitemap.xml");
  });

  it("lists only the homepage on sito24h.com", () => {
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations).toEqual([
      "https://sito24h.com/",
    ]);
  });

  it("preserves the homepage date of unknown origin", () => {
    const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
    expect(entries[0]).toContain("<lastmod>2026-02-11</lastmod>");
  });

  it("allows indexing and following links on the homepage", () => {
    expect(getRobotsDirective("/")).toBe("index, follow");
  });

  it.each(["/privacy-policy", "/pagamenti", "/grazie", "/pagamento/grazie", "/not-found"])(
    "prevents indexing and following links on %s",
    (path) => {
      expect(getRobotsDirective(path)).toBe("noindex, nofollow");
    },
  );
});