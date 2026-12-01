import type { ServiceCategory } from "@/data/servicesCatalog";
import ServiceCategoryIcon from "@/components/ServiceCategoryIcon";

interface NexusVectorOrbProps {
  category: ServiceCategory;
  size?: "hero" | "stage";
}

export default function NexusVectorOrb({
  category,
  size = "hero",
}: NexusVectorOrbProps) {
  const isHero = size === "hero";

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        isHero ? "w-full max-w-[460px] aspect-square mx-auto" : "w-64 h-64 mx-auto"
      }`}
    >
      {/* Outer Ambient Radial Mist */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(37,84,232,0.16) 0%, rgba(37,84,232,0.05) 45%, transparent 72%)",
        }}
      />

      {/* Concentric Orbital Rings */}
      <div className="absolute inset-[6%] rounded-full border border-[#2554E8]/20 animate-ripple-pulse pointer-events-none" />
      <div className="absolute inset-[16%] rounded-full border border-dashed border-[#2554E8]/30 animate-slow-spin pointer-events-none" />
      <div className="absolute inset-[26%] rounded-full border border-[#111827]/12 pointer-events-none" />

      {/* Scroll-Drawn Architectural SVG Wireframe */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="w-full h-full relative z-10 overflow-visible"
        aria-hidden="true"
      >
        {/* Outer octagonal architectural frame */}
        <polygon
          points="160,18 260,60 302,160 260,260 160,302 60,260 18,160 60,60"
          stroke="#2554E8"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          className="vector-draw-path"
        />

        {/* Inner rotated diamond wireframe */}
        <rect
          x="74"
          y="74"
          width="172"
          height="172"
          transform="rotate(45 160 160)"
          stroke="#2554E8"
          strokeWidth="2"
          strokeOpacity="0.7"
          className="vector-draw-path"
        />

        {/* Animated dashed data connectors to cardinal nodes */}
        <line
          x1="160"
          y1="18"
          x2="160"
          y2="92"
          stroke="#2554E8"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <line
          x1="302"
          y1="160"
          x2="228"
          y2="160"
          stroke="#2554E8"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <line
          x1="160"
          y1="302"
          x2="160"
          y2="228"
          stroke="#2554E8"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <line
          x1="18"
          y1="160"
          x2="92"
          y2="160"
          stroke="#2554E8"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />

        {/* Cardinal node dots */}
        <circle cx="160" cy="18" r="5" fill="#2554E8" />
        <circle cx="302" cy="160" r="5" fill="#2554E8" />
        <circle cx="160" cy="302" r="5" fill="#2554E8" />
        <circle cx="18" cy="160" r="5" fill="#2554E8" />
      </svg>

      {/* Center Interactive Core Hub */}
      <div className="absolute z-20 flex flex-col items-center justify-center text-center bg-[#111827] text-white border border-[#2554E8] shadow-[0_0_50px_rgba(37,84,232,0.3)] w-36 h-36 sm:w-44 sm:h-44 rounded-full p-4">
        <div className="w-9 h-9 bg-[#2554E8] text-white flex items-center justify-center mb-2">
          <ServiceCategoryIcon name={category.iconName} size={18} />
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#93B4FF]">
          DIV {category.number}
        </span>
        <span className="font-mono text-3xl sm:text-4xl font-black text-white leading-none mt-0.5">
          {category.capabilities?.length ?? 4}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mt-1">
          CAPABILITIES
        </span>
      </div>

      {/* Floating Corner Badges */}
      {isHero && (
        <>
          <div className="hidden sm:flex absolute top-8 left-0 z-20 px-3 py-1.5 bg-white border border-black/15 shadow-lg items-center gap-2 font-mono text-[10px] font-bold uppercase text-[#111827]">
            <span className="w-2 h-2 bg-[#2554E8] animate-pulse" />
            <span>{category.turnaroundLabel}</span>
          </div>
          <div className="hidden sm:flex absolute bottom-8 right-0 z-20 px-3 py-1.5 bg-[#111827] border border-[#2554E8]/60 shadow-lg items-center gap-2 font-mono text-[10px] font-bold uppercase text-white">
            <span className="w-2 h-2 bg-emerald-400 animate-pulse" />
            <span>{category.coverageLabel}</span>
          </div>
        </>
      )}
    </div>
  );
}

