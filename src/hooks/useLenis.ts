import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** The live Lenis instance, so scroll resets go through it instead of fighting it. */
export function getLenis() {
  return instance;
}

export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    instance = lenis;

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    document.documentElement.classList.add("lenis");

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      instance = null;
      document.documentElement.classList.remove("lenis");
    };
  }, []);
}
