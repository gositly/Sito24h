import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Header from "@/components/landing/Header";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import ContactForm from "@/components/landing/ContactForm";
import FAQ from "@/components/landing/FAQ";

const renderLandingStructure = () =>
  render(
    <MemoryRouter>
      <Header />
      <main>
        <HowItWorks />
        <Features />
        <ContactForm />
        <FAQ />
      </main>
    </MemoryRouter>,
  );

describe("sitelink navigation structure", () => {
  it("exposes four crawlable internal links", () => {
    const { container } = renderLandingStructure();
    const links = Array.from(container.querySelectorAll("nav a[href^='#']"));

    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#come-funziona",
      "#cosa-include",
      "#faq",
      "#contatti",
    ]);
  });

  it("matches every link to a section whose first heading is an H2 with the same accessible name", () => {
    const { container } = renderLandingStructure();
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>("nav a[href^='#']"));

    for (const link of links) {
      const target = container.querySelector(link.getAttribute("href")!);
      const firstHeading = target?.querySelector("h1, h2, h3, h4, h5, h6");

      expect(target).not.toBeNull();
      expect(firstHeading?.tagName).toBe("H2");
      expect(firstHeading?.textContent?.trim()).toBe(link.textContent?.trim());
    }
  });
});
