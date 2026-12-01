import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function scrollToTopImmediate(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else if (typeof window !== "undefined") {
    window.scrollTo(0, 0);
  }
}

export function scrollToElement(targetId: string, offset = -90): void {
  if (typeof document === "undefined") return;
  const el = document.getElementById(targetId);
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset });
  } else {
    el.scrollIntoView({ behavior: "auto" });
  }
}
