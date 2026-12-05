import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { shouldLoadHeroVideo } from "@/hooks/useDeferredHeroVideo";

const asset = (name: string) => JSON.parse(readFileSync(resolve(process.cwd(), `src/assets/${name}.webp.asset.json`), "utf8"));

describe("mobile resource limits", () => {
  it.each(["project-1", "project-2", "project-3", "project-4", "project-5", "hero-image"])("keeps %s below 150 KB in WebP", (name) => {
    expect(asset(name).size).toBeLessThan(150000);
    expect(asset(name).content_type).toBe("image/webp");
  });

  it("keeps the header logo below 30 KB", () => {
    expect(asset("logo-header").size).toBeLessThan(30000);
  });

  it("never loads hero video on mobile", () => {
    expect(shouldLoadHeroVideo(false, false, false)).toBe(false);
  });

  it("permits deferred video on desktop", () => {
    expect(shouldLoadHeroVideo(true, false, false)).toBe(true);
  });

  it("does not load video for reduced motion", () => {
    expect(shouldLoadHeroVideo(true, true, false)).toBe(false);
  });

  it("does not load video with data saving enabled", () => {
    expect(shouldLoadHeroVideo(true, false, true)).toBe(false);
  });
});