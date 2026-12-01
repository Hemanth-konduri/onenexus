"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { servicesCatalog } from "@/data/servicesCatalog";
import ServicePixelIcon from "@/components/pixel/ServicePixelIcon";

const HEADER_PIXEL_CLUSTER = [
  "00110010",
  "01101100",
  "11011011",
  "00110101",
  "10101010",
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const container = sectionRef.current?.querySelector(
        ".services-card-container"
      );
      if (container) {
        gsap.fromTo(
          container,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 w-full bg-[#EFECE6] text-[#111827] overflow-hidden border-t border-black/[0.08] px-4 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36"
    >
      {/* Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none z-0 flex justify-between max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="h-full border-r border-black/[0.05] first:border-l first:border-black/[0.05]"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1700px] mx-auto">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-black/[0.08] mb-8 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#2554E8] rounded-none" />
            <span className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase font-bold text-[#111827]">
              OUR SERVICES
            </span>
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
            [ 0{servicesCatalog.length} CORE SERVICE CATEGORIES ]
          </span>
        </div>

        {/* Big Typography Heading + Decorative Pixel Matrix Cluster */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="text-5xl sm:text-7xl lg:text-[110px] xl:text-[140px] font-black tracking-tighter leading-[0.88] text-[#111827] select-none uppercase">
            OUR CAPABILITIES
          </h2>

          {/* Crisp Pixel Matrix Motif matching OneNexus Pixel Theme */}
          <div
            aria-hidden="true"
            className="hidden sm:grid grid-cols-8 gap-1.5 shrink-0 pb-2 opacity-85"
          >
            {HEADER_PIXEL_CLUSTER.map((row, rIdx) =>
              [...row].map((cell, cIdx) => {
                const isBlue = (rIdx + cIdx) % 3 === 0;
                const isInk = cell === "1";
                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    className={`w-2.5 h-2.5 block ${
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
        </div>

        {/* Outer Box Container with smooth onMouseLeave reset */}
        <div className="relative w-full">
          <div
            onMouseLeave={() => setActiveId(null)}
            className="services-card-container w-full min-h-[680px] lg:h-[70vh] lg:max-h-[760px] bg-[#F4F0EA] border border-black/10 rounded-none overflow-hidden flex flex-col lg:flex-row shadow-sm"
          >
            {servicesCatalog.map((cat, idx) => {
              const isHovered = activeId === cat.id;
              const isAnyHovered = activeId !== null;

              let flexStyle = 1;
              if (isAnyHovered) {
                flexStyle = isHovered ? 3.8 : 0.6;
              }

              const featuredItems = cat.capabilities;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveId(cat.id)}
                  onClick={() => setActiveId(cat.id)}
                  style={{
                    flexGrow: flexStyle,
                    flexShrink: flexStyle,
                  }}
                  className={`min-w-0 relative cursor-pointer overflow-hidden transition-[flex-grow,flex-shrink,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered ? "bg-[#E4DFD5]" : "bg-[#F4F0EA]"
                  } ${
                    idx !== servicesCatalog.length - 1
                      ? "border-b lg:border-b-0 lg:border-r border-black/[0.12]"
                      : ""
                  }`}
                >
                  {/* COLLAPSED / RESTING VIEW */}
                  <div
                    className={`absolute inset-0 p-5 sm:p-7 flex lg:flex-col justify-between items-center lg:items-start h-full w-full transition-all duration-300 ${
                      isHovered
                        ? "opacity-0 pointer-events-none scale-95 delay-0"
                        : "opacity-100 pointer-events-auto scale-100 delay-200"
                    }`}
                  >
                    {/* Top Pixel Sprite Indicator */}
                    <div className="hidden lg:flex items-center justify-center p-1.5 bg-[#EFECE6] border border-black/10">
                      <ServicePixelIcon name={cat.iconName} size={28} />
                    </div>

                    <div className="lg:mt-auto flex lg:flex-col items-center lg:items-start justify-between w-full lg:w-auto gap-3">
                      {/* Vertical Title for Desktop */}
                      <div className="hidden lg:block mb-6 [writing-mode:vertical-lr] rotate-180 font-sans font-black text-xl xl:text-2xl text-[#111827] tracking-tight select-none uppercase whitespace-nowrap">
                        {cat.name}
                      </div>

                      {/* Horizontal Title + Pixel Sprite for Mobile */}
                      <div className="lg:hidden flex items-center gap-3 min-w-0">
                        <div className="p-1 bg-[#EFECE6] border border-black/10 shrink-0">
                          <ServicePixelIcon name={cat.iconName} size={24} />
                        </div>
                        <span className="font-sans font-black text-lg text-[#111827] uppercase truncate">
                          {cat.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-sm font-extrabold text-[#2554E8] shrink-0">
                        <span>{cat.number}</span>
                        <span className="text-[10px] text-neutral-500">
                          ({cat.capabilities.length})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* EXPANDED VIEW */}
                  <div
                    className={`absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full w-full overflow-hidden transition-all ${
                      isHovered
                        ? "opacity-100 pointer-events-auto translate-y-0 duration-400 delay-150"
                        : "opacity-0 pointer-events-none translate-y-2 duration-150 delay-0"
                    }`}
                  >
                    <div className="min-w-0">
                      {/* Title Header + Animated Pixel Emblem */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="p-1.5 bg-[#EFECE6] border border-black/10 shrink-0">
                            <ServicePixelIcon name={cat.iconName} size={36} />
                          </div>
                          <div className="flex items-baseline gap-2.5 min-w-0">
                            <span className="font-mono text-base font-bold text-[#2554E8] shrink-0">
                              {cat.number}
                            </span>
                            <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#111827] tracking-tight uppercase leading-tight truncate">
                              {cat.name}
                            </h3>
                          </div>
                        </div>

                        <span className="font-mono text-[10px] font-extrabold px-2 py-0.5 bg-[#111827] text-white uppercase shrink-0">
                          {cat.capabilities.length} CAPABILITIES
                        </span>
                      </div>

                      <p className="font-sans text-xs sm:text-sm text-[#475569] mb-5 leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>

                      {/* Featured Sub-services List (No Select Button) */}
                      <div className="border-t border-black/10">
                        {featuredItems.map((item) => (
                          <Link
                            key={item.id}
                            href={`/services/${cat.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="group py-2.5 sm:py-3 border-b border-black/10 flex items-center justify-between cursor-pointer transition-colors duration-200"
                          >
                            <span className="font-sans font-bold text-xs sm:text-sm transition-all duration-300 flex items-center gap-2.5 truncate pr-2 text-[#111827] group-hover:text-[#2554E8] group-hover:translate-x-1">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 bg-[#151412]/30 group-hover:bg-[#2554E8] transition-colors shrink-0"
                              />
                              <span className="truncate">{item.name}</span>
                            </span>

                            <ArrowUpRight
                              size={15}
                              className="transition-all duration-300 shrink-0 text-neutral-500 group-hover:text-[#2554E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Footer Link to Full Category Page */}
                    <div className="pt-4 mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-black/10">
                      <span className="font-mono text-[11px] text-neutral-600 uppercase tracking-widest font-semibold">
                        {cat.turnaroundLabel}
                      </span>

                      <Link
                        href={`/services/${cat.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111827] hover:bg-[#2554E8] text-white font-mono text-[11px] font-bold uppercase tracking-widest transition-colors"
                      >
                        <span>EXPLORE CATEGORY</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
