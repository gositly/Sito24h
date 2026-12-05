import { useEffect, useState } from "react";

export const shouldLoadHeroVideo = (desktop: boolean, reducedMotion: boolean, saveData: boolean) =>
  desktop && !reducedMotion && !saveData;

export const useDeferredHeroVideo = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      if (!shouldLoadHeroVideo(desktop.matches, reducedMotion.matches, Boolean(connection?.saveData))) {
        setEnabled(false);
        return;
      }
      if (document.readyState !== "complete") return;
      timer = setTimeout(() => setEnabled(true), 1500);
    };
    schedule();
    window.addEventListener("load", schedule);
    desktop.addEventListener("change", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
      desktop.removeEventListener("change", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return enabled;
};