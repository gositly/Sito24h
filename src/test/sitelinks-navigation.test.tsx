import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Header from "@/components/landing/Header";
import HowItWorks from "@/components/landing/HowItWorks";
import Projects from "@/components/landing/Projects";
import Pricing from "@/components/landing/Pricing";

const renderLandingStructure = () =>
  render(
    <MemoryRouter>
      <Header />
      <main>
        <HowItWorks />
        <Projects />
        <Pricing />
      </main>
    </MemoryRouter>,
  );

describe("sitelink navigation structure", () => {
  it("exposes four crawlable internal links", () => {
    const { container } = renderLandingStructure();
    const links = Array.from(container.querySelectorAll("nav a[href^='#']"));

    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#come-funziona",
      "#progetti",
      "#recensioni",
      "#pricing",
    ]);
  });

  it("matches every link to a section whose first heading is an H2 with the same accessible name", () => {
    const { container } = renderLandingStructure();
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>("nav a[href^='#']"));

    for (const link of links) {
      const href = link.getAttribute("href")!;
      if (href === "#recensioni") {
        // il carosello delle recensioni non si avvia in jsdom: si controlla il sorgente
        const source = readFileSync(resolve(process.cwd(), "src/components/landing/Reviews.tsx"), "utf8");
        expect(source).toContain('id="recensioni"');
        expect(source).toMatch(/<h2[^>]*>\s*Dicono di noi\s*<\/h2>/);
        expect(link.textContent?.trim()).toBe("Dicono di noi");
        continue;
      }
      const target = container.querySelector(href);
      const firstHeading = target?.querySelector("h1, h2, h3, h4, h5, h6");

      expect(target).not.toBeNull();
      expect(firstHeading?.tagName).toBe("H2");
      expect(firstHeading?.textContent?.trim()).toBe(link.textContent?.trim());
    }
  });
});
