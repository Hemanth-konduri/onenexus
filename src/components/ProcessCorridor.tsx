"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";
import Link from "next/link";
import { getLenisInstance } from "@/lib/smoothScroll";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface PhaseItem {
  n: string;
  tag: string;
  label: string;
  text: string;
  deliverable: string;
}

const PHASES: PhaseItem[] = [
  {
    n: "01",
    tag: "IDEA / DISCOVERY",
    label: "Share your ambition",
    text: "Tell us where you want to go. We listen first, so the plan starts from your goals.",
    deliverable: "Discovery brief & scope alignment",
  },
  {
    n: "02",
    tag: "UNDERSTAND / RESEARCH",
    label: "Analyze & map strategy",
    text: "We study your market, audience and competitors, then map a clear route forward.",
    deliverable: "Positioning blueprint & channel plan",
  },
  {
    n: "03",
    tag: "BUILD / CREATION",
    label: "Craft brand & website",
    text: "A brand identity and website built around your strategy and designed to convert.",
    deliverable: "Identity system & live web build",
  },
  {
    n: "04",
    tag: "LAUNCH / DEPLOYMENT",
    label: "Go live across channels",
    text: "Website, social and search go live together, ready for your first customers.",
    deliverable: "Unified launch & tracking setup",
  },
  {
    n: "05",
    tag: "GROW / EXPANSION",
    label: "Continuous monthly growth",
    text: "Monthly optimisation and support so your presence keeps improving after launch.",
    deliverable: "Ongoing iteration & growth care",
  },
];

const N = PHASES.length;

/* ---------------------------------------------------------------
   Interactive Pixel Scenes (64 x 44 canvas, one per phase)
---------------------------------------------------------------- */
type R = (a: number, b: number, w: number, h: number, c: string) => void;
const C: Record<string, string> = {
  k: "#151412",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#B9B2A2",
  y: "#F2B134",
  r: "#E5604D",
  w: "#FFFFFF",
};
const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const spr = (R: R, rows: string[], a: number, b: number, m: Record<string, string>) =>
  rows.forEach((s, j) =>
    [...s].forEach((ch, i) => ch !== "." && R(a + i, b + j, 1, 1, m[ch]))
  );

interface SceneCursor {
  active: boolean;
  nx: number;
  ny: number;
}

const SCENES: ((R: R, T: number, cursor: SceneCursor) => void)[] = [
  // 01 idea: bulb flickers on, sparks react on hover
  (R, T, cur) => {
    const t = T % 4;
    const on = cur.active || t > 0.7 || (t > 0.25 && Math.floor(t * 12) % 2 === 0);
    spr(
      R,
      [
        "..yyy..",
        ".yyyyy.",
        "yyyyyyy",
        "yyyyyyy",
        ".yyyyy.",
        "..yyy..",
        "..kkk..",
        "..kkk..",
        "...k...",
      ],
      28,
      10,
      { y: on ? C.y : C.g, k: C.k }
    );
    if (on) {
      const rayCount = cur.active ? 12 : 8;
      for (let i = 0; i < rayCount; i++) {
        const a = (i * Math.PI * 2) / rayCount + T * (cur.active ? 1.8 : 1);
        const rad = cur.active ? 12 + Math.sin(T * 4 + i) * 2 : 11;
        R(
          31 + Math.cos(a) * rad,
          14 + Math.sin(a) * rad,
          1,
          1,
          i % 2 && cur.active ? C.b : C.y
        );
      }
    }
    for (let i = 0; i < 5; i++) {
      R(
        10 + i * 11 + Math.sin(T * 2 + i) * 2,
        38 - ((T * 7 + i * 8) % 34),
        1,
        1,
        C.b
      );
    }
    if (cur.active) {
      R(cur.nx * 62, cur.ny * 42, 2, 2, C.b);
    }
  },
  // 02 understand: lens scans dot matrix or tracks cursor
  (R, T, cur) => {
    const cx = cur.active ? cur.nx * 64 : 32 + Math.sin(T * 0.85) * 18;
    const cy = cur.active ? cur.ny * 44 : 21 + Math.cos(T * 0.65) * 9;
    for (let j = 0; j < 10; j++) {
      for (let i = 0; i < 15; i++) {
        const x = i * 4 + 4;
        const y = j * 4 + 4;
        const dist = Math.hypot(x - cx, y - cy);
        R(x, y, dist < 5 ? 2 : 1, dist < 5 ? 2 : 1, dist < 7 ? C.b : C.g);
      }
    }
    for (let k = 0; k < 20; k++) {
      const a = (k * Math.PI) / 10;
      R(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 1, 1, C.k);
    }
    R(cx + 5, cy + 5, 1, 1, C.k);
    R(cx + 6, cy + 6, 1, 1, C.k);
    R(cx + 7, cy + 7, 2, 2, C.k);
  },
  // 03 build: browser wireframe builds block by block + interactive cursor
  (R, T, cur) => {
    const t = cur.active ? 3.5 + ((T * 0.5) % 2) : T % 6;
    R(10, 6, 44, 32, C.k);
    R(11, 9, 42, 28, C.w);
    R(12, 7, 1, 1, C.r);
    R(14, 7, 1, 1, C.y);
    R(16, 7, 1, 1, C.l);
    if (t > 5.5) return;
    const e = (t0: number, a: number, b: number, w: number, h: number, c: string) => {
      const q = ease((t - t0) / 0.4);
      if (q > 0) R(a, b, w * q, h, c);
    };
    e(0.2, 13, 11, 38, 3, C.b);
    e(0.7, 13, 16, 20, 10, C.l);
    e(1.0, 15, 18, 13, 1, C.n);
    e(1.1, 35, 16, 16, 10, C.y);
    for (let i = 0; i < 3; i++) e(1.6 + i * 0.25, 13 + i * 13, 28, 11, 6, C.g);
    e(2.4, 15, 23, 7, 2, C.b);
    if (cur.active) {
      const px = clamp(cur.nx * 64, 12, 50);
      const py = clamp(cur.ny * 44, 10, 34);
      R(px, py, 2, 3, C.k);
      R(px + 2, py + 1, 1, 2, C.b);
    }
  },
  // 04 launch: rocket ignition & liftoff
  (R, T, cur) => {
    const u = cur.active ? (T * 1.35) % 4 : T % 4;
    const lift = u < 1.0 ? 0 : u < 3.2 ? (u - 1.0) ** 2 * 14 : 80;
    const sh = u < 1.0 ? (Math.floor(T * 24) % 2 ? 1 : -1) : 0;
    const baseX = cur.active ? clamp(cur.nx * 44 + 10, 14, 48) : 29;
    R(0, 39, 64, 1, C.k);
    if (lift < 48) {
      const y = 30 - lift;
      spr(
        R,
        ["..n..", ".nnn.", ".nln.", ".nnn.", ".nnn.", "nnnnn", "b.n.b", "b...b"],
        baseX + sh,
        y,
        { n: C.n, l: C.l, b: C.b }
      );
      if (u >= 1.0) {
        R(baseX + 1, y + 8, 3, 2 + (Math.floor(T * 20) % 4), C.y);
        R(baseX + 2, y + 8, 1, 2, C.r);
      }
    }
    if (u < 1.0) {
      for (let i = 0; i < 5; i++) {
        R(
          baseX - 6 + i * 4 + Math.sin(T * 4 + i) * 2,
          37 - ((T * 8 + i * 3) % 5),
          2,
          2,
          C.g
        );
      }
    }
    (
      [
        [8, 7],
        [52, 10],
        [14, 24],
        [49, 27],
        [24, 9],
      ] as const
    ).forEach(([a, b], i) => {
      if (Math.floor(T * 2 + i) % 3) R(a, b, 1, 1, cur.active && i % 2 ? C.b : C.k);
    });
  },
  // 05 grow: ascending bars + peak boost
  (R, T, cur) => {
    const t = T % 5;
    R(6, 39, 52, 1, C.k);
    for (let j = 0; j < 6; j++) {
      const boost = cur.active ? 4 : 0;
      const h = ease((t - 0.25 - j * 0.4) / 0.45) * (5 + j * 4.5 + boost);
      if (h > 0) {
        R(10 + j * 8, 39 - h, 5, h, cur.active && j === 5 ? C.n : C.b);
        R(10 + j * 8, 39 - h, 5, 1, C.y);
      }
    }
    if (cur.active || (t > 2.8 && Math.floor(T * 3) % 2 === 0)) {
      R(52, 5, 1, 1, C.y);
      R(51, 6, 3, 1, C.y);
      R(50, 7, 5, 1, C.y);
      R(52, 8, 1, 5, C.y);
    }
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function ProcessCorridor() {
  const rootRef = useRef<HTMLElement>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const stepBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const stRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);
  const cursorStateRef = useRef<SceneCursor[]>(
    PHASES.map(() => ({ active: false, nx: 0.5, ny: 0.5 }))
  );

  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const scrollToPhase = (index: number) => {
    const targetIdx = clamp(index, 0, N - 1);
    if (reduced) {
      const targetCard = cardRefs.current[targetIdx];
      targetCard?.scrollIntoView({ behavior: "auto", block: "center" });
      return;
    }

    const st = stRef.current;
    if (!st) return;
    const y = st.start + (targetIdx / (N - 1)) * (st.end - st.start);
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.15 });
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleNextOrContinue = () => {
    const curr = activeIndexRef.current;
    if (curr < N - 1) {
      scrollToPhase(curr + 1);
      return;
    }
    const nextSec = document.getElementById("why-onenexus");
    const lenis = getLenisInstance();
    if (nextSec && lenis) {
      lenis.scrollTo(nextSec);
    } else {
      nextSec?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Reduced motion: render clean static pixel scenes
  useEffect(() => {
    if (!reduced) return;
    canvasRefs.current.forEach((cv, i) => {
      if (!cv) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, 64, 44);
      SCENES[i](
        (a, b, w, h, col) => {
          ctx.fillStyle = col;
          ctx.fillRect(
            Math.round(a),
            Math.round(b),
            Math.max(1, Math.round(w)),
            Math.max(1, Math.round(h))
          );
        },
        2.5,
        { active: false, nx: 0.5, ny: 0.5 }
      );
    });
  }, [reduced]);

  // Smooth GPU-composited Z-axis scroll + active pixel loop
  useIsomorphicLayoutEffect(() => {
    if (reduced || !rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const el = rootRef.current;
    let tickerCleanup = () => {};

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      if (cards.length !== N) return;

      // Initialize GPU 3D Z-positions cleanly via GSAP (zero blur, zero gradient walls)
      const updateCardsAtProgress = (progress: number) => {
        const f = progress * (N - 1);
        const rounded = clamp(Math.round(f), 0, N - 1);

        cards.forEach((card, i) => {
          const offset = i - f; // > 0 means ahead in Z-depth, 0 means active, < 0 means passed viewer
          if (offset < -0.95 || offset > 2.35) {
            card.style.visibility = "hidden";
            card.style.pointerEvents = "none";
            return;
          }

          card.style.visibility = "visible";

          if (offset >= 0) {
            // Approaching from Z-depth toward the viewer
            const scale = Math.max(0.62, 1 - offset * 0.16);
            const translateY = -offset * 28;
            const opacity = offset <= 0.15 ? 1 : clamp(1 - (offset - 0.15) * 0.42, 0.08, 1);
            card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(20 - i);
            card.style.pointerEvents = offset < 0.35 ? "auto" : "none";
          } else {
            // Zooming cleanly forward past the viewer
            const passed = -offset; // 0 .. 0.95
            const scale = 1 + passed * 0.28;
            const translateY = passed * 22;
            const opacity = clamp(1 - passed * 1.25, 0, 1);
            card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(30 + i);
            card.style.pointerEvents = passed < 0.25 ? "auto" : "none";
          }
        });

        // Direct DOM updates on HUD (zero React setState during scroll!)
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${clamp(progress, 0, 1).toFixed(4)})`;
        }

        if (rounded !== activeIndexRef.current || counterRef.current?.dataset.init !== "1") {
          activeIndexRef.current = rounded;
          if (counterRef.current) {
            counterRef.current.dataset.init = "1";
            counterRef.current.textContent = `[ ${PHASES[rounded].n} / 0${N} ]`;
          }
          stepBtnRefs.current.forEach((btn, idx) => {
            if (!btn) return;
            btn.dataset.active = idx === rounded ? "true" : "false";
            btn.dataset.passed = idx < rounded ? "true" : "false";
          });
          if (prevBtnRef.current) {
            prevBtnRef.current.disabled = rounded === 0;
          }
          if (nextBtnRef.current) {
            nextBtnRef.current.dataset.last = rounded === N - 1 ? "true" : "false";
          }
        }
      };

      updateCardsAtProgress(0);

      // Build scrubbed GSAP progress proxy for silky-smooth ScrollTrigger interpolation
      const animState = { p: 0 };
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=400%",
        pin: true,
        anticipatePin: 1,
        scrub: 0.75,
        animation: gsap.to(animState, {
          p: 1,
          ease: "none",
          onUpdate: () => updateCardsAtProgress(animState.p),
        }),
      });
      stRef.current = st;

      // Subtle 3D interactive tilt on active stage via quickTo
      if (stageTiltRef.current) {
        const quickRotY = gsap.quickTo(stageTiltRef.current, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });
        const quickRotX = gsap.quickTo(stageTiltRef.current, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });

        const handlePointerMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          quickRotY(nx * 4);
          quickRotX(-ny * 3);
        };

        const handlePointerLeave = () => {
          quickRotY(0);
          quickRotX(0);
        };

        el.addEventListener("pointermove", handlePointerMove, { passive: true });
        el.addEventListener("pointerleave", handlePointerLeave, { passive: true });

        tickerCleanup = () => {
          el.removeEventListener("pointermove", handlePointerMove);
          el.removeEventListener("pointerleave", handlePointerLeave);
        };
      }

      // Keyboard navigation when focused inside the corridor
      const handleKeyDown = (e: KeyboardEvent) => {
        if (!el.contains(document.activeElement)) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollToPhase(activeIndexRef.current + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollToPhase(activeIndexRef.current - 1);
        }
      };
      el.addEventListener("keydown", handleKeyDown);

      // Only animate the active/visible pixel canvas while section is in view
      let inView = true;
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      io.observe(el);

      const canvasContexts = canvasRefs.current.map((cv) => cv?.getContext("2d") ?? null);
      const tick = (time: number) => {
        if (!inView) return;
        const activeIdx = activeIndexRef.current;
        for (let i = Math.max(0, activeIdx - 1); i <= Math.min(N - 1, activeIdx + 1); i++) {
          const c = canvasContexts[i];
          if (!c) continue;
          c.clearRect(0, 0, 64, 44);
          SCENES[i](
            (a, b, w, h, col) => {
              c.fillStyle = col;
              c.fillRect(
                Math.round(a),
                Math.round(b),
                Math.max(1, Math.round(w)),
                Math.max(1, Math.round(h))
              );
            },
            time,
            cursorStateRef.current[i]
          );
        }
      };
      gsap.ticker.add(tick);

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      const prevCleanup = tickerCleanup;
      tickerCleanup = () => {
        prevCleanup();
        stRef.current = null;
        el.removeEventListener("keydown", handleKeyDown);
        gsap.ticker.remove(tick);
        io.disconnect();
      };
    }, rootRef);

    return () => {
      tickerCleanup();
      ctx.revert();
    };
  }, [reduced]);

  const handleCanvasMove = (index: number, e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorStateRef.current[index] = {
      active: true,
      nx: clamp((e.clientX - rect.left) / rect.width, 0, 1),
      ny: clamp((e.clientY - rect.top) / rect.height, 0, 1),
    };
  };

  const handleCanvasLeave = (index: number) => {
    cursorStateRef.current[index] = { active: false, nx: 0.5, ny: 0.5 };
  };

  return (
    <section
      id="how-we-work"
      ref={rootRef}
      aria-labelledby="pc-title"
      className={`relative z-10 w-full bg-[#EFECE6] text-[#151412] border-t border-black/[0.08] selection:bg-[#2554E8] selection:text-white ${
        reduced
          ? "py-20 px-4 sm:px-8 lg:px-12"
          : "h-screen h-[100svh] overflow-hidden flex flex-col justify-between"
      }`}
    >
      {/* Top Minimal Header */}
      <header
        className={`${
          reduced
            ? "max-w-[1200px] mx-auto mb-12"
            : "relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8 shrink-0"
        }`}
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#151412]/10">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#2554E8] shrink-0" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase font-bold text-[#151412]">
              HOW WE WORK
            </span>
          </div>

          <span
            ref={counterRef}
            className="font-mono text-xs tracking-widest uppercase font-bold text-[#2554E8]"
          >
            [ 01 / 05 ]
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-3">
          <h2
            id="pc-title"
            className="font-sans text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase text-[#151412]"
          >
            A transparent, connected{" "}
            <span className="text-[#2554E8]">roadmap to launch.</span>
          </h2>
          {!reduced && (
            <p className="font-mono text-[11px] text-[#282D3B]/75 uppercase tracking-wider hidden lg:block">
              SCROLL OR CLICK A PHASE TO ADVANCE ALONG THE Z-AXIS
            </p>
          )}
        </div>
      </header>

      {/* Main Full-Screen Z-Axis Depth Stage */}
      <div
        className={
          reduced
            ? "max-w-[1200px] mx-auto space-y-8"
            : "relative flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-8 [perspective:1200px]"
        }
      >
        <div
          ref={stageTiltRef}
          className={
            reduced
              ? "space-y-8"
              : "relative w-full max-w-[1140px] h-full max-h-[540px] flex items-center justify-center [transform-style:preserve-3d] will-change-transform"
          }
        >
          {PHASES.map((phase, i) => (
            <article
              key={phase.n}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={
                reduced
                  ? "w-full bg-white border border-[#151412]/15 p-6 sm:p-10"
                  : "absolute inset-0 m-auto w-full h-fit max-h-full bg-white border border-[#151412]/15 p-5 sm:p-8 lg:p-12 shadow-[0_24px_60px_rgba(21,20,18,0.08)] will-change-[transform,opacity] [backface-visibility:hidden]"
              }
            >
              {/* Blue Corner Pixel Markers */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#2554E8]"
              />
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#2554E8]"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Left Copy Column */}
                <div className="md:col-span-7 flex flex-col items-start gap-3 sm:gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-grid place-items-center w-8 h-8 bg-[#2554E8] text-white font-mono text-xs font-bold">
                      {phase.n}
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-[#2554E8]">
                      {phase.tag}
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.02] uppercase text-[#151412]">
                    {phase.label}
                  </h3>

                  <p className="font-sans text-sm sm:text-base lg:text-lg text-[#282D3B] leading-relaxed max-w-xl">
                    {phase.text}
                  </p>

                  <div className="w-full pt-4 mt-1 border-t border-[#151412]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#282D3B]/75">
                      OUTPUT: {phase.deliverable}
                    </span>

                    {!reduced &&
                      (i < N - 1 ? (
                        <button
                          type="button"
                          onClick={() => scrollToPhase(i + 1)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                        >
                          <span>NEXT PHASE</span>
                          <ArrowRight size={13} />
                        </button>
                      ) : (
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2554E8] hover:bg-[#151412] text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-colors"
                        >
                          <span>START YOUR PROJECT</span>
                          <ArrowRight size={13} />
                        </Link>
                      ))}
                  </div>
                </div>

                {/* Right Interactive Pixel Viewport */}
                <div className="md:col-span-5 w-full bg-[#EFECE6] border border-[#151412]/15 hover:border-[#2554E8] transition-colors p-3 sm:p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-widest uppercase text-[#282D3B]/70 pb-2 mb-2 border-b border-[#151412]/10">
                    <span>PHASE_{phase.n}.PXL</span>
                    <span className="text-[#2554E8]">INTERACTIVE</span>
                  </div>
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[i] = el;
                    }}
                    width={64}
                    height={44}
                    aria-hidden="true"
                    onPointerMove={(e) => handleCanvasMove(i, e)}
                    onPointerLeave={() => handleCanvasLeave(i)}
                    style={{ imageRendering: "pixelated" }}
                    className="w-full aspect-[64/44] max-h-[170px] md:max-h-none block cursor-crosshair object-contain"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Interactive Phase Timeline Rail */}
      {!reduced && (
        <nav
          aria-label="Process phases"
          className="relative z-30 w-full max-w-[960px] mx-auto px-4 pb-5 sm:pb-7 shrink-0"
        >
          <div className="bg-white border border-[#151412]/15">
            <div className="flex items-center justify-between gap-2 p-2">
              <button
                ref={prevBtnRef}
                type="button"
                onClick={() => scrollToPhase(activeIndexRef.current - 1)}
                aria-label="Previous phase"
                className="w-8 h-8 grid place-items-center border border-[#151412]/15 bg-[#EFECE6] text-[#151412] hover:bg-[#2554E8] hover:text-white hover:border-[#2554E8] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft size={14} />
              </button>

              <ol className="flex-1 flex items-center justify-between gap-1 sm:gap-2">
                {PHASES.map((p, idx) => (
                  <li key={p.n}>
                    <button
                      ref={(el) => {
                        stepBtnRefs.current[idx] = el;
                      }}
                      type="button"
                      data-active={idx === 0 ? "true" : "false"}
                      data-passed="false"
                      onClick={() => scrollToPhase(idx)}
                      aria-label={`Go to phase ${p.n}: ${p.label}`}
                      className="group flex items-center gap-2 px-1.5 sm:px-2.5 py-1 cursor-pointer transition-colors data-[active=true]:text-[#151412] text-[#151412]/45 hover:text-[#151412]"
                    >
                      <span className="w-7 h-7 grid place-items-center border font-mono text-[11px] font-bold transition-all border-[#151412]/20 group-data-[passed=true]:border-[#2554E8]/50 group-data-[passed=true]:text-[#2554E8] group-data-[active=true]:bg-[#2554E8] group-data-[active=true]:border-[#2554E8] group-data-[active=true]:text-white">
                        {p.n}
                      </span>
                      <span className="hidden md:inline font-mono text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                        {p.tag.split(" / ")[0]}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <button
                ref={nextBtnRef}
                type="button"
                data-last="false"
                onClick={handleNextOrContinue}
                aria-label="Next phase"
                className="w-8 h-8 grid place-items-center border border-[#151412]/15 bg-[#EFECE6] text-[#151412] hover:bg-[#2554E8] hover:text-white hover:border-[#2554E8] transition-colors cursor-pointer shrink-0 group"
              >
                <ArrowRight size={14} className="group-data-[last=true]:hidden" />
                <ArrowDown size={14} className="hidden group-data-[last=true]:block" />
              </button>
            </div>

            {/* Smooth GPU-scaled Scroll Progress Bar */}
            <div className="w-full h-[2px] bg-[#151412]/10 overflow-hidden" aria-hidden="true">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="w-full h-full bg-[#2554E8] origin-left will-change-transform"
              />
            </div>
          </div>
        </nav>
      )}
    </section>
  );
}
