import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Mail,
  MessageSquare,
  Trash2,
} from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useInquiry } from "@/context/InquiryContext";
import {
  validateContactEmail,
  validateIndianMobile,
} from "@/lib/contactValidation";
import { clearContactDraft } from "@/lib/contactDraft";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { PrivacyRequestType } from "@/pages/api/privacy-erasure";

const POLICY_SECTIONS = [
  {
    code: "01",
    title: "WHAT DATA WE COLLECT",
    items: [
      {
        label: "Enquiry Form Details",
        detail:
          "Only what you explicitly submit on our Contact page: Full Name, 10-digit Indian Mobile Number, WhatsApp Number, Email Address (Business or Personal), optional Venture/Brand Name, Business Stage, Selected Services, Callback Window, and Project Brief.",
      },
      {
        label: "Tab-Only Session Memory",
        detail:
          "Selected service tags are temporarily saved in your browser's sessionStorage so your brief stays intact while browsing pages. It clears automatically when you close the browser tab—or instantly with the button below.",
      },
      {
        label: "Zero Hidden Tracking",
        detail:
          "OneNexus does not run ad-retargeting pixels, sell user profiles, or store enquiry form submissions inside an external marketing database.",
      },
    ],
  },
  {
    code: "02",
    title: "PURPOSE & RETENTION",
    items: [
      {
        label: "Strictly Enquiry Response",
        detail:
          "Your submitted details are delivered directly to our partner desk via encrypted SMTP solely to evaluate your project, issue proposals, and communicate over your chosen channel.",
      },
      {
        label: "Erasure Upon Completion Or Request",
        detail:
          "Once an enquiry concludes without an active engagement—or the moment you submit an erasure request—we purge matching email threads and correspondence records unless retention is required by statutory Indian law.",
      },
    ],
  },
  {
    code: "03",
    title: "YOUR RIGHTS UNDER INDIA'S DPDP ACT, 2023",
    items: [
      {
        label: "Right To Access & Correction (Sec. 11–12)",
        detail:
          "Confirm what enquiry details we hold and request immediate updates to inaccurate contact or business information.",
      },
      {
        label: "Right To Erasure & Consent Withdrawal (Sec. 6 & 12)",
        detail:
          "Withdraw consent and ask OneNexus to permanently erase your details from our inbox and correspondence records at any time using the form on this page.",
      },
      {
        label: "Grievance Contact (DPDP Rule 9)",
        detail:
          "For any privacy concern or escalation, contact our designated Privacy & Grievance Desk directly at onenexus789@gmail.com.",
      },
    ],
  },
] as const;

const REQUEST_TYPES: { id: PrivacyRequestType; label: string }[] = [
  { id: "erasure", label: "ERASE ALL DATA" },
  { id: "withdrawal", label: "WITHDRAW CONSENT" },
  { id: "correction", label: "UPDATE / ACCESS" },
];

export default function PrivacyPage() {
  const { selectedServices, clearServices } = useInquiry();

  const [requestType, setRequestType] = useState<PrivacyRequestType>("erasure");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [browserCleared, setBrowserCleared] = useState(false);

  const handleClearSession = () => {
    clearServices();
    clearContactDraft();
    setBrowserCleared(true);
    setTimeout(() => setBrowserCleared(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailErr = validateContactEmail(email, "personal");
    if (emailErr) {
      setError(emailErr);
      return;
    }

    if (mobileNumber.trim()) {
      const mobileErr = validateIndianMobile(mobileNumber, "Mobile number");
      if (mobileErr) {
        setError(mobileErr);
        return;
      }
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/privacy-erasure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType,
          email: email.trim(),
          mobileNumber: mobileNumber.trim(),
          referenceId: referenceId.trim(),
          details: details.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || data.message || "Unable to submit request.");
        setSubmitting(false);
        return;
      }

      clearServices();
      clearContactDraft();
      setTicketId(
        data.ticketId || `DPDP-${Date.now().toString(36).toUpperCase()}`
      );
    } catch {
      setError(
        "Network error logging request. Please email onenexus789@gmail.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Privacy &amp; Data Erasure (DPDP Act) — OneNexus</title>
        <meta
          name="description"
          content="OneNexus Privacy Notice & Data Erasure Desk under India's Digital Personal Data Protection (DPDP) Act, 2023. Review what we collect or erase your data anytime."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/onenexus-logo-bckgr.png" />
      </Head>

      <CustomCursor />

      <div className="min-h-screen bg-[#EFECE6] text-[#151412] selection:bg-[#2554E8] selection:text-white font-sans relative overflow-x-hidden pt-20">
        <Navbar />

        {/* Architectural Vertical Hairlines */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 flex justify-between max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12"
        >
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-full border-r border-[#151412]/[0.05] first:border-l first:border-[#151412]/[0.05]"
            />
          ))}
        </div>

        <main className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-24">
          {/* Masthead Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#151412]/12 mb-10">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#2554E8]" />
              <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
                PRIVACY &amp; DATA ERASURE
              </span>
            </div>
            <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
              [ INDIA DPDP ACT, 2023 ALIGNED ]
            </span>
          </div>

          {/* Editorial Title */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 pb-10 border-b border-[#151412]/12">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-black tracking-tighter leading-[0.9] text-[#151412] uppercase">
                Your Data.{" "}
                <span className="text-[#2554E8] block sm:inline">
                  Your Control.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed">
                Plain-language transparency on what OneNexus collects, why we never run
                ad trackers, and how you can erase your enquiry data at any time.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* ========================================================= */}
            {/* LEFT: TRANSPARENT DPDP POLICY & BROWSER CONTROL           */}
            {/* ========================================================= */}
            <div className="lg:col-span-7 space-y-8">
              {POLICY_SECTIONS.map((sec) => (
                <section
                  key={sec.code}
                  className="bg-[#F4F0EA] border border-[#151412]"
                >
                  <div className="px-6 py-4 bg-[#EFECE6] border-b border-[#151412] flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-[#151412]">
                      {sec.code} {"//"} {sec.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 bg-[#2554E8]"
                    />
                  </div>

                  <div className="divide-y divide-[#151412]/12">
                    {sec.items.map((item) => (
                      <div key={item.label} className="p-6">
                        <h2 className="font-sans font-black text-base uppercase tracking-tight text-[#151412] mb-1.5">
                          {item.label}
                        </h2>
                        <p className="font-sans text-sm text-[#282D3B] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {/* Instant Local Session Storage Control */}
              <div className="bg-[#EFECE6] border border-[#151412] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-1">
                    04 {"//"} BROWSER SESSION STORAGE
                  </span>
                  <h3 className="font-sans font-black text-lg uppercase tracking-tight text-[#151412] mb-1">
                    Local Service Tags ({selectedServices.length} Stored)
                  </h3>
                  <p className="font-sans text-xs text-[#282D3B]">
                    Clear temporarily saved inquiry service selections from this browser
                    tab immediately.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClearSession}
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer shrink-0"
                >
                  {browserCleared ? <Check size={14} /> : <Trash2 size={14} />}
                  <span>
                    {browserCleared ? "SESSION CLEARED" : "CLEAR LOCAL DATA"}
                  </span>
                </button>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT: DPDP DATA ERASURE & WITHDRAWAL DESK                */}
            {/* ========================================================= */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="relative bg-[#F4F0EA] border border-[#151412]">
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#2554E8]"
                />

                <div className="px-6 py-5 bg-[#151412] text-[#EFECE6] border-b border-[#151412]">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9DB4F5] block mb-1">
                    DPDP RIGHTS DESK
                  </span>
                  <h2 className="font-sans font-black text-2xl uppercase tracking-tight">
                    Request Data Deletion
                  </h2>
                </div>

                {ticketId ? (
                  <div className="p-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-[#2554E8] text-white flex items-center justify-center">
                        <Check size={16} />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2554E8] block">
                          REQUEST REGISTERED
                        </span>
                        <span className="font-mono text-xs font-black text-[#151412]">
                          #{ticketId}
                        </span>
                      </div>
                    </div>

                    <p className="font-sans text-sm text-[#282D3B] leading-relaxed">
                      Your request for{" "}
                      <strong className="text-[#151412]">{email}</strong> has been
                      dispatched to our Privacy Desk. We will erase matching enquiry
                      records from our inbox and send a confirmation once complete.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setTicketId("");
                        setEmail("");
                        setMobileNumber("");
                        setReferenceId("");
                        setDetails("");
                      }}
                      className="w-full py-3.5 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      SUBMIT ANOTHER REQUEST
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
                    {/* Request Action Selector */}
                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-2">
                        ACTION REQUIRED *
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {REQUEST_TYPES.map((type) => {
                          const active = requestType === type.id;
                          return (
                            <button
                              key={type.id}
                              type="button"
                              onClick={() => setRequestType(type.id)}
                              className={`px-4 py-2.5 text-left border font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#151412] text-[#EFECE6] border-[#151412]"
                                  : "bg-[#EFECE6] text-[#151412] border-[#151412]/20 hover:border-[#2554E8]"
                              }`}
                            >
                              <span>{type.label}</span>
                              <span
                                className={`w-2 h-2 ${
                                  active ? "bg-[#2554E8]" : "bg-[#151412]/20"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#151412] mb-1.5">
                        EMAIL USED IN ENQUIRY *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setError("");
                          setEmail(e.target.value);
                        }}
                        placeholder="e.g. ananya@yourcompany.com"
                        className="w-full px-4 py-3 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-sm font-semibold text-[#151412] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-1.5">
                          MOBILE (10 DIGITS, OPT.)
                        </label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={mobileNumber}
                          onChange={(e) => {
                            setError("");
                            setMobileNumber(e.target.value);
                          }}
                          placeholder="9876543210"
                          className="w-full px-4 py-3 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-sm font-mono font-bold text-[#151412] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-1.5">
                          REF ID (OPT.)
                        </label>
                        <input
                          type="text"
                          value={referenceId}
                          onChange={(e) => setReferenceId(e.target.value)}
                          placeholder="e.g. NEX-..."
                          className="w-full px-4 py-3 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-sm font-mono font-bold text-[#151412] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-1.5">
                        DETAILS (OPTIONAL)
                      </label>
                      <textarea
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Specify any details to update or erase..."
                        className="w-full p-4 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-xs font-medium text-[#151412] focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <div className="p-3 bg-[#151412] text-[#EFECE6] border-l-4 border-[#2554E8] font-mono text-[11px] font-bold">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-[#2554E8] hover:bg-[#151412] disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>
                        {submitting ? "DISPATCHING..." : "SUBMIT PRIVACY REQUEST"}
                      </span>
                      <ArrowUpRight size={15} />
                    </button>
                  </form>
                )}
              </div>

              {/* Direct Grievance Desk Info */}
              <div className="p-6 bg-[#EFECE6] border border-[#151412] space-y-3">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block">
                  GRIEVANCE OFFICER DESK
                </span>
                <a
                  href="mailto:onenexus789@gmail.com?subject=DPDP%20Privacy%20%2F%20Erasure%20Request"
                  className="font-sans font-bold text-sm text-[#151412] hover:text-[#2554E8] flex items-center gap-2 transition-colors"
                >
                  <Mail size={15} className="text-[#2554E8]" />
                  <span>onenexus789@gmail.com</span>
                </a>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={getWhatsAppUrl(
                      "Hello OneNexus Privacy Desk, I would like to request erasure/update of my enquiry data."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#282D3B] hover:text-[#2554E8] inline-flex items-center gap-1.5"
                  >
                    <MessageSquare size={13} className="text-[#2554E8]" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <Link
                    href="/contact"
                    className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#282D3B] hover:text-[#2554E8]"
                  >
                    Back to Enquiry Form
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
