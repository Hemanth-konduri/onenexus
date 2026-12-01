"use client";

import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowUpRight, X } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

export default function FloatingInquiryBar() {
  const { selectedServices, removeService, clearServices } = useInquiry();
  const router = useRouter();

  // Hide on contact/privacy pages or when no services are selected
  if (
    selectedServices.length === 0 ||
    router.pathname === "/contact" ||
    router.pathname === "/privacy"
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-24 right-6 z-50 max-w-md w-[calc(100vw-3rem)] bg-[#151412] text-[#EFECE6] p-4 sm:p-5 rounded-none border border-[#151412] shadow-[6px_6px_0px_rgba(37,84,232,0.28)]">
      {/* Crisp Pixel Corner Marker */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 w-2 h-2 bg-[#2554E8]"
      />

      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/12">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#2554E8]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-[#EFECE6]">
            SELECTED SCOPE
          </span>
          <span className="px-2 py-0.5 bg-[#2554E8] text-white font-mono text-[10px] font-extrabold">
            {selectedServices.length}
          </span>
        </div>

        <button
          type="button"
          onClick={clearServices}
          className="text-[#EFECE6]/60 hover:text-white font-mono text-[10px] uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
          title="Clear all selections"
        >
          <span>Clear All</span>
          <X size={12} />
        </button>
      </div>

      {/* Selected Items Tags */}
      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto mb-4 pr-1">
        {selectedServices.map((service) => (
          <span
            key={service}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-sans font-semibold text-[#EFECE6] transition-colors"
          >
            <span className="w-1.5 h-1.5 bg-[#2554E8] shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[180px]">{service}</span>
            <button
              type="button"
              onClick={() => removeService(service)}
              aria-label={`Remove ${service}`}
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <X size={12} />
            </button>
          </span>
        ))}
      </div>

      {/* Action Button */}
      <Link
        href="/contact"
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#2554E8] hover:bg-[#EFECE6] hover:text-[#151412] text-white font-mono text-xs font-bold tracking-widest uppercase transition-colors"
      >
        <span>CONTINUE TO ENQUIRY ({selectedServices.length})</span>
        <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}
