"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const FAQ_PIXEL_CLUSTER = [
  "10101010",
  "01011001",
  "11011011",
  "00110110",
  "10010101",
];

interface FaqItem {
  code: string;
  topic: string;
  q: string;
  highlight: string;
  desc: string;
}

const FAQS: FaqItem[] = [
  {
    code: "01",
    topic: "LAUNCH",
    q: "I have a business idea but don't know where to start. Can OneNexus help?",
    highlight: "Yes, absolutely.",
    desc: "OneNexus guides aspiring founders from raw concept to a complete digital and legal foundation—handling incorporation, brand identity, logo, domain, custom website, and Google Business setup under one roadmap.",
  },
  {
    code: "02",
    topic: "SOCIAL",
    q: "Can you build a social media presence for my existing business?",
    highlight: "Yes, end-to-end.",
    desc: "Whether you are starting from zero or restructuring existing accounts, we build branded visual templates, reels, persuasive captions, and a consistent channel calendar tailored to your audience.",
  },
  {
    code: "03",
    topic: "SUPPORT",
    q: "Do you provide monthly social media management?",
    highlight: "Yes, ongoing growth support.",
    desc: "Our Monthly Growth Support cadence handles post design, short-form reels, copywriting, scheduling, and continuous creative refreshes so your business stays visible while you focus on operations.",
  },
  {
    code: "04",
    topic: "MODULARITY",
    q: "Can I choose individual services instead of a complete package?",
    highlight: "Yes, completely flexible.",
    desc: "Every capability at OneNexus is modular. Engage us strictly for Website Engineering, Legal Compliance, Google Business Profile setup, or AI automation—or unite them into an integrated launch engine.",
  },
  {
    code: "05",
    topic: "PRICING",
    q: "How is website and project cost determined?",
    highlight: "Transparent & requirement-based.",
    desc: "Project fees depend strictly on your commercial scope—page count, custom integrations, AI workflows, and delivery timelines. We issue clear, itemized scope proposals upfront before any work begins.",
  },
  {
    code: "06",
    topic: "COVERAGE",
    q: "Do you work with clients across India?",
    highlight: "Yes, serving clients nationwide.",
    desc: "OneNexus works seamlessly with small businesses, aspiring founders, and women entrepreneurs across every city and state in India through structured remote milestones and direct leadership access.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#EFECE6] text-[#151412] overflow-hidden border-t border-[#151412]/12 px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28"
    >
      {/* Continuous Architectural Vertical Grid Lines */}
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

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#151412]/12 mb-12 lg:mb-16">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#2554E8] rounded-none" />
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
              QUESTIONS & ANSWERS
            </span>
          </div>
          <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
            [ 0{FAQS.length} CORE TOPICS ]
          </span>
        </div>

        {/* 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-4">
                KNOWLEDGE BASE // ONENEXUS
              </span>
              <h1 className="text-4xl sm:text-6xl font-sans font-black tracking-tighter leading-[0.9] uppercase text-[#151412] mb-5">
                Clear Answers.{" "}
                <span className="text-[#2554E8] block">Before You Start.</span>
              </h1>
              <p className="font-sans text-base text-[#282D3B] leading-relaxed max-w-md">
                Straight answers about how we scope projects, price custom work,
                and support growing Indian businesses without agency fluff.
              </p>
            </div>

            {/* Pixel Cluster Accent */}
            <div
              aria-hidden="true"
              className="grid grid-cols-8 gap-1.5 w-fit opacity-85"
            >
              {FAQ_PIXEL_CLUSTER.map((row, rIdx) =>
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
                          : "bg-[#151412]/[0.08]"
                      }`}
                    />
                  );
                })
              )}
            </div>

            {/* Direct Escalation Box */}
            <div className="relative p-6 sm:p-7 bg-[#F4F0EA] border border-[#151412]">
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 w-2 h-2 bg-[#2554E8]"
              />
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-2">
                SPECIFIC REQUIREMENT?
              </span>
              <h2 className="font-sans font-black text-xl uppercase tracking-tight text-[#151412] mb-2">
                Ask Our Team Directly
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#282D3B] leading-relaxed mb-5">
                Start our step-by-step intake brief or message our team directly
                on WhatsApp for same-day clarity.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors group"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#2554E8] group-hover:bg-white transition-colors"
                  />
                  <span>START ENQUIRY</span>
                  <ArrowUpRight size={14} />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    "Hello OneNexus team, I have a quick question before starting my project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 bg-[#EFECE6] border border-[#151412]/25 hover:border-[#2554E8] hover:text-[#2554E8] text-[#151412] font-mono text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  <MessageSquare size={14} />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Index-Numbered Accordion Ledger */}
          <div className="lg:col-span-7">
            <div className="border border-[#151412] bg-[#F4F0EA] divide-y divide-[#151412]/15">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.code}
                    className={`relative transition-colors ${
                      isOpen ? "bg-[#EFECE6]" : "bg-[#F4F0EA] hover:bg-[#EFECE6]/70"
                    }`}
                  >
                    {/* Active Cobalt Vertical Pixel Stripe */}
                    {isOpen && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#2554E8]"
                      />
                    )}

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full p-6 sm:p-8 flex items-start justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-2.5">
                          <span
                            className={`font-mono text-xs font-extrabold uppercase tracking-widest ${
                              isOpen ? "text-[#2554E8]" : "text-[#282D3B]/70"
                            }`}
                          >
                            {faq.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-1 h-1 bg-[#151412]/30"
                          />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#282D3B]/75">
                            {faq.topic}
                          </span>
                        </div>

                        <h3 className="font-sans font-black text-lg sm:text-2xl tracking-tight text-[#151412] group-hover:text-[#2554E8] transition-colors leading-snug">
                          {faq.q}
                        </h3>
                      </div>

                      {/* Tactile 2px Pixel Toggle Box */}
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 shrink-0 border flex items-center justify-center mt-1 transition-colors ${
                          isOpen
                            ? "bg-[#151412] border-[#151412] text-[#EFECE6]"
                            : "bg-[#EFECE6] border-[#151412]/25 text-[#151412] group-hover:border-[#2554E8]"
                        }`}
                      >
                        <span className="relative w-3 h-3 block">
                          <span className="absolute top-1/2 left-0 w-full h-[2px] bg-current -translate-y-1/2" />
                          <span
                            className={`absolute left-1/2 top-0 h-full w-[2px] bg-current -translate-x-1/2 transition-transform duration-200 ${
                              isOpen ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 sm:px-8 pb-7 pt-0">
                            <div className="pt-4 border-t border-[#151412]/10">
                              <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed">
                                <strong className="font-black text-[#2554E8]">
                                  {faq.highlight}{" "}
                                </strong>
                                {faq.desc}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
