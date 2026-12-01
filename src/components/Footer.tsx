"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { servicesCatalog } from "@/data/servicesCatalog";

// Stepped pixel skyline silhouette bridging the cream page above into the ink footer
const PIXEL_STEP_PATTERN = [
  1, 2, 1, 3, 2, 1, 2, 4, 2, 1, 3, 2, 1, 2, 3, 1, 2, 4, 3, 1, 2, 1, 3, 2,
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#151412] text-white overflow-hidden selection:bg-[#2554E8] selection:text-white">
      {/* Crisp Pixel Transition Crest from #EFECE6 Cream into #151412 Ink */}
      <div
        aria-hidden="true"
        className="w-full bg-[#EFECE6] grid grid-cols-12 sm:grid-cols-24 items-end h-8 sm:h-10 overflow-hidden"
      >
        {PIXEL_STEP_PATTERN.map((h, i) => (
          <div
            key={i}
            className={`w-full ${
              i >= 12 ? "hidden sm:block" : "block"
            } ${i % 5 === 0 ? "bg-[#2554E8]" : "bg-[#151412]"}`}
            style={{ height: `${h * 25}%` }}
          />
        ))}
      </div>

      {/* Subtle Structural Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 top-10 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
      >
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="h-full border-r border-white/[0.04] first:border-l first:border-white/[0.04]"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        {/* Top Pixel Motto Ribbon */}
        <div className="pb-10 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid grid-cols-2 gap-0.5" aria-hidden="true">
              <span className="w-2 h-2 bg-[#2554E8]" />
              <span className="w-2 h-2 bg-[#9DB4F5]" />
              <span className="w-2 h-2 bg-white" />
              <span className="w-2 h-2 bg-[#2554E8]" />
            </div>
            <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#9DB4F5] uppercase font-bold">
              UNITE. INNOVATE. DOMINATE.
            </p>
          </div>

          <span className="font-mono text-[11px] text-white/55 uppercase tracking-widest">
            DIGITAL ARCHITECTURE STUDIO · INDIA
          </span>
        </div>

        {/* Main Footer Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 py-14 sm:py-16 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <span className="font-sans font-black text-3xl tracking-tight text-white group-hover:text-[#9DB4F5] transition-colors">
                  OneNexus
                </span>
                <span className="w-2.5 h-2.5 bg-[#2554E8] shrink-0" />
              </Link>
              <p className="font-mono text-xs tracking-widest text-[#9DB4F5] uppercase font-bold mb-4">
                Your Digital Growth Partner
              </p>
              <p className="font-sans text-white/65 text-sm leading-relaxed max-w-sm">
                Helping small businesses, aspiring entrepreneurs, and women entrepreneurs build and grow their digital presence through legal setup, branding, design, AI solutions, social media marketing, and custom web development.
              </p>
            </div>

            <div className="mt-8 font-mono text-xs text-white/75 tracking-widest uppercase font-semibold flex items-center gap-2.5">
              <span className="w-2 h-2 bg-emerald-400 shrink-0" />
              <span>Serving Clients Across India</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <span className="flex items-center gap-2 font-mono text-xs text-[#9DB4F5] uppercase tracking-widest mb-6 font-bold">
              <span className="w-1.5 h-1.5 bg-[#2554E8]" />
              <span>NAVIGATION</span>
            </span>
            <ul className="space-y-3 font-sans text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-[#9DB4F5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#9DB4F5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#9DB4F5] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#9DB4F5] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#9DB4F5] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#9DB4F5] transition-colors">
                  Privacy &amp; Data Erasure
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Divisions Links */}
          <div className="md:col-span-3">
            <span className="flex items-center gap-2 font-mono text-xs text-[#9DB4F5] uppercase tracking-widest mb-6 font-bold">
              <span className="w-1.5 h-1.5 bg-[#2554E8]" />
              <span>SERVICE DIVISIONS</span>
            </span>
            <ul className="space-y-3 font-sans text-sm text-white/75">
              {servicesCatalog.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="hover:text-[#9DB4F5] transition-colors flex items-center justify-between gap-2 group"
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono text-[10px] text-white/40 group-hover:text-[#2554E8]">
                      0{cat.capabilities.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Channels */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <span className="flex items-center gap-2 font-mono text-xs text-[#9DB4F5] uppercase tracking-widest mb-6 font-bold">
                <span className="w-1.5 h-1.5 bg-[#2554E8]" />
                <span>CONNECT &amp; ENQUIRE</span>
              </span>
              <ul className="space-y-3.5 font-sans text-sm text-white/75">
                <li>
                  <a
                    href="mailto:onenexus789@gmail.com"
                    className="flex items-center gap-2.5 hover:text-[#9DB4F5] transition-colors group"
                  >
                    <Mail size={15} className="text-[#2554E8]" />
                    <span>onenexus789@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#9DB4F5] transition-colors group"
                  >
                    <MessageSquare size={15} className="text-emerald-400" />
                    <span>WhatsApp Chat</span>
                    <ArrowUpRight size={13} className="text-white/40 group-hover:text-[#9DB4F5]" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[#9DB4F5] transition-colors group"
                  >
                    <span className="w-3.5 h-3.5 grid place-items-center bg-white/10 text-[9px] font-mono font-bold text-[#9DB4F5]">
                      IG
                    </span>
                    <span>Instagram</span>
                    <ArrowUpRight size={13} className="text-white/40 group-hover:text-[#9DB4F5]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 font-mono text-xs text-white/55">
              Official Domain:{" "}
              <a
                href="https://onenexusdigi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#9DB4F5] underline font-bold"
              >
                onenexusdigi.com
              </a>
            </div>
          </div>
        </div>

        {/* Pixelated Architectural Wordmark */}
        <div className="py-10 select-none overflow-hidden text-center relative">
          <div
            aria-hidden="true"
            className="flex justify-center gap-1.5 mb-3 opacity-70"
          >
            {[...Array(9)].map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 ${
                  i % 2 === 0 ? "bg-[#2554E8]" : "bg-white/20"
                }`}
              />
            ))}
          </div>
          <span className="font-sans font-black text-[13vw] leading-none text-white/[0.045] tracking-tighter block uppercase">
            OneNexus
          </span>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 font-mono text-xs text-white/50">
          <div>© {currentYear} OneNexus. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy" className="hover:text-[#9DB4F5] transition-colors">
              Privacy &amp; Erasure (DPDP)
            </Link>
            <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
            <span>onenexusdigi.com</span>
            <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
            <span>Serving Clients Across India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
