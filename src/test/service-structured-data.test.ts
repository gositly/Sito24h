import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const service = schemas.find((schema) => schema["@type"] === "Service");

describe("website service offer", () => {
  it("offers the website service at EUR 399", () => {
    expect(service?.offers).toMatchObject({
      "@type": "Offer",
      price: "399",
      priceCurrency: "EUR",
      url: "https://sito24h.com/",
    });
  });

  it("keeps VAT excluded as in the website plan", () => {
    expect(service?.offers.priceSpecification).toMatchObject({
      price: "399",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    });
  });

  it("targets businesses and professionals", () => {
    expect(service?.audience).toEqual({
      "@type": "BusinessAudience",
      audienceType: "Aziende, imprese e professionisti",
    });
  });
});