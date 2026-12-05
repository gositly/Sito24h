import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Pagamenti from "@/pages/Pagamenti";
import PagamentoGrazie from "@/pages/PagamentoGrazie";

const renderPage = (page: React.ReactNode) =>
  render(<MemoryRouter>{page}</MemoryRouter>);

const headingLevels = (container: HTMLElement) => {
  const main = container.querySelector("main");

  expect(main).not.toBeNull();
  return Array.from(main!.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((heading) =>
    Number(heading.tagName.slice(1)),
  );
};

describe("secondary page heading hierarchy", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  it("introduces payment plan names with an H2 after the page H1", () => {
    const { container } = renderPage(<Pagamenti />);

    expect(headingLevels(container)).toEqual([1, 2, 3, 3, 3, 3]);
  });

  it("introduces payment confirmation details with an H2 after the page H1", () => {
    const { container } = renderPage(<PagamentoGrazie />);

    expect(headingLevels(container)).toEqual([1, 2, 3]);
  });
});
