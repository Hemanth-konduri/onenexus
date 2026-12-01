import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Cpu, ShieldCheck } from "lucide-react";
import type { ServiceCategory } from "@/data/servicesCatalog";
import ServiceCategoryIcon from "@/components/ServiceCategoryIcon";

interface DivisionBentoUIProps {
  category: ServiceCategory;
  onSelectSubGroup?: (subGroup: string) => void;
}

export default function DivisionBentoUI({
  category,
  onSelectSubGroup,
}: DivisionBentoUIProps) {
  const subGroups = category.subGroups.filter((g) => g !== "All");
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* CARD 1: ANIMATED PIPELINE NODE DIAGRAM */}
      <div className="bento-card p-7 sm:p-9 bg-[#111827] text-white border border-[#2554E8]/45 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-12 -top-12 w-52 h-52 bg-[#2554E8]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#93B4FF]">
              01 // ARCHITECTURE PIPELINE
            </span>
            <span className="px-2.5 py-1 bg-white/5 border border-white/15 font-mono text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              SLA &lt;24H ACTIVE
            </span>
          </div>

          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
            Direct Partner Execution
          </h3>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed mb-8">
            Zero junior hand-offs. Every {category.shortName} request flows straight from discovery into senior execution.
          </p>

          {/* Animated SVG Flow Mockup */}
          <div className="p-5 bg-black/40 border border-white/10 relative">
            <div className="grid grid-cols-3 items-center gap-2 relative z-10">
              <div className="p-3 bg-white/[0.04] border border-white/15 text-center">
                <span className="font-mono text-[9px] text-neutral-400 uppercase block mb-1">
                  INPUT
                </span>
                <span className="font-mono text-xs font-bold text-white uppercase">
                  BRIEF
                </span>
              </div>

              <div className="p-3.5 bg-[#2554E8] border border-[#93B4FF]/40 text-center shadow-[0_0_25px_rgba(37,84,232,0.5)]">
                <ServiceCategoryIcon
                  name={category.iconName}
                  size={16}
                  className="mx-auto mb-1 text-white"
                />
                <span className="font-mono text-[10px] font-black text-white uppercase block">
                  DIV {category.number}
                </span>
              </div>

              <div className="p-3 bg-white/[0.04] border border-emerald-500/40 text-center">
                <span className="font-mono text-[9px] text-emerald-400 uppercase block mb-1">
                  OUTPUT
                </span>
                <span className="font-mono text-xs font-bold text-white uppercase">
                  DELIVERED
                </span>
              </div>
            </div>

            {/* Animated dashed SVG connector behind nodes */}
            <svg
              viewBox="0 0 400 20"
              className="w-full h-5 mt-3 overflow-visible"
              aria-hidden="true"
            >
              <line
                x1="20"
                y1="10"
                x2="380"
                y2="10"
                stroke="#2554E8"
                strokeWidth="2"
                className="animate-dash-flow"
              />
              <circle cx="20" cy="10" r="4" fill="#93B4FF" />
              <circle cx="200" cy="10" r="5" fill="#2554E8" />
              <circle cx="380" cy="10" r="4" fill="#34D399" />
            </svg>

            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-neutral-400 uppercase">
              <span>Audit</span>
              <span className="text-[#93B4FF] font-bold">
                {category.turnaroundLabel}
              </span>
              <span className="text-emerald-400">Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2: INTERACTIVE SUB-DIVISION NODE MAP */}
      <div className="bento-card p-7 sm:p-9 bg-[#111827] text-white border border-[#2554E8]/45 relative overflow-hidden shadow-2xl">
        <div className="absolute -left-10 -bottom-10 w-52 h-52 bg-[#2554E8]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#93B4FF]">
              02 // MODULAR ARCHITECTURE
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-neutral-400">
              {subGroups.length} CLUSTERS
            </span>
          </div>

          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
            Pick Individual or Bundled
          </h3>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed mb-6">
            Click any module cluster below to jump directly to those capabilities inside {category.name}.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {subGroups.map((group, idx) => {
              const count =
                category.capabilities?.filter((c) => c.name.toLowerCase().includes(group.toLowerCase())).length ||
                Math.max(1, Math.floor((category.capabilities?.length || 4) / Math.max(1, subGroups.length)));
              const isSelected = activeNodeIndex === idx;

              return (
                <motion.button
                  key={group}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setActiveNodeIndex(idx);
                    onSelectSubGroup?.(group);
                  }}
                  className={`p-3.5 text-left border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? "bg-[#2554E8] border-[#93B4FF]/50 text-white"
                      : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-neutral-200"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] uppercase tracking-widest opacity-80 block">
                      MODULE 0{idx + 1}
                    </span>
                    <span className="font-sans font-bold text-xs sm:text-sm truncate block">
                      {group}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-black/30 font-mono text-[10px] font-black shrink-0">
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CARD 3: LIVE TELEMETRY & OUTPUT BENCHMARKS */}
      <div className="bento-card p-7 sm:p-9 bg-[#111827] text-white border border-[#2554E8]/45 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#93B4FF]">
              03 // REAL-TIME BENCHMARKS
            </span>
            <Cpu size={16} className="text-[#2554E8]" />
          </div>

          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-6">
            Engineered for Velocity
          </h3>

          <div className="space-y-4">
            {[
              { label: "Direct Senior Execution", pct: 100, tag: "0% Outsourcing" },
              { label: "Transparent Itemized Scope", pct: 100, tag: "Zero Lock-In" },
              { label: "Pan-India & Remote Readiness", pct: 98, tag: category.coverageLabel },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-neutral-200 font-bold uppercase">
                    {bar.label}
                  </span>
                  <span className="text-[#93B4FF] font-bold">{bar.tag}</span>
                </div>
                <div className="h-2 w-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: bar.pct / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full bg-[#2554E8] origin-left"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CARD 4: ONENEXUS VS TRADITIONAL AGENCIES */}
      <div className="bento-card p-7 sm:p-9 bg-[#111827] text-white border border-[#2554E8]/45 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#93B4FF]">
              04 // THE ONENEXUS EDGE
            </span>
            <ShieldCheck size={16} className="text-emerald-400" />
          </div>

          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-5">
            Why Founders Switch to Us
          </h3>

          <div className="divide-y divide-white/10 border border-white/10 bg-black/30">
            {[
              {
                title: "Itemized Scope Clarity",
                desc: "Select 1 service or combine 10+ across divisions with zero forced retainers.",
              },
              {
                title: "Unified Cross-Division Team",
                desc: "Your legal setup, brand design, website, and AI tools stay aligned under one roof.",
              },
              {
                title: "Fast Turnaround & WhatsApp SLA",
                desc: "Direct updates on WhatsApp and email with milestone accountability.",
              },
            ].map((row) => (
              <div key={row.title} className="p-4 flex items-start gap-3">
                <CheckCircle2
                  size={16}
                  className="text-[#2554E8] shrink-0 mt-0.5"
                />
                <div>
                  <span className="font-sans font-bold text-sm text-white block">
                    {row.title}
                  </span>
                  <span className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {row.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
