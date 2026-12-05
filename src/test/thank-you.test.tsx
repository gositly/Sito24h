import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ThankYou from "@/pages/ThankYou";

const renderThankYou = (state?: { submissionConfirmed: boolean }) => {
  return render(
    <MemoryRouter initialEntries={[{ pathname: "/grazie", state }]}>
      <Routes>
        <Route path="/" element={<div>Homepage</div>} />
        <Route path="/grazie" element={<ThankYou />} />
      </Routes>
    </MemoryRouter>,
  );
};

describe("contact confirmation page", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  it("redirects direct visitors to the homepage without showing success", () => {
    renderThankYou();

    expect(screen.getByText("Homepage")).toBeInTheDocument();
    expect(screen.queryByText("Grazie per la tua richiesta!")).not.toBeInTheDocument();
  });

  it("shows success after a confirmed contact-form submission", () => {
    renderThankYou({ submissionConfirmed: true });

    expect(screen.getByRole("heading", { name: "Grazie per la tua richiesta!" })).toBeInTheDocument();
    expect(screen.queryByText("Homepage")).not.toBeInTheDocument();
  });

  it("uses sequential heading levels around the email confirmation", () => {
    const { container } = renderThankYou({ submissionConfirmed: true });
    const headings = Array.from(container.querySelectorAll("main h1, main h2, main h3"));

    expect(headings.map((heading) => heading.tagName)).toEqual(["H1", "H2", "H3"]);
    expect(headings[1]).toHaveClass("sr-only");
  });
});
