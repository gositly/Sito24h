import { describe, expect, it } from "vitest";
import { getRobotsDirective } from "@/components/RouteMetadata";

describe("route indexing rules", () => {
  it("allows indexing on the homepage", () => {
    expect(getRobotsDirective("/")).toBe("index, follow");
  });

  it.each(["/grazie", "/pagamento/grazie", "/privacy-policy", "/pagamenti"])(
    "blocks indexing on %s",
    (pathname) => {
      expect(getRobotsDirective(pathname)).toBe("noindex, nofollow");
    },
  );
});
