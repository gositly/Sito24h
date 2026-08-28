import { useEffect, useRef, useState, type ReactNode } from "react";

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** direction of the entrance */
  from?: "up" | "left" | "right" | "scale";
  delay?: number;
  as?: "div" | "li" | "section" | "span";
};

export const Reveal = ({
  children,
  className = "",
  from = "up",
  delay = 0,
  as: Tag = "div",
}: RevealProps) => {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <Tag
      ref={ref as never}
      className={`reveal reveal-${from} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;

/**
 * Global scroll-triggered reveal.
 * Holds mount animations (animate-fade-in*, animate-scale-in) until the element
 * scrolls into view, so content appears progressively while the user scrolls.
 */
export function useScrollAnimations() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const selector =
      ".animate-fade-in-up, .animate-fade-in-up-dynamic, .animate-fade-in, .animate-scale-in";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.remove("scroll-pending");
          el.classList.add("scroll-in");
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const register = () => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (el.dataset.scrollAnim) return;
        el.dataset.scrollAnim = "1";
        const rect = el.getBoundingClientRect();
        const alreadyVisible = rect.top < window.innerHeight * 0.9;
        if (alreadyVisible) {
          el.classList.add("scroll-in");
          return;
        }
        el.style.transition =
          "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)";
        el.classList.add("scroll-pending");
        observer.observe(el);
      });
    };

    register();
    const mo = new MutationObserver(() => register());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);
}
