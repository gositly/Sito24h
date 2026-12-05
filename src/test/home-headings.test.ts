import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const homepageComponents = [
  "Hero",
  "AboutUs",
  "SocialProof",
  "HowItWorks",
  "Features",
  "Guarantee",
  "Comparison",
  "Projects",
  "Reviews",
  "DigitalServices",
  "Pricing",
  "ContactForm",
  "FAQ",
  "Footer",
];

const headingLevels = homepageComponents.flatMap((component) => {
  const source = readFileSync(
    resolve(process.cwd(), `src/components/landing/${component}.tsx`),
    "utf8",
  );
  return [...source.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
});

describe("homepage heading hierarchy", () => {
  it("starts with one H1", () => {
    expect(headingLevels[0]).toBe(1);
    expect(headingLevels.filter((level) => level === 1)).toHaveLength(1);
  });

  it("never skips a heading level", () => {
    const skippedLevels = headingLevels.filter(
      (level, index) => index > 0 && level > headingLevels[index - 1] + 1,
    );

    expect(skippedLevels).toEqual([]);
  });
});
