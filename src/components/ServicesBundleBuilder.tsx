"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const ENGAGEMENT_TRACKS = [
  {
    code: "TRACK 01",
    name: "Single Capability",
    subtitle: "TARGETED SCOPE BUILD",
    desc: "Engage OneNexus for one clearly scoped mandate — company incorporation, brand identity overhaul, website build, or custom AI automation.",
    scopeParam: "Modular Capability",
    featured: false,
    deliverables: [
      "Single or dual specialist discipline",
      "Fixed milestone schedule & clear fee structure",
      "Fast turnaround with direct partner review",
      "Clean handover of all source files & filings",
    ],
    cta: "REQUEST SINGLE CAPABILITY",
  },
  {
    code: "TRACK 02",
    name: "Complete Growth Engine",
    subtitle: "END-TO-END LAUNCH ARCHITECTURE",
    desc: "Unite legal foundation, visual brand system, Next.js web presence, social growth, and AI workflows under one integrated roadmap.",
    scopeParam: "Complete Growth Engine",
    featured: true,
    deliverables: [
      "Entity incorporation & trademark protection",
      "Complete brand guidelines & marketing stationery",
      "Custom high-converting Next.js website & GBP setup",
      "Monthly social content & AI operational workflows",
    ],
    cta: "LAUNCH COMPLETE ENGINE",
  },
] as const;

export default function ServicesBundleBuilder() {
  return (
    <section className="relative z-10 w-full bg-[#E4DFD5] text-[#151412] overflow-hidden border-t border-[#151412]/15 py-20 sm:py-28">
      {/* Architectural Vertical Column Guides */}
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
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#151412]/12 mb-12">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#2554E8] rounded-none" />
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
              ENGAGEMENT ARCHITECTURE
            </span>
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
            [ MODULAR OR INTEGRATED ]
          </span>
        </div>

        {/* Section Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tighter leading-[0.92] text-[#151412] uppercase">
              Start With One Division{" "}
              <span className="text-[#2554E8] block sm:inline">
                Or Build The Whole System.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed">
              Every partnership starts with plain scope and clear deliverables across
              India — zero bloated retainers or mandatory bundles.
            </p>
          </div>
        </div>

        {/* 2-Column Hairline Spec Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#151412] border border-[#151412]">
          {ENGAGEMENT_TRACKS.map((track) => {
            const isDark = track.featured;
            return (
              <div
                key={track.code}
                className={`relative p-8 sm:p-11 flex flex-col justify-between ${
                  isDark
                    ? "bg-[#151412] text-[#EFECE6]"
                    : "bg-[#EFECE6] text-[#151412]"
                }`}
              >
                {/* Pixel Corner Accent on Integrated Track */}
                {isDark && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 w-2.5 h-2.5 bg-[#2554E8]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#2554E8]"
                    />
                  </>
                )}

                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-current/12 mb-7">
                    <span
                      className={`font-mono text-xs font-extrabold uppercase tracking-[0.2em] ${
                        isDark ? "text-[#9DB4F5]" : "text-[#2554E8]"
                      }`}
                    >
                      {track.code} {"//"} {track.subtitle}
                    </span>

                    {isDark && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#2554E8] text-white">
                        FULL STACK
                      </span>
                    )}
                  </div>

                  <h3 className="font-sans font-black text-3xl sm:text-4xl uppercase tracking-tight mb-4">
                    {track.name}
                  </h3>

                  <p
                    className={`font-sans text-sm sm:text-base leading-relaxed mb-8 ${
                      isDark ? "text-[#EFECE6]/75" : "text-[#282D3B]"
                    }`}
                  >
                    {track.desc}
                  </p>

                  <div className="pt-6 border-t border-current/12 mb-9">
                    <span
                      className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] block mb-4 ${
                        isDark ? "text-[#EFECE6]/55" : "text-[#282D3B]/70"
                      }`}
                    >
                      SCOPE STRUCTURE
                    </span>
                    <ul className="space-y-3">
                      {track.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 font-sans text-sm font-semibold"
                        >
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 bg-[#2554E8] mt-1.5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(track.scopeParam)}`}
                    className={`flex-1 min-w-[220px] py-4 px-5 font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2.5 group ${
                      isDark
                        ? "bg-[#2554E8] hover:bg-[#EFECE6] hover:text-[#151412] text-white"
                        : "bg-[#151412] hover:bg-[#2554E8] text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 transition-colors ${
                        isDark
                          ? "bg-white group-hover:bg-[#151412]"
                          : "bg-[#2554E8] group-hover:bg-white"
                      }`}
                    />
                    <span>{track.cta}</span>
                    <ArrowUpRight size={15} />
                  </Link>

                  <a
                    href={getWhatsAppUrl(
                      `Hello OneNexus team, I would like to discuss ${track.name} options.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-4 px-5 border font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2 ${
                      isDark
                        ? "border-white/20 text-[#EFECE6] hover:border-[#2554E8] hover:text-[#9DB4F5]"
                        : "border-[#151412]/25 text-[#151412] hover:border-[#2554E8] hover:text-[#2554E8]"
                    }`}
                  >
                    <MessageSquare size={14} />
                    <span>WHATSAPP</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Editorial Footnote Bar */}
        <div className="mt-8 pt-6 border-t border-[#151412]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-[#282D3B]">
          <span>
            SERVING SMALL BUSINESSES, ASPIRING ENTREPRENEURS & WOMEN FOUNDERS ACROSS INDIA
          </span>
          <span className="font-bold text-[#151412]">ONENEXUSDIGI.COM</span>
        </div>
      </div>
    </section>
  );
}
