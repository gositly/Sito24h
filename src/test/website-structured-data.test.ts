import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const website = schemas.find((schema) => schema["@type"] === "WebSite");

describe("website structured data", () => {
  it("identifies the Sito24h website and its primary URL", () => {
    expect(website).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Sito24h",
      url: "https://sito24h.com/",
    });
  });
});
