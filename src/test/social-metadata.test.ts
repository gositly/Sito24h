import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const image = readFileSync(resolve(process.cwd(), "public/og-image.png"));

const metaContent = (property: string) =>
  html.match(new RegExp(`<meta property="${property}" content="([^"]+)"`))?.[1];

describe("homepage social sharing", () => {
  it("has complete Open Graph text and image metadata", () => {
    expect(metaContent("og:title")).toBe("Sito Web in 24 Ore a 399€ | Siti Internet per Aziende e B2B");
    expect(metaContent("og:description")).toContain("Realizzazione siti internet professionali in 24 ore");
    expect(metaContent("og:image")).toBe("https://sito24h.com/og-image.png");
    expect(metaContent("og:image:width")).toBe("1200");
    expect(metaContent("og:image:height")).toBe("630");
  });

  it("uses a share-sized PNG", () => {
    expect(image.toString("ascii", 1, 4)).toBe("PNG");
    expect(image.readUInt32BE(16)).toBe(1200);
    expect(image.readUInt32BE(20)).toBe(630);
  });

  it("keeps the share image below 500 KB", () => {
    expect(statSync(resolve(process.cwd(), "public/og-image.png")).size).toBeLessThan(500 * 1024);
  });
});
