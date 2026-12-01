"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";
import { getLenisInstance } from "@/lib/smoothScroll";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface DeliverableItem {
  title: string;
  desc: string;
}

interface PartnershipModule {
  id: string;
  num: string;
  category: string;
  title: string;
  tagline: string;
  fullTitle: string;
  fullDesc: string;
  cadence: string;
  cadenceLabel: string;
  turnaround: string;
  deliverables: DeliverableItem[];
}

const modules: PartnershipModule[] = [
  {
    id: "video-overviews",
    num: "01",
    category: "CREATIVE & VIDEO PRODUCTION",
    title: "Video Overviews & Reels",
    tagline:
      "Vertical reels, explainers, and motion cuts crafted weekly to keep your feed engaging and memorable.",
    fullTitle: "Video Overviews & Reels Engine",
    fullDesc:
      "Consistent short-form video tailored to your brand voice across Instagram, YouTube Shorts, and LinkedIn. We handle hook scripting, pacing, captions, thumbnails, and branded visual storyboards.",
    cadence: "Weekly",
    cadenceLabel: "Reels & Story Drops",
    turnaround: "Weekly Releases",
    deliverables: [
      {
        title: "Custom Vertical Reels & Shorts",
        desc: "Bespoke short-form videos monthly with clean motion cuts, captions, and pacing.",
      },
      {
        title: "Carousel Graphics & Storyboards",
        desc: "Multi-slide educational and product carousels designed for saves and shares.",
      },
      {
        title: "Persuasive Hook Scripting",
        desc: "Clear opening hooks and calls-to-action written around real customer questions.",
      },
      {
        title: "Dynamic Captions & Overlays",
        desc: "On-brand kinetic subtitles and visual pointers for sound-off scrolling.",
      },
      {
        title: "Custom Cover Frames",
        desc: "Matched cover thumbnails keeping your profile grid cohesive.",
      },
      {
        title: "Branded Story Asset Kit",
        desc: "Reusable announcement templates and story badges for rapid updates.",
      },
    ],
  },
  {
    id: "profile-management",
    num: "02",
    category: "ACCOUNT STRATEGY & CURATION",
    title: "Full-Service Profile Management",
    tagline:
      "Consistent publishing timetables, social SEO, visual grid harmony, and active DM & comment routing.",
    fullTitle: "Complete Account Architecture & Daily Operations",
    fullDesc:
      "We take daily social media operations off your plate—from content calendars and grid aesthetics to keyword captions and prompt inquiry routing—so your brand stays reliably active.",
    cadence: "Daily",
    cadenceLabel: "Active Account Ops",
    turnaround: "Daily Operations",
    deliverables: [
      {
        title: "Scheduled Publishing Timetable",
        desc: "Posts scheduled consistently during your audience's active browsing hours.",
      },
      {
        title: "Social SEO & Topic Clusters",
        desc: "Keyword-structured captions and tags built for in-platform search.",
      },
      {
        title: "Visual Grid Cohesion",
        desc: "Balanced colors and typography across every post on your profile.",
      },
      {
        title: "Comment & DM Lead Routing",
        desc: "Organized moderation and handoff of genuine customer inquiries.",
      },
      {
        title: "Monthly Approval Calendar",
        desc: "Clean calendar view for reviewing and signing off on posts ahead of time.",
      },
      {
        title: "Niche Trend Monitoring",
        desc: "Practical tracking of relevant formats worth adapting for your brand.",
      },
    ],
  },
  {
    id: "cro-telemetry",
    num: "03",
    category: "DATA TELEMETRY & CONVERSION",
    title: "Real-Time Telemetry & CRO",
    tagline:
      "Heatmap insights, form tuning, speed checks, and iterative conversion refinements across your site.",
    fullTitle: "Funnel Analytics & Conversion Sprints",
    fullDesc:
      "Instead of guessing what works after launch, we review real user behavior, identify where visitors hesitate or drop off, and ship practical UI and copy refinements every sprint.",
    cadence: "Bi-Weekly",
    cadenceLabel: "Conversion Audits",
    turnaround: "Bi-Weekly Sprints",
    deliverables: [
      {
        title: "User Journey & Heatmap Review",
        desc: "Track scroll depth, clicks, and drop-offs across primary landing pages.",
      },
      {
        title: "Inquiry & Checkout Tuning",
        desc: "Remove friction from forms, mobile tap targets, and CTA hierarchy.",
      },
      {
        title: "Headline & Layout Experiments",
        desc: "Test practical messaging and section improvements against real traffic.",
      },
      {
        title: "Speed & Core Web Vitals Audits",
        desc: "Keep page loads fast and responsive as new content rolls out.",
      },
      {
        title: "Plain-English Monthly Summaries",
        desc: "Clear reports covering traffic sources, inquiries, and upcoming priorities.",
      },
      {
        title: "Technical SEO Hygiene",
        desc: "Ongoing indexing checks, metadata updates, and broken link cleanup.",
      },
    ],
  },
  {
    id: "campaign-scaling",
    num: "04",
    category: "STRATEGIC EXPANSION & LAUNCHES",
    title: "Campaign Scaling & Offers",
    tagline:
      "Dedicated promo landing pages, offer structuring, and coordinated multi-channel launch pushes.",
    fullTitle: "Campaign Execution & Offer Rollouts",
    fullDesc:
      "Whether rolling out a seasonal offer, new product line, or fresh service tier, we align landing pages, promotional creative, and messaging timelines under senior strategic guidance.",
    cadence: "Sprint-Based",
    cadenceLabel: "Launch & Offer Pushes",
    turnaround: "Bi-Weekly Reviews",
    deliverables: [
      {
        title: "Launch Blueprint & Timeline",
        desc: "Coordinated rollout plan linking website updates, social teasers, and outreach.",
      },
      {
        title: "Dedicated Campaign Landing Pages",
        desc: "Focused offer pages built and published quickly around key campaigns.",
      },
      {
        title: "Offer & Tier Structuring",
        desc: "Clear presentation of deliverables, pricing tiers, and booking steps.",
      },
      {
        title: "Bi-Weekly Senior Strategy Calls",
        desc: "Direct sessions with OneNexus partners to review progress and adjust fast.",
      },
      {
        title: "Cross-Channel Rollout",
        desc: "Aligned updates across WhatsApp, email lists, and social feeds.",
      },
      {
        title: "Creative & Copy Alignment",
        desc: "Consistent visual messaging across ads and organic posts.",
      },
    ],
  },
  {
    id: "omnichannel-retention",
    num: "05",
    category: "CUSTOMER RETENTION & COMMUNITY",
    title: "Omnichannel Retention Engine",
    tagline:
      "Onboarding email flows, review collection, WhatsApp notifications, and timely lead follow-ups.",
    fullTitle: "Lifecycle Follow-Ups & Customer Retention",
    fullDesc:
      "Keep past buyers and warm inquiries engaged after first contact with structured welcome sequences, gentle follow-up reminders, and easy Google review prompts.",
    cadence: "Always-On",
    cadenceLabel: "Automated Follow-Ups",
    turnaround: "Continuous Flows",
    deliverables: [
      {
        title: "Client Onboarding Sequences",
        desc: "Helpful welcome emails that guide new signups and build confidence.",
      },
      {
        title: "Verified Review Prompts",
        desc: "Simple post-delivery requests routing happy clients to leave reviews.",
      },
      {
        title: "Inquiry Follow-Up Loops",
        desc: "Polite check-ins ensuring interested prospects don't fall through.",
      },
      {
        title: "Repeat & Referral Touchpoints",
        desc: "Keep existing customers informed when complementary offers release.",
      },
      {
        title: "WhatsApp & Form Routing",
        desc: "Instant alerts sending new website leads straight to your team.",
      },
      {
        title: "Re-Engagement Check-Ins",
        desc: "Periodic touchpoints bringing dormant inquiries back into conversation.",
      },
    ],
  },
];

const N = modules.length;

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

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

const PIXEL_PALETTE: Record<string, string> = {
  k: "#151412",
  d: "#1B1E28",
  n: "#282D3B",
  b: "#2554E8",
  l: "#9DB4F5",
  c: "#EFECE6",
  g: "#C9C3B5",
  y: "#F2B134",
  r: "#E5604D",
  w: "#FFFFFF",
};

function drawModulePoster(ctx: CanvasRenderingContext2D, t: number, idx: number) {
  const W = 90;
  const H = 120;
  const R = (x: number, y: number, w: number, h: number, col: string) => {
    ctx.fillStyle = PIXEL_PALETTE[col] || col;
    ctx.fillRect(
      Math.round(x),
      Math.round(y),
      Math.max(1, Math.round(w)),
      Math.max(1, Math.round(h))
    );
  };
  const ease = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v * v * (3 - 2 * v));

  if (idx === 0) {
    ctx.fillStyle = PIXEL_PALETTE.b;
    ctx.fillRect(0, 0, W, H);
    for (let y = 4; y < H; y += 8) {
      R(3, y, 3, 4, "d");
      R(W - 6, y, 3, 4, "d");
    }
    R(14, 14, 62, 82, "k");
    R(16, 16, 58, 78, "d");
    const slide = Math.abs(Math.floor(t * 1.4)) % 3;
    if (slide === 0) {
      R(20, 22, 50, 24, "y");
      R(20, 50, 32, 6, "w");
      R(20, 60, 44, 4, "l");
    } else if (slide === 1) {
      R(20, 22, 22, 36, "r");
      R(46, 22, 24, 16, "l");
      R(46, 42, 24, 16, "w");
    } else {
      R(20, 26, 50, 8, "w");
      R(20, 38, 38, 8, "y");
      R(20, 50, 46, 8, "l");
    }
    const pulse = Math.abs(Math.floor(t * 3)) % 2 === 0;
    R(39, 44, 12, 12, pulse ? "b" : "w");
    R(43, 46, 2, 8, pulse ? "w" : "b");
    R(45, 47, 2, 6, pulse ? "w" : "b");
    R(47, 49, 2, 2, pulse ? "w" : "b");
    const prog = (t * 14) % 50;
    R(20, 84, 50, 3, "n");
    R(20, 84, prog, 3, "y");
    return;
  }

  if (idx === 1) {
    ctx.fillStyle = PIXEL_PALETTE.c;
    ctx.fillRect(0, 0, W, H);
    R(14, 14, 16, 16, "k");
    R(15, 15, 14, 14, "b");
    R(19, 19, 6, 6, "w");
    R(35, 16, 38, 4, "k");
    R(35, 23, 26, 3, "n");
    const activeCell = Math.abs(Math.floor(t * 2)) % 9;
    const cols = ["b", "n", "y", "l", "r", "b", "n", "y", "l"];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const ci = row * 3 + col;
        const gx = 14 + col * 22;
        const gy = 38 + row * 21;
        const isLit = ci === activeCell;
        R(gx, gy, 18, 17, isLit ? "k" : "g");
        R(gx + 1, gy + 1, 16, 15, cols[ci] ?? "b");
        if (isLit) {
          R(gx + 5, gy + 5, 8, 7, "w");
          R(gx + 7, gy + 7, 4, 3, "b");
        }
      }
    }
    R(14, 104, 62, 2, "k");
    R(14, 104, (t * 12) % 62, 2, "b");
    return;
  }

  if (idx === 2) {
    ctx.fillStyle = PIXEL_PALETTE.k;
    ctx.fillRect(0, 0, W, H);
    for (let y = 14; y < 104; y += 14) {
      R(10, y, 70, 1, "n");
    }
    const widths = [64, 52, 40, 28, 18];
    widths.forEach((fw, i) => {
      const fx = Math.floor((W - fw) / 2);
      const fy = 16 + i * 12;
      R(fx, fy, fw, 8, i === 4 ? "y" : i >= 2 ? "b" : "n");
      R(fx, fy, fw, 1, "l");
    });
    for (let k = 0; k < 4; k++) {
      const py = 16 + ((t * 24 + k * 14) % 58);
      R(43 + Math.sin(t * 3 + k) * 3, py, 3, 3, py > 62 ? "y" : "w");
    }
    for (let b = 0; b < 7; b++) {
      const bh = 8 + Math.sin(t * 2 + b * 0.8) * 3 + b * 2.5;
      R(14 + b * 9, 104 - bh, 6, bh, b >= 5 ? "y" : "b");
    }
    return;
  }

  if (idx === 3) {
    ctx.fillStyle = PIXEL_PALETTE.n;
    ctx.fillRect(0, 0, W, H);
    for (let y = 12; y < 74; y += 4) {
      const spread = Math.floor((76 - y) * 0.52);
      const activeBand = (Math.abs(Math.floor(t * 6)) + Math.floor(y / 8)) % 3 === 0;
      R(45 - spread, y, spread * 2, 2, activeBand ? "b" : "d");
    }
    const ry = 58 - ((t * 16) % 46);
    R(43, ry, 4, 12, "w");
    R(44, ry - 3, 2, 3, "y");
    R(41, ry + 8, 2, 4, "r");
    R(47, ry + 8, 2, 4, "r");
    R(44, ry + 12, 2, 3 + (Math.abs(Math.floor(t * 18)) % 4), "y");
    const pulse = ease((t % 3) / 1.2);
    R(14, 80, 28, 22, "k");
    R(16, 83, 24 * pulse, 6, "b");
    R(16, 92, 16, 4, "y");
    R(48, 80, 28, 22, "k");
    R(50, 83, 14, 6, "g");
    R(50, 92, 10, 4, "l");
    return;
  }

  ctx.fillStyle = PIXEL_PALETTE.c;
  ctx.fillRect(0, 0, W, H);
  const cx = 45;
  const cy1 = 36;
  const cy2 = 70;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    R(cx + Math.cos(a) * 18, cy1 + Math.sin(a) * 15, 2, 2, "g");
    R(cx + Math.cos(a) * 18, cy2 + Math.sin(a) * 15, 2, 2, "g");
  }
  for (let p = 0; p < 4; p++) {
    const ang = t * 2.2 + (p * Math.PI) / 2;
    R(cx + Math.cos(ang) * 18 - 1, cy1 + Math.sin(ang) * 15 - 1, 4, 4, p % 2 ? "b" : "y");
    R(cx + Math.cos(-ang) * 18 - 1, cy2 + Math.sin(-ang) * 15 - 1, 4, 4, p % 2 ? "r" : "b");
  }
  R(39, 49, 12, 8, "k");
  R(41, 51, 8, 4, Math.abs(Math.floor(t * 3)) % 2 ? "b" : "y");
  for (let s = 0; s < 5; s++) {
    R(16 + s * 12, 104 - s * 2, 8, 5 + s * 2, s >= 3 ? "b" : "n");
  }
}

function ModulePixelCanvas({
  moduleIndex,
  isPlaying,
  ariaLabel,
}: {
  moduleIndex: number;
  isPlaying: boolean;
  ariaLabel: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    drawModulePoster(ctx, 4.2, moduleIndex);
    if (!isPlaying) return;

    return startPixelAnimationLoop(canvas, {
      period: 12,
      reducedTime: 4.2,
      draw: (c, t) => drawModulePoster(c, t, moduleIndex),
    });
  }, [moduleIndex, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={90}
      height={120}
      role="img"
      aria-label={ariaLabel}
      style={{ imageRendering: "pixelated" }}
      className="w-full h-full block object-cover"
    />
  );
}

export default function MonthlyGrowthSupport() {
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const stRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isInView, setIsInView] = useState<boolean>(true);

  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Scroll smoothly to any card along the pinned horizontal ScrollTrigger timeline
  const scrollToModule = (targetIdx: number) => {
    const clampedIdx = clamp(targetIdx, 0, N - 1);
    if (reduced) {
      cardRefs.current[clampedIdx]?.scrollIntoView({ behavior: "auto", block: "center" });
      return;
    }

    const st = stRef.current;
    if (!st) return;
    const targetY = st.start + (clampedIdx / (N - 1)) * (st.end - st.start);
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  useIsomorphicLayoutEffect(() => {
    if (reduced || !pinSectionRef.current || !viewportRef.current || !trackRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const pinContainer = pinSectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    let maxTravel = 0;

    // Measure centered padding + exact total horizontal travel distance
    const measureLayout = () => {
      const vw = viewport.clientWidth || window.innerWidth;
      const firstCard = cardRefs.current[0];
      const cardW = firstCard?.offsetWidth || Math.min(840, vw * 0.62);
      const sidePad = Math.max(16, (vw - cardW) / 2);

      track.style.paddingLeft = `${sidePad}px`;
      track.style.paddingRight = `${sidePad}px`;

      maxTravel = Math.max(0, track.scrollWidth - vw);
    };

    // Apple-style scale & opacity depth curve per card relative to viewport center
    const applyAppleCardFocus = (progress: number) => {
      const f = progress * (N - 1);
      const rounded = clamp(Math.round(f), 0, N - 1);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const dist = Math.abs(i - f);
        const scale = Math.max(0.88, 1 - dist * 0.085);
        const opacity = clamp(1 - dist * 0.42, 0.38, 1);

        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      });

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamp(progress, 0, 1).toFixed(4)})`;
      }

      if (counterRef.current) {
        counterRef.current.textContent = `[ ${modules[rounded].num} / 0${N} ]`;
      }

      if (rounded !== activeIndexRef.current) {
        activeIndexRef.current = rounded;
        setActiveIndex(rounded);
      }
    };

    measureLayout();
    applyAppleCardFocus(0);

    const ctx = gsap.context(() => {
      // Pin section & scrub horizontally ONLY on user scroll (scroll down -> next, scroll up -> back)
      const tween = gsap.to(track, {
        x: () => -maxTravel,
        ease: "none",
        scrollTrigger: {
          trigger: pinContainer,
          start: "top top",
          end: () => `+=${Math.max(1600, maxTravel * 1.45)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyAppleCardFocus(self.progress),
        },
      });

      stRef.current = tween.scrollTrigger ?? null;

      const io = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { threshold: 0.02 }
      );
      io.observe(pinContainer);

      const ro = new ResizeObserver(() => {
        measureLayout();
        ScrollTrigger.refresh();
      });
      ro.observe(viewport);

      document.fonts?.ready.then(() => {
        measureLayout();
        ScrollTrigger.refresh();
      });

      return () => {
        stRef.current = null;
        io.disconnect();
        ro.disconnect();
      };
    }, pinSectionRef);

    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedIndex(null);
    };
    if (expandedIndex !== null) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => window.removeEventListener("keydown", handleEsc);
  }, [expandedIndex]);

  return (
    <section
      id="monthly-growth"
      aria-labelledby="monthly-growth-heading"
      className="relative z-10 w-full bg-[#EFECE6] text-[#151412] border-t border-black/[0.08] selection:bg-[#2554E8] selection:text-white"
    >
      {/* ================= PINNED APPLE HORIZONTAL SCROLL CAROUSEL ================= */}
      <div
        ref={pinSectionRef}
        className={
          reduced
            ? "py-20 px-4 sm:px-8 lg:px-12 max-w-[1200px] mx-auto"
            : "relative w-full h-[100svh] overflow-hidden flex flex-col justify-between bg-[#EFECE6]"
        }
      >
        {/* Background Architectural Guidelines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
        >
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-full border-r border-black/[0.05] first:border-l first:border-black/[0.05]"
            />
          ))}
        </div>

        {/* Top Header */}
        <header
          className={
            reduced
              ? "mb-10"
              : "relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-5 sm:pt-7 shrink-0"
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#151412]/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-[#2554E8]" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase font-bold text-[#151412]">
                POST-LAUNCH EVOLUTION
              </span>
            </div>

            <span
              ref={counterRef}
              className="font-mono text-xs text-[#2554E8] tracking-widest uppercase font-bold"
            >
              [ 01 / 0{N} ]
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-3">
            <h2
              id="monthly-growth-heading"
              className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#151412] uppercase"
            >
              MONTHLY GROWTH <span className="text-[#2554E8]">SUPPORT.</span>
            </h2>
            {!reduced && (
              <p className="font-mono text-[11px] text-[#282D3B]/75 uppercase tracking-wider hidden md:block">
                SCROLL TO ADVANCE CARDS · SCROLL UP TO GO BACKWARD
              </p>
            )}
          </div>
        </header>

        {/* Horizontal Apple Showcase Viewport */}
        <div
          ref={viewportRef}
          className={
            reduced
              ? "space-y-8"
              : "relative z-10 flex-1 min-h-0 w-full flex items-center overflow-hidden"
          }
        >
          <div
            ref={trackRef}
            className={
              reduced
                ? "space-y-8 w-full"
                : "flex items-center gap-6 sm:gap-10 w-max will-change-transform"
            }
          >
            {modules.map((item, idx) => {
              const isCenter = idx === activeIndex;
              const isNearCenter = Math.abs(idx - activeIndex) <= 1;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (isCenter || reduced) {
                      setExpandedIndex(idx);
                    } else {
                      scrollToModule(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isCenter || reduced) {
                        setExpandedIndex(idx);
                      } else {
                        scrollToModule(idx);
                      }
                    }
                  }}
                  aria-label={`Module ${item.num}: ${item.title}. ${
                    isCenter ? "Click to open full deliverables" : "Click to focus"
                  }`}
                  className={
                    reduced
                      ? "w-full bg-white rounded-[22px] border border-[#151412]/15 overflow-hidden shadow-md cursor-pointer"
                      : `shrink-0 w-[86vw] sm:w-[74vw] md:w-[64vw] lg:w-[58vw] max-w-[880px] h-[min(450px,62svh)] sm:h-[430px] lg:h-[465px] rounded-[24px] bg-white border overflow-hidden cursor-pointer will-change-[transform,opacity] transition-shadow duration-300 ${
                          isCenter
                            ? "border-[#151412]/20 shadow-[0_28px_72px_rgba(21,20,18,0.14)]"
                            : "border-[#151412]/10 shadow-[0_12px_32px_rgba(21,20,18,0.06)]"
                        }`
                  }
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 h-full w-full">
                    {/* Left Half: Copy, Top 3 Deliverables & Cadence */}
                    <div className="sm:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                          <span
                            className={`px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest uppercase ${
                              isCenter
                                ? "bg-[#2554E8] text-white"
                                : "bg-[#151412] text-white"
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#2554E8] truncate">
                            {item.category}
                          </span>
                        </div>

                        <h3 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-[1.04] uppercase text-[#151412] mb-2.5 sm:mb-3">
                          {item.title}
                        </h3>

                        <p className="font-sans text-xs sm:text-sm lg:text-base text-[#282D3B] leading-relaxed line-clamp-3">
                          {item.tagline}
                        </p>

                        <ul className="mt-4 sm:mt-5 space-y-2 border-t border-[#151412]/10 pt-3.5 hidden sm:block">
                          {item.deliverables.slice(0, 3).map((del) => (
                            <li
                              key={del.title}
                              className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#151412]"
                            >
                              <CheckCircle2
                                size={13}
                                className="text-[#2554E8] shrink-0"
                              />
                              <span className="truncate">{del.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#151412]/10 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-mono text-xl sm:text-2xl font-black text-[#2554E8] leading-none block uppercase">
                            {item.cadence}
                          </span>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#282D3B]/70">
                            {item.cadenceLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isCenter && !reduced) {
                              scrollToModule(idx);
                            } else {
                              setExpandedIndex(idx);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer shrink-0"
                        >
                          <span>{isCenter || reduced ? "FULL SCOPE" : "VIEW"}</span>
                          <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Right Half: Animated Pixel Artwork */}
                    <div className="sm:col-span-5 relative h-[155px] sm:h-full bg-[#151412] border-t sm:border-t-0 sm:border-l border-[#151412]/10 overflow-hidden">
                      <ModulePixelCanvas
                        moduleIndex={idx}
                        isPlaying={isInView && isNearCenter && !reduced}
                        ariaLabel={`Pixel artwork illustrating ${item.title}`}
                      />
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#151412]/80 text-white font-mono text-[10px] font-bold uppercase tracking-widest">
                        {item.turnaround}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Apple Pill Step Navigator & Progress Line */}
        {!reduced && (
          <nav
            aria-label="Monthly growth showcase controls"
            className="relative z-20 w-full max-w-[820px] mx-auto px-4 pb-5 sm:pb-7 shrink-0"
          >
            <div className="bg-white/95 border border-[#151412]/15 rounded-full shadow-xs px-3 py-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => scrollToModule(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous module"
                className="w-8 h-8 rounded-full border border-[#151412]/15 bg-[#EFECE6] hover:bg-[#151412] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed grid place-items-center text-[#151412] transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2.5">
                {modules.map((mod, dotIdx) => {
                  const isDotActive = dotIdx === activeIndex;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      aria-label={`Scroll to module ${mod.num}: ${mod.title}`}
                      onClick={() => scrollToModule(dotIdx)}
                      className="flex items-center gap-1.5 px-1.5 py-1 cursor-pointer focus:outline-none group"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isDotActive
                            ? "w-7 bg-[#2554E8]"
                            : "w-2 bg-[#151412]/25 group-hover:bg-[#151412]/55"
                        }`}
                      />
                      <span
                        className={`hidden md:inline font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
                          isDotActive
                            ? "text-[#2554E8]"
                            : "text-[#151412]/45 group-hover:text-[#151412]"
                        }`}
                      >
                        {mod.num}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToModule(activeIndex + 1)}
                disabled={activeIndex === N - 1}
                aria-label="Next module"
                className="w-8 h-8 rounded-full border border-[#151412]/15 bg-[#EFECE6] hover:bg-[#151412] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed grid place-items-center text-[#151412] transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="w-[92%] mx-auto h-[2px] bg-[#151412]/10 mt-2 overflow-hidden" aria-hidden="true">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="w-full h-full bg-[#2554E8] origin-left will-change-transform"
              />
            </div>
          </nav>
        )}
      </div>

      {/* ================= EXPANDED MODULE DELIVERABLES MODAL ================= */}
      <AnimatePresence>
        {expandedIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedIndex(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              data-lenis-prevent="true"
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-white rounded-none border border-black/20 shadow-2xl p-6 sm:p-10 z-10 my-8 max-h-[88vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setExpandedIndex(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-100 hover:bg-[#151412] hover:text-white text-neutral-800 transition-colors border border-black/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="pr-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest">
                    MODULE {modules[expandedIndex].num}
                  </span>
                  <span className="font-mono text-xs text-[#2554E8] font-bold uppercase tracking-widest">
                    {modules[expandedIndex].category}
                  </span>
                </div>

                <h3 className="font-sans text-3xl sm:text-4xl font-black text-[#151412] uppercase tracking-tight">
                  {modules[expandedIndex].fullTitle}
                </h3>
                <p className="font-sans text-base sm:text-lg text-[#282D3B] mt-3 leading-relaxed">
                  {modules[expandedIndex].fullDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 p-4 bg-[#EFECE6]/50 border border-black/10">
                <div className="p-3 bg-white border border-black/10">
                  <span className="font-mono text-xl sm:text-2xl font-black text-[#2554E8] block uppercase">
                    {modules[expandedIndex].cadence}
                  </span>
                  <span className="font-mono text-[11px] text-[#282D3B]/75 uppercase tracking-wider font-bold">
                    {modules[expandedIndex].cadenceLabel}
                  </span>
                </div>
                <div className="p-3 bg-white border border-black/10">
                  <span className="font-mono text-xl sm:text-2xl font-black text-[#151412] block">
                    {modules[expandedIndex].turnaround}
                  </span>
                  <span className="font-mono text-[11px] text-[#282D3B]/75 uppercase tracking-wider font-bold">
                    Turnaround Frequency
                  </span>
                </div>
                <div className="p-3 bg-white border border-black/10">
                  <span className="font-mono text-xl sm:text-2xl font-black text-[#151412] block">
                    Zero Lock-In
                  </span>
                  <span className="font-mono text-[11px] text-[#282D3B]/75 uppercase tracking-wider font-bold">
                    Flexible Monthly Retainer
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#282D3B]/70 mb-4">
                  [ MONTHLY DELIVERABLES & SCOPE OF WORK ]
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {modules[expandedIndex].deliverables.map((del, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-4 bg-white border border-black/10 hover:border-[#2554E8] transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <CheckCircle2 size={16} className="text-[#2554E8] shrink-0" />
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#151412]">
                          {del.title}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-[#282D3B]/80 leading-relaxed pl-6">
                        {del.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#282D3B]/75">
                  <Clock size={14} className="text-[#2554E8]" />
                  <span>Onboarding takes under 48 hours</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(null)}
                    className="flex-1 sm:flex-initial px-5 py-3 border border-black/20 hover:bg-neutral-100 font-mono text-xs uppercase tracking-widest font-bold text-[#151412] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/contact?module=${modules[expandedIndex].id}`}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2554E8] hover:bg-[#151412] text-white font-mono text-xs uppercase tracking-widest font-bold transition-colors"
                  >
                    <span>Inquire for Module {modules[expandedIndex].num}</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
