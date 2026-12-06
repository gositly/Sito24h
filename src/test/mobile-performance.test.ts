import { statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const kb = (name: string) => statSync(resolve(process.cwd(), `src/assets/${name}`)).size / 1024;

describe("mobile performance assets", () => {
  it.each([
    "progetto-sfam-480.webp",
    "progetto-studio-rondinelli-480.webp",
    "progetto-come-a-casa-480.webp",
    "progetto-building-technologies-480.webp",
    "progetto-valeria-anfuso-480.webp",
    "progetto-agr-soc-coop-480.webp",
    "progetto-home-restaurant-480.webp",
    "progetto-loredana-pagliani-480.webp",
  ])("keeps %s light for phones", (name) => {
    expect(kb(name)).toBeLessThan(30);
  });

  it("keeps the hero logo and the header logo light", () => {
    expect(kb("logo-cerchio-280.webp")).toBeLessThan(30);
    expect(kb("logo-header-scritta-330.webp")).toBeLessThan(20);
  });
});
