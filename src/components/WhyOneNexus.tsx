"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { whyOneNexusStandards } from "@/data/whyOneNexusStandards";
import StandardPixelGlyph from "@/components/pixel/StandardPixelGlyph";
import StandardComparisonPixelArt from "@/components/pixel/StandardComparisonPixelArt";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const HEADING_WORDS = ["WHY", "ONENEXUS."];

export default function WhyOneNexus() {
  const sectionRef = useRef<HTMLElement>(null);
  const numeralRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const standards = whyOneNexusStandards;

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const section = sectionRef.current;
        if (!section) return;

        // 1. Staggered Header Reveal
        const headerItems = section.querySelectorAll(".why-head-anim");
        if (headerItems.length > 0) {
          gsap.fromTo(
            headerItems,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        // 2. Hairline Rule Draw Animations (scaleX 0 -> 1 from left)
        const rules = section.querySelectorAll(".why-rule");
        rules.forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: rule,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // 3. Staggered Manifesto Stripe Entrances
        const stripes = section.querySelectorAll(".why-stripe");
        if (stripes.length > 0) {
          gsap.fromTo(
            stripes,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".why-stripes-list",
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        // 4. Scroll-Velocity Kinetic Skew on Oversized Index Numerals
        const validNumerals = numeralRefs.current.filter(Boolean) as HTMLSpanElement[];
        const quickSkews = validNumerals.map((el) =>
          gsap.quickTo(el, "skewY", { duration: 0.45, ease: "power3.out" })
        );

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = self.getVelocity();
            const skew = Math.max(-4, Math.min(4, vel / 450));
            quickSkews.forEach((fn) => fn(skew));
          },
          onLeave: () => quickSkews.forEach((fn) => fn(0)),
          onLeaveBack: () => quickSkews.forEach((fn) => fn(0)),
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const toggleStripe = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="why-onenexus"
      ref={sectionRef}
      aria-labelledby="why-onenexus-heading"
      className="relative z-10 w-full bg-[#EFECE6] text-[#151412] py-[clamp(72px,11vh,136px)] border-t border-black/15 overflow-hidden selection:bg-[#2554E8] selection:text-white"
    >
      {/* Subtle Background Architectural Grid Lines */}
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

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <header className="mb-12 lg:mb-16">
          <div className="why-head-anim flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#151412]/10 mb-8">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-[#2554E8]" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase font-bold text-[#151412]">
                OPERATIONAL MANIFESTO
              </span>
            </div>
            <span className="font-mono text-xs text-[#2554E8] tracking-widest uppercase font-bold">
              [ 05 NON-NEGOTIABLE STANDARDS ]
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              id="why-onenexus-heading"
              className="font-sans text-5xl sm:text-7xl lg:text-[96px] font-black tracking-tighter leading-[0.88] text-[#151412] uppercase"
            >
              {HEADING_WORDS.map((word, idx) => (
                <span key={idx} className="why-head-anim inline-block mr-3 sm:mr-5">
                  {word === "ONENEXUS." ? (
                    <span className="text-[#2554E8]">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h2>

            <p className="why-head-anim font-sans text-sm sm:text-base lg:text-lg text-[#282D3B] leading-relaxed max-w-md">
              Select any standard to watch how we replace typical agency waste with direct partner accountability.
            </p>
          </div>
        </header>

        {/* ================= 5 KINETIC MANIFESTO STRIPES ================= */}
        <div className="why-stripes-list">
          {standards.map((standard, idx) => {
            const isOpen = openIndex === idx;
            const isHovered = hoveredIndex === idx;
            const isInverted = isOpen || isHovered;

            return (
              <div key={standard.id} className="why-stripe">
                {/* Top Drawing Hairline Rule */}
                <div
                  aria-hidden="true"
                  className="why-rule h-px w-full bg-[#151412]/15 will-change-transform"
                />

                <div
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative overflow-hidden transition-colors duration-300"
                >
                  {/* Full-Width Curtain Wipe Layer */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "scale-y-100 bg-[#151412]"
                        : isHovered
                        ? "scale-y-100 bg-[#2554E8]"
                        : "scale-y-0 bg-[#2554E8]"
                    }`}
                  />

                  {/* Clickable Manifesto Header Strip */}
                  <button
                    type="button"
                    onClick={() => toggleStripe(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`why-panel-${standard.id}`}
                    className="relative z-10 w-full text-left py-7 sm:py-9 px-3 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2554E8] focus-visible:outline-offset-[-2px]"
                  >
                    {/* Left: Oversized Numeral + Pixel Glyph + Title */}
                    <div className="flex items-start sm:items-center gap-4 sm:gap-7 min-w-0 flex-1">
                      <span
                        ref={(el) => {
                          numeralRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className={`font-mono text-2xl sm:text-4xl lg:text-5xl font-black tracking-tighter shrink-0 transition-all duration-300 will-change-transform ${
                          isInverted
                            ? "text-[#9DB4F5]"
                            : "text-[#151412]/25"
                        }`}
                      >
                        {standard.num}
                      </span>

                      <div
                        className={`hidden sm:flex items-center justify-center p-1.5 border transition-colors duration-300 shrink-0 ${
                          isInverted
                            ? "border-white/25 bg-white/10"
                            : "border-[#151412]/15 bg-white/60"
                        }`}
                      >
                        <StandardPixelGlyph
                          index={idx}
                          inverted={isInverted}
                          size={26}
                        />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <span
                          className={`block font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase font-bold transition-colors duration-300 ${
                            isOpen
                              ? "text-[#9DB4F5]"
                              : isHovered
                              ? "text-white/85"
                              : "text-[#2554E8]"
                          }`}
                        >
                          {standard.station}
                        </span>

                        <h3
                          className={`font-sans text-xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-tight transition-all duration-300 ${
                            isInverted
                              ? "text-white translate-x-1 sm:translate-x-2"
                              : "text-[#151412]"
                          }`}
                        >
                          {standard.title}
                        </h3>
                      </div>
                    </div>

                    {/* Right: Micro Highlight + Expand Indicator */}
                    <div className="flex items-center justify-between md:justify-end gap-5 shrink-0 pl-10 sm:pl-0">
                      <span
                        className={`hidden xl:inline-block font-mono text-xs uppercase tracking-wider max-w-[260px] truncate transition-colors duration-300 ${
                          isInverted ? "text-white/80" : "text-[#282D3B]/75"
                        }`}
                      >
                        {standard.tag}
                      </span>

                      <span
                        className={`w-9 h-9 grid place-items-center border transition-all duration-300 ${
                          isOpen
                            ? "bg-[#2554E8] border-[#2554E8] text-white"
                            : isHovered
                            ? "bg-white border-white text-[#2554E8]"
                            : "bg-transparent border-[#151412]/25 text-[#151412]"
                        }`}
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </div>
                  </button>

                  {/* Dual Pixel Art Contrast Drawer (Agency Trap vs OneNexus Standard) */}
                  <div
                    id={`why-panel-${standard.id}`}
                    className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 sm:px-6 pb-8 sm:pb-10 pt-4 border-t border-white/10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                          {/* Column 1: Pixel Video — The Agency Trap */}
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-widest">
                              <div className="flex items-center gap-2 text-[#E5604D]">
                                <span className="w-2 h-2 bg-[#E5604D]" />
                                <span>THE AGENCY TRAP</span>
                              </div>
                              <span className="text-white/40">TRAP_{standard.num}.PXL</span>
                            </div>

                            <StandardComparisonPixelArt
                              standardIndex={idx}
                              variant="trap"
                              isPlaying={isOpen}
                              ariaLabel={`Pixel animation showing the traditional agency trap for ${standard.title}`}
                            />

                            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed pt-1">
                              {standard.comparison.agencyTrap.description}
                            </p>
                          </div>

                          {/* Column 2: Pixel Video — The OneNexus Standard */}
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-widest">
                              <div className="flex items-center gap-2 text-[#9DB4F5]">
                                <span className="w-2 h-2 bg-[#2554E8]" />
                                <span>THE ONENEXUS STANDARD</span>
                              </div>
                              <span className="text-[#9DB4F5]/70">STD_{standard.num}.PXL</span>
                            </div>

                            <StandardComparisonPixelArt
                              standardIndex={idx}
                              variant="standard"
                              isPlaying={isOpen}
                              ariaLabel={`Pixel animation showing the OneNexus standard for ${standard.title}`}
                            />

                            <p className="font-sans text-xs sm:text-sm text-white leading-relaxed pt-1">
                              {standard.comparison.oneNexusStandard.description}
                            </p>
                          </div>
                        </div>

                        {/* Minimal Bottom Action Strip */}
                        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                          <span className="font-mono text-xs text-white/60 uppercase tracking-widest">
                            {standard.metricStat} · {standard.metricLabel}
                          </span>

                          <Link
                            href={`/why/${standard.slug}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2554E8] hover:bg-white hover:text-[#151412] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors"
                          >
                            <span>INSPECT CODE {standard.num}</span>
                            <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Closing Hairline Rule */}
          <div
            aria-hidden="true"
            className="why-rule h-px w-full bg-[#151412]/15 will-change-transform"
          />
        </div>

        {/* Minimal Editorial Footer Callout */}
        <div className="mt-12 lg:mt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6">
          <div className="space-y-1">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2554E8]">
              TRANSPARENT CLIENT PROTECTION
            </span>
            <p className="font-sans text-base sm:text-lg font-bold text-[#151412]">
              Ready to build with clear architecture instead of agency guesswork?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <span>START A CONVERSATION</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
