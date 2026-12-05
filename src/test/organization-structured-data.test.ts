import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const organization = schemas.find((schema) => schema["@type"] === "Organization");

describe("organization structured data", () => {
  it("identifies Sito24h with its primary URL", () => {
    expect(organization).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Sito24h",
      url: "https://sito24h.com/",
    });
  });

  it("points the logo at an absolute URL served by the site", () => {
    expect(organization?.logo).toBe("https://sito24h.com/logo.png");
  });

  it("exposes the company contact email", () => {
    expect(organization?.email).toBe("info@sito24h.com");
    expect(organization?.contactPoint).toMatchObject({
      "@type": "ContactPoint",
      email: "info@sito24h.com",
      contactType: "customer service",
    });
  });

  it("lists the official social profiles", () => {
    expect(organization?.sameAs).toEqual(
      expect.arrayContaining([
        "https://www.instagram.com/sito.24h/",
        "https://www.facebook.com/people/Sito-24h/61587591976121/",
      ]),
    );
  });

  it("includes the official Google Business Profile supplied by the user", () => {
    expect(organization?.sameAs).toContain("https://share.google/T0rtTTXpe89OEPDXf");
  });
});
