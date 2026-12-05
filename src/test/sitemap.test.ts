// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");

describe("public indexing files", () => {
  it("allows all bots and declares the sitemap on sito24h.com", () => {
    expect(robots).toMatch(/User-agent: \*\s+Allow: \//);
    expect(robots).not.toMatch(/^Disallow:\s*\S/m);
    expect(robots).toContain("Sitemap: https://sito24h.com/sitemap.xml");
  });

  it("lists public content pages without internal confirmation or missing pages", () => {
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations).toEqual([
      "https://sito24h.com/",
      "https://sito24h.com/privacy-policy",
      "https://sito24h.com/pagamenti",
    ]);
  });

  it("preserves existing dates of unknown origin and omits a date for the added page", () => {
    const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
    expect(entries[0]).toContain("<lastmod>2026-02-11</lastmod>");
    expect(entries[1]).toContain("<lastmod>2026-02-11</lastmod>");
    expect(entries[2]).not.toContain("<lastmod>");
  });
});