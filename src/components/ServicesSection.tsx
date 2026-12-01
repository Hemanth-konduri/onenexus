"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { servicesCatalog } from "@/data/servicesCatalog";
import ServicePixelIcon from "@/components/pixel/ServicePixelIcon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const HEADER_PIXEL_CLUSTER = [
  "00110010",
  "01101100",
  "11011011",
  "00110101",
  "10101010",
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".services-directory-cell",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".services-directory-grid",
              start: "top 86%",
              once: true,
            },
          }
        );
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const currentCat = servicesCatalog[activeTab];

  const handleTabChange = (index: number) => {
    if (index === activeTab) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (stageRef.current && !prefersReduced) {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
      );
    }
    setActiveTab(index);
  };

  return (
    <section
      ref={containerRef}
      className="relative z-10 w-full bg-[#EFECE6] text-[#151412] overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Background Architectural Column Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
      >
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="h-full border-r border-[#151412]/[0.05] first:border-l first:border-[#151412]/[0.05]"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Masthead Metadata Strip */}
        <div className="pb-5 border-b border-[#151412]/12 mb-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#2554E8] rounded-none" />
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
              SERVICES & CAPABILITIES
            </span>
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
            [ 0{servicesCatalog.length} SPECIALIST DIVISIONS ]
          </span>
        </div>

        {/* Editorial Headline & Pixel Matrix */}
        <div className="mb-14 lg:mb-20 pb-10 border-b border-[#151412]/12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs text-[#2554E8] uppercase tracking-[0.2em] font-extrabold block mb-4">
                01 {"//"} INTEGRATED GROWTH ARCHITECTURE
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[84px] font-sans font-black tracking-tighter uppercase leading-[0.9] text-[#151412]">
                Six Disciplines.{" "}
                <span className="text-[#2554E8] block sm:inline">
                  One Accountable Partner.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end gap-6">
              <div
                aria-hidden="true"
                className="hidden sm:grid grid-cols-8 gap-1.5 self-start lg:self-end opacity-90"
              >
                {HEADER_PIXEL_CLUSTER.map((row, rIdx) =>
                  [...row].map((cell, cIdx) => {
                    const isBlue = (rIdx + cIdx) % 3 === 0;
                    const isInk = cell === "1";
                    return (
                      <span
                        key={`${rIdx}-${cIdx}`}
                        className={`w-2 h-2 block ${
                          isInk
                            ? isBlue
                              ? "bg-[#2554E8]"
                              : "bg-[#151412]"
                            : "bg-[#151412]/[0.07]"
                        }`}
                      />
                    );
                  })
                )}
              </div>

              <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed">
                Instead of splitting work across separate freelancers and agencies,
                OneNexus aligns legal compliance, brand identity, websites, social growth,
                and custom AI under a single accountable team.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 1: INTERACTIVE DIVISION SPECIFICATION LEDGER          */}
        {/* ========================================================= */}
        <div className="mb-20 lg:mb-28">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#282D3B]">
              DIVISION SPECIFICATION INSPECTOR
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#282D3B]/70">
              SELECT A DIVISION TO INSPECT DELIVERABLES
            </span>
          </div>

          <div className="relative border border-[#151412] bg-[#F4F0EA]">
            {/* Crisp Corner Pixel Accent */}
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#2554E8] z-20"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Rail: 6 Division Selector Rows */}
              <div
                role="tablist"
                aria-label="OneNexus Service Divisions"
                className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#151412] bg-[#EFECE6] divide-y divide-[#151412]/12"
              >
                {servicesCatalog.map((cat, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabChange(idx)}
                      className={`w-full text-left p-5 sm:p-6 transition-colors cursor-pointer relative flex items-center justify-between gap-4 group ${
                        isActive
                          ? "bg-[#151412] text-[#EFECE6]"
                          : "bg-[#EFECE6] text-[#151412] hover:bg-[#E4DFD5]"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-[#2554E8]"
                        />
                      )}

                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-11 h-11 shrink-0 border flex items-center justify-center transition-colors ${
                            isActive
                              ? "bg-[#EFECE6] border-[#2554E8]"
                              : "bg-[#F4F0EA] border-[#151412]/15 group-hover:border-[#2554E8]"
                          }`}
                        >
                          <ServicePixelIcon name={cat.iconName} size={26} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span
                              className={`font-mono text-[10px] font-extrabold uppercase tracking-widest ${
                                isActive ? "text-[#9DB4F5]" : "text-[#2554E8]"
                              }`}
                            >
                              DIV {cat.number}
                            </span>
                            <span
                              className={`font-mono text-[10px] uppercase tracking-wider truncate ${
                                isActive
                                  ? "text-[#EFECE6]/60"
                                  : "text-[#282D3B]/65"
                              }`}
                            >
                              · {cat.turnaroundLabel}
                            </span>
                          </div>

                          <span className="font-sans font-black text-base sm:text-lg uppercase tracking-tight block truncate">
                            {cat.name}
                          </span>
                        </div>
                      </div>

                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-transform ${
                          isActive
                            ? "text-[#2554E8] translate-x-0.5"
                            : "text-[#151412]/35 group-hover:text-[#151412] group-hover:translate-x-0.5"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Stage: Selected Division Dossier */}
              <div
                ref={stageRef}
                role="tabpanel"
                className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between bg-[#F4F0EA]"
              >
                <div>
                  {/* Dossier Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#151412]/12 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-14 bg-[#EFECE6] border border-[#151412]/20 flex items-center justify-center shrink-0">
                        <span
                          aria-hidden="true"
                          className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-[#2554E8]"
                        />
                        <ServicePixelIcon name={currentCat.iconName} size={34} />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2554E8] block mb-1">
                          {currentCat.eyebrow}
                        </span>
                        <h2 className="font-sans font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#151412]">
                          {currentCat.name}
                        </h2>
                      </div>
                    </div>

                    <div className="px-3 py-2 bg-[#EFECE6] border border-[#151412]/15 text-right">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#282D3B]/70 block">
                        BENCHMARK
                      </span>
                      <span className="font-mono text-sm font-black text-[#151412]">
                        {currentCat.heroMetric} {currentCat.heroMetricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Narrative Summary */}
                  <p className="font-sans text-base text-[#151412] leading-relaxed mb-4">
                    {currentCat.description}
                  </p>
                  <p className="font-sans text-sm text-[#282D3B] leading-relaxed border-l-2 border-[#2554E8] pl-4 mb-7">
                    {currentCat.aboutContent}
                  </p>

                  {/* Hairline 2x2 Capabilities Matrix */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#151412]">
                        INCLUDED CAPABILITIES ({currentCat.capabilities.length})
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#282D3B]/70">
                        PRODUCTION DELIVERABLES
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#151412]/15 border border-[#151412]/15">
                      {currentCat.capabilities.map((cap, capIdx) => (
                        <div
                          key={cap.id}
                          className="bg-[#EFECE6] p-5 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-mono text-[10px] font-extrabold text-[#2554E8] uppercase tracking-widest">
                                CAPABILITY 0{capIdx + 1}
                              </span>
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 bg-[#151412]/25"
                              />
                            </div>
                            <h3 className="font-sans font-black text-base uppercase text-[#151412] leading-snug mb-2">
                              {cap.name}
                            </h3>
                            <p className="font-sans text-xs text-[#282D3B] leading-relaxed mb-4">
                              {cap.shortDesc}
                            </p>
                          </div>

                          <ul className="space-y-1.5 pt-3 border-t border-[#151412]/10">
                            {cap.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2 font-mono text-[11px] text-[#151412]/85"
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 bg-[#2554E8] shrink-0"
                                />
                                <span className="truncate">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dossier Action Bar */}
                <div className="pt-5 border-t border-[#151412]/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/services/${currentCat.slug}`}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors group"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-[#2554E8] group-hover:bg-white transition-colors"
                      />
                      <span>OPEN {currentCat.shortName.toUpperCase()} DOSSIER</span>
                      <ArrowRight size={14} />
                    </Link>

                    <Link
                      href={`/contact?service=${encodeURIComponent(currentCat.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#EFECE6] border border-[#151412]/25 hover:border-[#2554E8] hover:text-[#2554E8] text-[#151412] font-mono text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                      <span>INQUIRE NOW</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#282D3B]">
                    {currentCat.coverageLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 2: COMPLETE 6-DIVISION ARCHITECTURAL DIRECTORY        */}
        {/* ========================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#151412]/12">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-2">
                02 {"//"} DIVISION DIRECTORY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black uppercase tracking-tight text-[#151412]">
                All 0{servicesCatalog.length} Service Divisions
              </h2>
            </div>
            <span className="font-mono text-xs text-[#282D3B] uppercase tracking-wider">
              DIRECT ENTRY TO FULL SCOPE & EXECUTION TIMELINES
            </span>
          </div>

          <div className="services-directory-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#151412] border border-[#151412]">
            {servicesCatalog.map((cat) => (
              <Link
                key={cat.id}
                id={cat.id}
                href={`/services/${cat.slug}`}
                className="services-directory-cell group bg-[#EFECE6] hover:bg-[#E4DFD5] p-7 sm:p-8 flex flex-col justify-between transition-colors relative"
              >
                <div>
                  {/* Top Row: Index + Animated Pixel Sprite */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#2554E8] block">
                        DIVISION {cat.number}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#282D3B]/70 flex items-center gap-1.5 mt-1">
                        <Clock size={11} className="text-[#2554E8]" />
                        {cat.turnaroundLabel}
                      </span>
                    </div>

                    <div className="w-11 h-11 bg-[#F4F0EA] border border-[#151412]/15 group-hover:border-[#2554E8] flex items-center justify-center transition-colors shrink-0">
                      <ServicePixelIcon name={cat.iconName} size={26} />
                    </div>
                  </div>

                  {/* Division Title & Concise Tagline */}
                  <h3 className="font-sans font-black text-2xl uppercase tracking-tight text-[#151412] group-hover:text-[#2554E8] transition-colors mb-2.5">
                    {cat.name}
                  </h3>
                  <p className="font-sans text-sm text-[#282D3B] leading-relaxed mb-6">
                    {cat.tagline}
                  </p>

                  {/* Sub-discipline Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {cat.subGroups
                      .filter((g) => g !== "All")
                      .map((group) => (
                        <span
                          key={group}
                          className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#F4F0EA] border border-[#151412]/12 text-[#151412]"
                        >
                          {group}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Bottom Link Strip */}
                <div className="pt-4 border-t border-[#151412]/12 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-widest text-[#151412]">
                  <span>{cat.capabilities.length} CORE CAPABILITIES</span>
                  <span className="inline-flex items-center gap-1.5 text-[#2554E8] group-hover:translate-x-0.5 transition-transform">
                    VIEW PAGE
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
