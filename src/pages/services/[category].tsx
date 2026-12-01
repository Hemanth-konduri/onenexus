import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import CustomCursor from "@/components/CustomCursor";
import ServicePixelIcon from "@/components/pixel/ServicePixelIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  getAdjacentCategories,
  getCategoryBySlug,
  servicesCatalog,
  type ServiceCategory,
} from "@/data/servicesCatalog";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface CategoryPageProps {
  category: ServiceCategory;
  prevCategory: ServiceCategory;
  nextCategory: ServiceCategory;
}

export default function ServiceCategoryPage({
  category,
  prevCategory,
  nextCategory,
}: CategoryPageProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    setActiveWorkflowStep(0);
    const page = pageRef.current;
    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: page,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.2,
              },
            }
          );
        }

        gsap.fromTo(
          ".cat-hero-reveal",
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          ".capability-cell",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".capabilities-matrix",
              start: "top 86%",
              once: true,
            },
          }
        );
      }, page);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [category.slug]);

  const activeStage =
    category.workflowSteps[activeWorkflowStep] ?? category.workflowSteps[0];
  const focusGroups = category.subGroups.filter((group) => group !== "All");

  return (
    <>
      <Head>
        <title>{`${category.name} — OneNexus | Digital Growth Partner`}</title>
        <meta
          name="description"
          content={`${category.name}: ${category.description}`}
        />
      </Head>

      <div
        ref={pageRef}
        className="min-h-screen bg-[#EFECE6] text-[#151412] selection:bg-[#2554E8] selection:text-white"
      >
        <CustomCursor />
        <Navbar />

        {/* Crisp 2px Scroll Progress Hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#2554E8] origin-left z-50 pointer-events-none"
          style={{ transform: "scaleX(0)" }}
        />

        <main className="relative pt-20">
          {/* ========================================================= */}
          {/* DIVISION HERO DOSSIER                                     */}
          {/* ========================================================= */}
          <section className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 border-b border-[#151412]/15 bg-[#EFECE6] overflow-hidden">
            {/* Architectural Vertical Guide Lines */}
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

            <div className="max-w-[1440px] mx-auto relative z-10">
              {/* Top Navigation & Quick Division Switcher */}
              <div className="cat-hero-reveal flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#151412]/12 mb-10">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#151412] hover:text-[#2554E8] font-bold transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>ALL SERVICES</span>
                </Link>

                <nav
                  aria-label="Service Divisions"
                  className="flex flex-wrap items-center gap-1"
                >
                  {servicesCatalog.map((item) => {
                    const isCurrent = item.slug === category.slug;
                    return (
                      <Link
                        key={item.id}
                        href={`/services/${item.slug}`}
                        className={`px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                          isCurrent
                            ? "bg-[#151412] text-[#EFECE6] border-[#151412]"
                            : "bg-[#F4F0EA] text-[#282D3B] border-[#151412]/12 hover:border-[#2554E8] hover:text-[#2554E8]"
                        }`}
                      >
                        {item.number} · {item.shortName}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Editorial Hero Title + Pixel Lockup */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
                <div className="lg:col-span-9">
                  <div className="cat-hero-reveal flex items-center gap-4 mb-6">
                    <div className="relative w-14 h-14 bg-[#F4F0EA] border border-[#151412]/20 flex items-center justify-center shrink-0">
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -left-0.5 w-2 h-2 bg-[#2554E8]"
                      />
                      <ServicePixelIcon name={category.iconName} size={34} />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block">
                        {category.eyebrow}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#282D3B]">
                        ONENEXUS // {category.name.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <h1 className="cat-hero-reveal text-4xl sm:text-6xl lg:text-[74px] font-sans font-black tracking-tighter uppercase leading-[0.9] text-[#151412] mb-6">
                    {category.headline}{" "}
                    <span className="text-[#2554E8] block sm:inline">
                      {category.headlineAccent}
                    </span>
                  </h1>

                  <p className="cat-hero-reveal font-sans text-base sm:text-xl text-[#282D3B] leading-relaxed max-w-3xl">
                    {category.description}
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-3 cat-hero-reveal flex flex-col gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(category.name)}`}
                    className="w-full inline-flex items-center justify-between gap-2 px-6 py-4 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-[#2554E8] group-hover:bg-white transition-colors"
                      />
                      <span>REQUEST {category.shortName.toUpperCase()}</span>
                    </span>
                    <ArrowUpRight size={15} />
                  </Link>

                  <a
                    href={getWhatsAppUrl(
                      `Hello OneNexus team, I would like to discuss ${category.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2 px-6 py-3.5 bg-[#F4F0EA] border border-[#151412]/25 hover:border-[#2554E8] hover:text-[#2554E8] text-[#151412] font-mono text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    <span>WHATSAPP DESK</span>
                    <MessageSquare size={14} />
                  </a>
                </div>
              </div>

              {/* Specification Ledger Bar */}
              <div className="cat-hero-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#151412]/15 border border-[#151412]/20">
                <div className="bg-[#F4F0EA] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B]/70 block mb-1.5">
                    TYPICAL TURNAROUND
                  </span>
                  <span className="font-sans font-black text-base sm:text-lg text-[#151412]">
                    {category.turnaroundLabel}
                  </span>
                </div>

                <div className="bg-[#F4F0EA] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B]/70 block mb-1.5">
                    COVERAGE
                  </span>
                  <span className="font-sans font-black text-base sm:text-lg text-[#151412]">
                    {category.coverageLabel}
                  </span>
                </div>

                <div className="bg-[#F4F0EA] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B]/70 block mb-1.5">
                    STANDARD TARGET
                  </span>
                  <span className="font-sans font-black text-base sm:text-lg text-[#2554E8]">
                    {category.heroMetric} {category.heroMetricLabel}
                  </span>
                </div>

                <div className="bg-[#F4F0EA] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B]/70 block mb-1.5">
                    BUILT FOR
                  </span>
                  <span className="font-sans font-bold text-sm text-[#151412] leading-snug block">
                    {category.idealFor}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 01 // STRATEGIC CONTEXT & FOCUS TRACKS                     */}
          {/* ========================================================= */}
          <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#F4F0EA] border-b border-[#151412]/15">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-3">
                  01 {"//"} STRATEGIC CONTEXT
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-black uppercase tracking-tight text-[#151412] mb-6 leading-[0.95]">
                  Why {category.shortName} Execution Breaks Without Accountability
                </h2>
                <p className="font-sans text-base sm:text-lg text-[#282D3B] leading-relaxed mb-8">
                  {category.aboutContent}
                </p>

                <div className="p-6 bg-[#EFECE6] border border-[#151412]/15 border-l-4 border-l-[#2554E8]">
                  <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#2554E8] block mb-2">
                    ONENEXUS DELIVERY STANDARD
                  </span>
                  <p className="font-sans text-sm text-[#151412] leading-relaxed">
                    Direct specialist handling from intake through handover — fixed
                    milestone reviews, clear written scope, and production source files
                    delivered cleanly without agency hand-offs.
                  </p>
                </div>
              </div>

              {/* Right Column: Disciplines Index */}
              <div className="lg:col-span-5 border border-[#151412] bg-[#EFECE6]">
                <div className="px-6 py-4 bg-[#151412] text-[#EFECE6] flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">
                    FOCUS AREAS ({focusGroups.length})
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 bg-[#2554E8]"
                  />
                </div>

                <div className="divide-y divide-[#151412]/12">
                  {focusGroups.map((group, idx) => (
                    <div
                      key={group}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-extrabold text-[#2554E8]">
                          0{idx + 1}
                        </span>
                        <span className="font-sans font-black text-base uppercase tracking-tight text-[#151412]">
                          {group}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-[#151412]/30"
                      />
                    </div>
                  ))}
                </div>

                <div className="px-6 py-5 bg-[#E4DFD5] border-t border-[#151412]/15 flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#282D3B]">
                    INCLUDED PILLARS
                  </span>
                  <span className="font-mono text-2xl font-black text-[#151412]">
                    0{category.capabilities.length}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 02 // DELIVERABLE MATRIX                                  */}
          {/* ========================================================= */}
          <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#151412] text-[#EFECE6] border-b border-white/10">
            <div className="max-w-[1440px] mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15 mb-12">
                <div>
                  <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#9DB4F5] block mb-3">
                    02 {"//"} TANGIBLE DELIVERABLES
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-sans font-black uppercase tracking-tight text-[#EFECE6] leading-[0.95]">
                    What You Get In {category.name}
                  </h2>
                </div>
                <p className="font-sans text-sm sm:text-base text-[#EFECE6]/70 max-w-md leading-relaxed">
                  Concrete, production-ready artifacts engineered for commercial use —
                  request any individual capability or combine them as a single launch scope.
                </p>
              </div>

              <div className="capabilities-matrix grid grid-cols-1 md:grid-cols-2 gap-px bg-white/15 border border-white/15">
                {category.capabilities.map((cap, idx) => (
                  <div
                    key={cap.id}
                    className="capability-cell relative bg-[#151412] p-7 sm:p-10 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-widest text-[#9DB4F5]">
                          <span className="w-2 h-2 bg-[#2554E8]" />
                          CAPABILITY 0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                          {cap.deliverables.length} DELIVERABLES
                        </span>
                      </div>

                      <h3 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
                        {cap.name}
                      </h3>

                      <p className="font-sans text-sm sm:text-base text-[#EFECE6]/70 leading-relaxed mb-7">
                        {cap.shortDesc}
                      </p>

                      <div className="pt-5 border-t border-white/10 mb-7">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 block mb-3">
                          SHIPPED ARTIFACTS
                        </span>
                        <ul className="space-y-2.5">
                          {cap.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 font-mono text-xs text-[#EFECE6]/90"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 bg-[#2554E8] mt-1.5 shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          `${category.name} — ${cap.name}`
                        )}`}
                        className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#9DB4F5] hover:text-white transition-colors"
                      >
                        <span>REQUEST THIS CAPABILITY</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 03 // INTERACTIVE EXECUTION PROTOCOL                      */}
          {/* ========================================================= */}
          <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EFECE6]">
            <div className="max-w-[1440px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#151412]/15 mb-10">
                <div>
                  <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-2">
                    03 {"//"} EXECUTION PROTOCOL
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-sans font-black uppercase tracking-tight text-[#151412]">
                    How We Deliver {category.shortName}
                  </h2>
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#282D3B]">
                  STAGE {activeStage.step} OF 0{category.workflowSteps.length}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#151412] border border-[#151412]">
                {/* Stage Selector Column */}
                <div
                  role="tablist"
                  aria-label="Execution Protocol Stages"
                  className="lg:col-span-5 bg-[#F4F0EA] divide-y divide-[#151412]/12"
                >
                  {category.workflowSteps.map((wf, idx) => {
                    const isActive = activeWorkflowStep === idx;
                    return (
                      <button
                        key={wf.step}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveWorkflowStep(idx)}
                        className={`w-full p-5 sm:p-6 text-left transition-colors cursor-pointer relative flex items-center justify-between gap-4 ${
                          isActive
                            ? "bg-[#151412] text-[#EFECE6]"
                            : "bg-[#F4F0EA] text-[#151412] hover:bg-[#E4DFD5]"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 bottom-0 w-1 bg-[#2554E8]"
                          />
                        )}
                        <div className="flex items-center gap-4">
                          <span
                            className={`font-mono text-xs font-extrabold ${
                              isActive ? "text-[#9DB4F5]" : "text-[#2554E8]"
                            }`}
                          >
                            {wf.step}
                          </span>
                          <span className="font-sans font-black text-base sm:text-lg uppercase tracking-tight">
                            {wf.title}
                          </span>
                        </div>
                        <ArrowRight
                          size={15}
                          className={
                            isActive ? "text-[#2554E8]" : "text-[#151412]/30"
                          }
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Detail Panel */}
                <div
                  role="tabpanel"
                  className="lg:col-span-7 bg-[#EFECE6] p-7 sm:p-11 flex flex-col justify-between"
                >
                  <div>
                    {/* Pixel Progress Blocks */}
                    <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#151412]/12 mb-8">
                      <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8]">
                        STAGE {activeStage.step} BRIEFING
                      </span>

                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {category.workflowSteps.map((step, idx) => (
                          <span
                            key={step.step}
                            className={`h-2 w-6 transition-colors ${
                              idx <= activeWorkflowStep
                                ? "bg-[#2554E8]"
                                : "bg-[#151412]/15"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-sans font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#151412] mb-4">
                      {activeStage.title}
                    </h3>

                    <p className="font-sans text-base sm:text-lg text-[#282D3B] leading-relaxed mb-10">
                      {activeStage.description}
                    </p>
                  </div>

                  {/* Prev / Next Stage Stepper */}
                  <div className="pt-5 border-t border-[#151412]/12 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={activeWorkflowStep === 0}
                      onClick={() =>
                        setActiveWorkflowStep((prev) => Math.max(0, prev - 1))
                      }
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#151412] disabled:opacity-30 hover:text-[#2554E8] transition-colors cursor-pointer disabled:cursor-default"
                    >
                      <ArrowLeft size={14} />
                      <span>PREV STAGE</span>
                    </button>

                    <button
                      type="button"
                      disabled={
                        activeWorkflowStep === category.workflowSteps.length - 1
                      }
                      onClick={() =>
                        setActiveWorkflowStep((prev) =>
                          Math.min(category.workflowSteps.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#151412] disabled:opacity-30 hover:text-[#2554E8] transition-colors cursor-pointer disabled:cursor-default"
                    >
                      <span>NEXT STAGE</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* ADJACENT DIVISIONS DIRECTORY STRIP                         */}
          {/* ========================================================= */}
          <section className="bg-[#E4DFD5] border-t border-[#151412]/15">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#151412]/15">
              <Link
                href={`/services/${prevCategory.slug}`}
                className="p-7 sm:p-9 hover:bg-[#EFECE6] transition-colors group flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] flex items-center gap-1.5 mb-2">
                  <ArrowLeft size={12} />
                  PREVIOUS DIVISION
                </span>
                <span className="font-sans font-black text-xl uppercase tracking-tight text-[#151412] group-hover:text-[#2554E8] transition-colors">
                  {prevCategory.number} · {prevCategory.name}
                </span>
              </Link>

              <Link
                href="/services"
                className="p-7 sm:p-9 hover:bg-[#EFECE6] transition-colors group flex flex-col justify-between md:items-center md:text-center"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2554E8] mb-2">
                  MASTER INDEX
                </span>
                <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#151412] inline-flex items-center gap-1.5">
                  ALL 0{servicesCatalog.length} DIVISIONS
                  <ArrowUpRight size={14} />
                </span>
              </Link>

              <Link
                href={`/services/${nextCategory.slug}`}
                className="p-7 sm:p-9 hover:bg-[#EFECE6] transition-colors group flex flex-col justify-between md:items-end md:text-right"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] flex items-center md:justify-end gap-1.5 mb-2">
                  NEXT DIVISION
                  <ArrowRight size={12} />
                </span>
                <span className="font-sans font-black text-xl uppercase tracking-tight text-[#151412] group-hover:text-[#2554E8] transition-colors">
                  {nextCategory.number} · {nextCategory.name}
                </span>
              </Link>
            </div>
          </section>

          <CTASection />
          <Footer />
        </main>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = servicesCatalog.map((category) => ({
    params: {
      category: category.slug,
    },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({
  params,
}) => {
  const categorySlug = params?.category as string;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return { notFound: true };
  }

  const { prev, next } = getAdjacentCategories(categorySlug);

  return {
    props: {
      category,
      prevCategory: prev,
      nextCategory: next,
    },
  };
};
