"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  getLenisInstance,
  scrollToTopImmediate,
  setLenisInstance,
} from "@/lib/smoothScroll";

export default function SmoothScroll() {
  const router = useRouter();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let updateTicker: ((time: number) => void) | null = null;

    const destroyLenis = () => {
      if (updateTicker) {
        gsap.ticker.remove(updateTicker);
        updateTicker = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      setLenisInstance(null);
    };

    const initLenis = () => {
      if (mq.matches || lenis) return;

      const instance = new Lenis({
        autoRaf: false,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      instance.on("scroll", ScrollTrigger.update);

      const tickerFn = (t: number) => {
        instance.raf(t * 1000);
      };

      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      lenis = instance;
      updateTicker = tickerFn;
      setLenisInstance(instance);
    };

    initLenis();

    const handleMotionChange = () => {
      if (mq.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    mq.addEventListener("change", handleMotionChange);

    // Route anchor links through Lenis when active
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      let hash = "";
      if (href.startsWith("#")) {
        hash = href;
      } else if (href.startsWith("/#") && window.location.pathname === "/") {
        hash = href.slice(1);
      } else {
        return;
      }

      const active = getLenisInstance();
      if (!active) return;

      if (hash === "#") {
        event.preventDefault();
        active.scrollTo(0);
        return;
      }

      const id = hash.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      event.preventDefault();
      active.scrollTo(targetEl, { offset: -80 });
      window.history.pushState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);

    const handleRouteChange = (url: string) => {
      const hashIndex = url.indexOf("#");
      if (hashIndex !== -1) {
        const id = url.slice(hashIndex + 1);
        requestAnimationFrame(() => {
          const el = id ? document.getElementById(id) : null;
          const active = getLenisInstance();
          if (el && active) {
            active.scrollTo(el, { offset: -80 });
          } else if (el) {
            el.scrollIntoView({ behavior: "auto" });
          }
          ScrollTrigger.refresh();
        });
        return;
      }

      scrollToTopImmediate();
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
      document.removeEventListener("click", handleAnchorClick);
      mq.removeEventListener("change", handleMotionChange);
      destroyLenis();
    };
  }, [router.events]);

  return null;
}
