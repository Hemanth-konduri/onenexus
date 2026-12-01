import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  type EmailMode,
  isPersonalEmailDomain,
  validateContactEmail,
  validateIndianMobile,
} from "@/lib/contactValidation";
import {
  clearContactDraft,
  loadContactDraft,
  saveContactDraft,
} from "@/lib/contactDraft";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SERVICE_OPTIONS = [
  "Legal Services",
  "Branding Services",
  "Designing Services",
  "Social Media Services",
  "Website Development Services",
  "AI Services",
  "Complete Growth Engine",
  "Modular Capability",
] as const;

const CONTACT_TIME_OPTIONS = [
  "Morning (9 AM - 12 PM)",
  "Afternoon (12 PM - 4 PM)",
  "Evening (4 PM - 8 PM)",
  "Anytime",
] as const;

interface ContactFormState {
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  emailMode: EmailMode;
  businessName: string;
  businessType: "Planning to Start" | "Existing Business";
  serviceRequired: string;
  details: string;
  preferredTime: string;
  consentAccepted: boolean;
}

const INITIAL_FORM_STATE: ContactFormState = {
  fullName: "",
  mobileNumber: "",
  whatsappNumber: "",
  email: "",
  emailMode: "business",
  businessName: "",
  businessType: "Planning to Start",
  serviceRequired: "AI Services",
  details: "",
  preferredTime: "Morning (9 AM - 12 PM)",
  consentAccepted: false,
};

const INTAKE_STEPS = [
  { key: "service", label: "SERVICE SCOPE", code: "01" },
  { key: "fullName", label: "FULL NAME", code: "02" },
  { key: "mobileNumber", label: "MOBILE NUMBER", code: "03" },
  { key: "whatsappNumber", label: "WHATSAPP", code: "04" },
  { key: "email", label: "EMAIL ADDRESS", code: "05" },
  { key: "business", label: "VENTURE STAGE", code: "06" },
  { key: "preferredTime", label: "CONTACT WINDOW", code: "07" },
  { key: "details", label: "PROJECT BRIEF", code: "08" },
] as const;

interface IndianPhoneFieldProps {
  value: string;
  onChange: (next: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  label: string;
}

function IndianPhoneField({
  value,
  onChange,
  onKeyDown,
  label,
}: IndianPhoneFieldProps) {
  const hasInvalidChars = /[^0-9]/.test(value);
  const digitCount = value.replace(/[^0-9]/g, "").length;
  const wrongStart =
    !hasInvalidChars && value.length > 0 && !/^[6-9]/.test(value);
  const tooLong = !hasInvalidChars && value.length > 10;

  return (
    <div className="space-y-2.5">
      <div
        className={`flex items-stretch border bg-[#EFECE6] transition-colors ${
          hasInvalidChars || wrongStart || tooLong
            ? "border-[#E5604D]"
            : "border-[#151412]/30 focus-within:border-[#2554E8]"
        }`}
      >
        <div className="px-4 py-4 bg-[#E4DFD5] border-r border-[#151412]/20 flex items-center gap-2 font-mono text-xs font-extrabold text-[#151412] shrink-0 select-none">
          <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
          <span>IN +91</span>
        </div>

        <input
          type="tel"
          inputMode="numeric"
          autoFocus
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="9876543210"
          aria-label={label}
          className="flex-1 min-w-0 px-4 py-4 bg-transparent text-[#151412] placeholder:text-[#282D3B]/40 focus:outline-none font-mono text-lg font-bold tracking-wider"
        />

        <div className="px-4 flex items-center font-mono text-[11px] font-bold text-[#282D3B]/75 shrink-0 select-none">
          {digitCount}/10
        </div>
      </div>

      {hasInvalidChars && (
        <p className="font-mono text-[11px] font-bold text-[#B42318]">
          Letters and symbols are not allowed — enter 10 digits (0–9) only without
          spaces or +91.
        </p>
      )}
      {tooLong && (
        <p className="font-mono text-[11px] font-bold text-[#B42318]">
          Indian mobile numbers have 10 digits total — remove extra digits ({value.length}
          /10).
        </p>
      )}
      {wrongStart && (
        <p className="font-mono text-[11px] font-bold text-[#B42318]">
          Indian mobile numbers must start with 6, 7, 8, or 9.
        </p>
      )}
    </div>
  );
}

const subscribeNoop = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

function ContactIntakeWorkspace({
  initialQueryService,
}: {
  initialQueryService: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const {
    selectedServices,
    addService,
    removeService,
    clearServices,
    toggleService,
  } = useInquiry();

  const [initialDraft] = useState(() => loadContactDraft());
  const [formData, setFormData] = useState<ContactFormState>(() => {
    if (initialDraft) {
      return { ...INITIAL_FORM_STATE, ...initialDraft.formData };
    }
    if (initialQueryService) {
      return { ...INITIAL_FORM_STATE, serviceRequired: initialQueryService };
    }
    return INITIAL_FORM_STATE;
  });
  const [stepIndex, setStepIndex] = useState<number>(() =>
    initialDraft
      ? Math.min(Math.max(0, initialDraft.stepIndex), INTAKE_STEPS.length - 1)
      : 0
  );
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(() =>
    initialDraft
      ? Math.min(
          Math.max(0, initialDraft.maxUnlockedStep),
          INTAKE_STEPS.length - 1
        )
      : 0
  );
  const [customScopeInput, setCustomScopeInput] = useState<string>("");
  const [stepError, setStepError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [referenceId, setReferenceId] = useState<string>("");
  const [deliveryMode, setDeliveryMode] = useState<"smtp" | "console" | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const appliedQueryRef = useRef<string | null>(null);

  // Sync optional ?service= query into InquiryContext without re-triggering state reset
  useEffect(() => {
    if (!initialQueryService || appliedQueryRef.current === initialQueryService) {
      return;
    }
    appliedQueryRef.current = initialQueryService;
    addService(initialQueryService);
  }, [initialQueryService, addService]);

  // Auto-save active draft in tab-scoped sessionStorage (30m TTL) while filling steps
  useEffect(() => {
    if (submitted) return;
    saveContactDraft(formData, stepIndex, maxUnlockedStep);
  }, [submitted, formData, stepIndex, maxUnlockedStep]);

  const activeServiceSummary =
    selectedServices.length > 0
      ? selectedServices.join(", ")
      : formData.serviceRequired;

  const validateStep = (index: number): string | null => {
    switch (index) {
      case 0:
        if (selectedServices.length === 0 && !formData.serviceRequired.trim()) {
          return "Please select at least one service division or enter a custom requirement.";
        }
        return null;
      case 1:
        if (formData.fullName.trim().length < 2) {
          return "Please enter your full name to continue.";
        }
        return null;
      case 2:
        return validateIndianMobile(formData.mobileNumber, "Mobile number");
      case 3:
        return validateIndianMobile(formData.whatsappNumber, "WhatsApp number");
      case 4:
        return validateContactEmail(formData.email, formData.emailMode);
      case 5:
        return null;
      case 6:
        if (!formData.preferredTime.trim()) {
          return "Please select a preferred callback window.";
        }
        return null;
      case 7:
        if (!formData.details.trim()) {
          return "Please share a few details about your business or project idea.";
        }
        if (!formData.consentAccepted) {
          return "Please confirm the DPDP Privacy Notice checkbox before submitting.";
        }
        return null;
      default:
        return null;
    }
  };

  const advanceStep = () => {
    const err = validateStep(stepIndex);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError("");
    const nextStep = Math.min(INTAKE_STEPS.length - 1, stepIndex + 1);
    setStepIndex(nextStep);
    setMaxUnlockedStep((prev) => Math.max(prev, nextStep));
  };

  const goToStep = (targetIndex: number) => {
    if (targetIndex > maxUnlockedStep) return;
    setStepError("");
    setStepIndex(targetIndex);
  };

  const handleAddCustomScope = () => {
    const trimmed = customScopeInput.trim();
    if (!trimmed) return;
    addService(trimmed);
    setFormData((prev) => ({ ...prev, serviceRequired: trimmed }));
    setCustomScopeInput("");
    setStepError("");
  };

  const handleKeyAdvance = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      advanceStep();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    for (let i = 0; i < INTAKE_STEPS.length; i += 1) {
      const err = validateStep(i);
      if (err) {
        setStepIndex(i);
        setStepError(err);
        return;
      }
    }

    setStepError("");
    setIsSubmitting(true);

    const resolvedServices =
      selectedServices.length > 0
        ? selectedServices
        : [formData.serviceRequired];

    const payload = {
      ...formData,
      serviceRequired: resolvedServices[0] || formData.serviceRequired,
      selectedServices: resolvedServices,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setStepError(
          result.error || result.message || "Failed to submit enquiry."
        );
        setIsSubmitting(false);
        return;
      }

      clearContactDraft();
      setReferenceId(
        result.referenceId || `NEX-${Date.now().toString(36).toUpperCase()}`
      );
      setDeliveryMode(result.deliveryMode ?? null);
      setSubmitted(true);
      window.scrollTo({ top: 140, behavior: "smooth" });
    } catch {
      setStepError(
        "Network error submitting form. Please email onenexus789@gmail.com or reach out on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("onenexus789@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleResetEnquiry = () => {
    clearContactDraft();
    setSubmitted(false);
    setFormData(INITIAL_FORM_STATE);
    setStepIndex(0);
    setMaxUnlockedStep(0);
    setStepError("");
    setReferenceId("");
    setDeliveryMode(null);
  };

  const dossierSummaryRows = [
    {
      idx: 0,
      label: "SCOPE",
      value: activeServiceSummary || "Pending",
      filled: selectedServices.length > 0 || maxUnlockedStep > 0,
    },
    {
      idx: 1,
      label: "FULL NAME",
      value: formData.fullName.trim(),
      filled: Boolean(formData.fullName.trim()),
    },
    {
      idx: 2,
      label: "MOBILE (+91)",
      value: formData.mobileNumber.trim() ? `+91 ${formData.mobileNumber.trim()}` : "",
      filled: validateIndianMobile(formData.mobileNumber, "Mobile number") === null,
    },
    {
      idx: 3,
      label: "WHATSAPP (+91)",
      value: formData.whatsappNumber.trim() ? `+91 ${formData.whatsappNumber.trim()}` : "",
      filled: validateIndianMobile(formData.whatsappNumber, "WhatsApp number") === null,
    },
    {
      idx: 4,
      label: formData.emailMode === "personal" ? "PERSONAL EMAIL" : "BUSINESS EMAIL",
      value: formData.email.trim(),
      filled: validateContactEmail(formData.email, formData.emailMode) === null,
    },
    {
      idx: 5,
      label: "VENTURE",
      value: formData.businessName.trim()
        ? `${formData.businessType} · ${formData.businessName.trim()}`
        : maxUnlockedStep > 5
          ? formData.businessType
          : "",
      filled: maxUnlockedStep > 5 || Boolean(formData.businessName.trim()),
    },
    {
      idx: 6,
      label: "CALLBACK",
      value: maxUnlockedStep >= 6 ? formData.preferredTime : "",
      filled: maxUnlockedStep > 6,
    },
    {
      idx: 7,
      label: "BRIEF",
      value: formData.details.trim()
        ? `${formData.details.trim().slice(0, 48)}${
            formData.details.trim().length > 48 ? "…" : ""
          }`
        : "",
      filled: Boolean(formData.details.trim()),
    },
  ];

  const currentStep = INTAKE_STEPS[stepIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* ========================================================= */}
            {/* LEFT: STEP-BY-STEP PROGRESSIVE TERMINAL                   */}
            {/* ========================================================= */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div className="relative bg-[#F4F0EA] border border-[#151412] p-8 sm:p-12">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 w-3 h-3 bg-[#2554E8]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3 h-3 bg-[#151412]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#151412]/12 mb-8">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-[#2554E8] text-white flex items-center justify-center">
                        <Check size={16} />
                      </span>
                      <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#2554E8]">
                        ENQUIRY DISPATCHED
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold uppercase text-[#151412] px-3 py-1 bg-[#EFECE6] border border-[#151412]/20">
                      #{referenceId}
                    </span>
                  </div>

                  <h2 className="font-sans font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#151412] mb-3">
                    Brief Logged Successfully.
                  </h2>
                  <p className="font-sans text-base text-[#282D3B] leading-relaxed max-w-2xl mb-8">
                    Our team has received your enquiry
                    {deliveryMode === "smtp" ? " by email" : ""} and will contact you at{" "}
                    <strong className="text-[#151412]">{formData.email}</strong> or{" "}
                    <strong className="text-[#151412]">
                      +91 {formData.mobileNumber}
                    </strong>{" "}
                    during <strong className="text-[#151412]">{formData.preferredTime}</strong>.
                  </p>

                  {/* Confirmed Summary Table */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#151412]/15 border border-[#151412]/20 mb-8 font-mono text-xs">
                    <div className="bg-[#EFECE6] p-4">
                      <span className="text-[10px] text-[#282D3B]/70 uppercase block mb-1">
                        APPLICANT
                      </span>
                      <span className="font-bold text-[#151412]">{formData.fullName}</span>
                    </div>
                    <div className="bg-[#EFECE6] p-4">
                      <span className="text-[10px] text-[#282D3B]/70 uppercase block mb-1">
                        STAGE
                      </span>
                      <span className="font-bold text-[#151412]">
                        {formData.businessType}
                        {formData.businessName.trim()
                          ? ` — ${formData.businessName.trim()}`
                          : ""}
                      </span>
                    </div>
                    <div className="bg-[#EFECE6] p-4 sm:col-span-2">
                      <span className="text-[10px] text-[#282D3B]/70 uppercase block mb-1">
                        SELECTED SCOPE
                      </span>
                      <span className="font-bold text-[#2554E8]">{activeServiceSummary}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetEnquiry}
                      className="px-6 py-4 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
                    >
                      START ANOTHER ENQUIRY
                    </button>

                    <a
                      href={getWhatsAppUrl(
                        `Hello OneNexus team, I just submitted enquiry #${referenceId} (${formData.fullName}) regarding ${activeServiceSummary}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-4 bg-[#EFECE6] border border-[#151412]/25 hover:border-[#2554E8] hover:text-[#2554E8] text-[#151412] font-mono text-xs uppercase tracking-widest font-bold transition-colors"
                    >
                      <MessageSquare size={14} />
                      <span>FAST-TRACK ON WHATSAPP</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative bg-[#F4F0EA] border border-[#151412]"
                >
                  {/* Pixel Corner Markers */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#2554E8] z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#151412] z-20"
                  />

                  {/* Top Stepper Header + Pixel Progress Blocks */}
                  <div className="px-6 sm:px-9 py-5 bg-[#EFECE6] border-b border-[#151412] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2554E8] block mb-0.5">
                        STEP {currentStep.code} OF 0{INTAKE_STEPS.length}
                      </span>
                      <span className="font-mono text-xs font-black uppercase tracking-widest text-[#151412]">
                        {currentStep.label}
                      </span>
                    </div>

                    {/* Interactive Pixel Block Step Indicator */}
                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Enquiry form progress"
                    >
                      {INTAKE_STEPS.map((st, idx) => {
                        const isCurrent = idx === stepIndex;
                        const isCompleted = idx < stepIndex;
                        const canJump = idx <= maxUnlockedStep;
                        return (
                          <button
                            key={st.key}
                            type="button"
                            disabled={!canJump}
                            onClick={() => goToStep(idx)}
                            title={`${st.code} ${st.label}`}
                            aria-label={`Step ${st.code}: ${st.label}`}
                            className={`h-2.5 transition-all ${
                              canJump ? "cursor-pointer" : "cursor-not-allowed"
                            } ${
                              isCurrent
                                ? "w-8 bg-[#2554E8]"
                                : isCompleted
                                  ? "w-5 bg-[#151412]"
                                  : canJump
                                    ? "w-4 bg-[#151412]/40"
                                    : "w-3.5 bg-[#151412]/12"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Step Stage */}
                  <div className="p-6 sm:p-10 min-h-[360px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={stepIndex}
                        initial={
                          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
                        }
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        {/* STEP 01: SERVICE SCOPE */}
                        {stepIndex === 0 && (
                          <div className="space-y-6">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                What Would You Like To Build With OneNexus?
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                Select one or multiple service divisions below, or add a
                                custom requirement.
                              </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {SERVICE_OPTIONS.map((opt) => {
                                const selected = selectedServices.includes(opt);
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      toggleService(opt);
                                      setFormData((prev) => ({
                                        ...prev,
                                        serviceRequired: opt,
                                      }));
                                      setStepError("");
                                    }}
                                    className={`p-4 text-left border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                                      selected
                                        ? "bg-[#151412] text-[#EFECE6] border-[#151412]"
                                        : "bg-[#EFECE6] text-[#151412] border-[#151412]/20 hover:border-[#2554E8]"
                                    }`}
                                  >
                                    <span className="font-sans font-bold text-sm uppercase tracking-tight">
                                      {opt}
                                    </span>
                                    <span
                                      className={`w-3 h-3 shrink-0 border ${
                                        selected
                                          ? "bg-[#2554E8] border-[#2554E8]"
                                          : "border-[#151412]/30"
                                      }`}
                                    />
                                  </button>
                                );
                              })}
                            </div>

                            {/* Custom Scope Quick Adder */}
                            <div className="pt-2">
                              <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-2">
                                ADD CUSTOM SERVICE OR SUB-SCOPE (OPTIONAL)
                              </label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={customScopeInput}
                                  onChange={(e) => setCustomScopeInput(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      handleAddCustomScope();
                                    }
                                  }}
                                  placeholder="e.g. Shopify Store + Trademark Filing"
                                  className="flex-1 px-4 py-3 bg-[#EFECE6] border border-[#151412]/20 text-sm text-[#151412] placeholder:text-[#282D3B]/45 focus:outline-none focus:border-[#2554E8]"
                                />
                                <button
                                  type="button"
                                  onClick={handleAddCustomScope}
                                  className="px-5 py-3 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  + ADD
                                </button>
                              </div>

                              {selectedServices.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                                  {selectedServices.map((item) => (
                                    <button
                                      key={item}
                                      type="button"
                                      onClick={() => removeService(item)}
                                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2554E8] text-white font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-[#151412] transition-colors"
                                    >
                                      <span>{item}</span>
                                      <span aria-hidden="true">×</span>
                                    </button>
                                  ))}
                                  <button
                                    type="button"
                                    onClick={clearServices}
                                    className="font-mono text-[10px] uppercase tracking-wider text-[#282D3B] hover:text-[#2554E8] px-2 cursor-pointer"
                                  >
                                    Clear
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* STEP 02: FULL NAME */}
                        {stepIndex === 1 && (
                          <div className="space-y-5">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                What Is Your Full Name?
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                So our partner desk knows how to address you.
                              </p>
                            </div>

                            <input
                              type="text"
                              autoFocus
                              value={formData.fullName}
                              onChange={(e) => {
                                setStepError("");
                                setFormData({ ...formData, fullName: e.target.value });
                              }}
                              onKeyDown={handleKeyAdvance}
                              placeholder="e.g. Ananya Sharma"
                              className="w-full px-5 py-4 bg-[#EFECE6] border border-[#151412]/30 focus:border-[#2554E8] text-[#151412] placeholder:text-[#282D3B]/40 focus:outline-none font-sans text-lg font-bold"
                            />
                          </div>
                        )}

                        {/* STEP 03: MOBILE NUMBER */}
                        {stepIndex === 2 && (
                          <div className="space-y-5">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                Best Indian Mobile Number?
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                Enter your 10-digit Indian mobile number (digits 0–9
                                only, without +91, spaces, or symbols).
                              </p>
                            </div>

                            <IndianPhoneField
                              label="Indian 10-digit mobile number"
                              value={formData.mobileNumber}
                              onChange={(val) => {
                                setStepError("");
                                setFormData({
                                  ...formData,
                                  mobileNumber: val,
                                });
                              }}
                              onKeyDown={handleKeyAdvance}
                            />
                          </div>
                        )}

                        {/* STEP 04: WHATSAPP NUMBER */}
                        {stepIndex === 3 && (
                          <div className="space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                              <div>
                                <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                  Your 10-Digit WhatsApp Number?
                                </h2>
                                <p className="font-sans text-sm text-[#282D3B]">
                                  Digits only (10-digit Indian number) so we can share
                                  your scope brief cleanly.
                                </p>
                              </div>

                              {formData.mobileNumber.trim() && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setStepError("");
                                    setFormData((prev) => ({
                                      ...prev,
                                      whatsappNumber: prev.mobileNumber,
                                    }));
                                  }}
                                  className="px-3.5 py-2 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer shrink-0"
                                >
                                  SAME AS MOBILE (+91 {formData.mobileNumber})
                                </button>
                              )}
                            </div>

                            <IndianPhoneField
                              label="Indian 10-digit WhatsApp number"
                              value={formData.whatsappNumber}
                              onChange={(val) => {
                                setStepError("");
                                setFormData({
                                  ...formData,
                                  whatsappNumber: val,
                                });
                              }}
                              onKeyDown={handleKeyAdvance}
                            />
                          </div>
                        )}

                        {/* STEP 05: EMAIL ADDRESS (BUSINESS VS PERSONAL FALLBACK) */}
                        {stepIndex === 4 && (
                          <div className="space-y-5">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                {formData.emailMode === "business"
                                  ? "Your Business Email Address?"
                                  : "Your Personal / Founder Email?"}
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                {formData.emailMode === "business"
                                  ? "Please enter your company domain email—or switch below if you don't have a business email yet."
                                  : "Starting fresh without a business domain yet? Share your personal email now and we can set up @yourbrand.com later."}
                              </p>
                            </div>

                            {/* Segmented Mode Switcher */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#151412] border border-[#151412]">
                              <button
                                type="button"
                                onClick={() => {
                                  setStepError("");
                                  setFormData({ ...formData, emailMode: "business" });
                                }}
                                className={`px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-between ${
                                  formData.emailMode === "business"
                                    ? "bg-[#151412] text-[#EFECE6]"
                                    : "bg-[#EFECE6] text-[#151412] hover:bg-[#E4DFD5]"
                                }`}
                              >
                                <span>BUSINESS EMAIL</span>
                                <span
                                  className={`w-2 h-2 ${
                                    formData.emailMode === "business"
                                      ? "bg-[#2554E8]"
                                      : "bg-[#151412]/20"
                                  }`}
                                />
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setStepError("");
                                  setFormData({ ...formData, emailMode: "personal" });
                                }}
                                className={`px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-between ${
                                  formData.emailMode === "personal"
                                    ? "bg-[#151412] text-[#EFECE6]"
                                    : "bg-[#EFECE6] text-[#151412] hover:bg-[#E4DFD5]"
                                }`}
                              >
                                <span>NO BUSINESS EMAIL YET (PERSONAL)</span>
                                <span
                                  className={`w-2 h-2 ${
                                    formData.emailMode === "personal"
                                      ? "bg-[#2554E8]"
                                      : "bg-[#151412]/20"
                                  }`}
                                />
                              </button>
                            </div>

                            <input
                              type="email"
                              autoFocus
                              value={formData.email}
                              onChange={(e) => {
                                setStepError("");
                                setFormData({ ...formData, email: e.target.value });
                              }}
                              onKeyDown={handleKeyAdvance}
                              placeholder={
                                formData.emailMode === "business"
                                  ? "e.g. founder@yourcompany.com"
                                  : "e.g. ananya@gmail.com"
                              }
                              className="w-full px-5 py-4 bg-[#EFECE6] border border-[#151412]/30 focus:border-[#2554E8] text-[#151412] placeholder:text-[#282D3B]/40 focus:outline-none font-sans text-lg font-bold"
                            />

                            {formData.emailMode === "business" &&
                              isPersonalEmailDomain(formData.email) && (
                                <div className="p-4 bg-[#EFECE6] border border-[#151412] border-l-4 border-l-[#2554E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <p className="font-sans text-xs text-[#151412] leading-relaxed">
                                    That looks like a personal webmail domain. Use a
                                    company domain email or switch to Personal Email.
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setStepError("");
                                      setFormData((prev) => ({
                                        ...prev,
                                        emailMode: "personal",
                                      }));
                                    }}
                                    className="px-3.5 py-2 bg-[#2554E8] hover:bg-[#151412] text-white font-mono text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer shrink-0"
                                  >
                                    USE PERSONAL EMAIL
                                  </button>
                                </div>
                              )}
                          </div>
                        )}

                        {/* STEP 06: BUSINESS STAGE & NAME */}
                        {stepIndex === 5 && (
                          <div className="space-y-6">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                Where Is Your Venture Right Now?
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                Choose your stage and optionally add your brand or company
                                name.
                              </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {(
                                ["Planning to Start", "Existing Business"] as const
                              ).map((stage) => {
                                const isSel = formData.businessType === stage;
                                return (
                                  <button
                                    key={stage}
                                    type="button"
                                    onClick={() =>
                                      setFormData({ ...formData, businessType: stage })
                                    }
                                    className={`p-5 text-left border transition-colors cursor-pointer flex items-center justify-between ${
                                      isSel
                                        ? "bg-[#151412] text-[#EFECE6] border-[#151412]"
                                        : "bg-[#EFECE6] text-[#151412] border-[#151412]/20 hover:border-[#2554E8]"
                                    }`}
                                  >
                                    <span className="font-sans font-black text-base uppercase tracking-tight">
                                      {stage}
                                    </span>
                                    <span
                                      className={`w-3 h-3 border ${
                                        isSel
                                          ? "bg-[#2554E8] border-[#2554E8]"
                                          : "border-[#151412]/30"
                                      }`}
                                    />
                                  </button>
                                );
                              })}
                            </div>

                            <div>
                              <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#282D3B] mb-2">
                                BUSINESS / BRAND NAME (OPTIONAL)
                              </label>
                              <input
                                type="text"
                                value={formData.businessName}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    businessName: e.target.value,
                                  })
                                }
                                onKeyDown={handleKeyAdvance}
                                placeholder="e.g. Nexus Enterprises (or leave blank if naming)"
                                className="w-full px-5 py-4 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-[#151412] placeholder:text-[#282D3B]/45 focus:outline-none text-sm font-semibold"
                              />
                            </div>
                          </div>
                        )}

                        {/* STEP 07: PREFERRED CONTACT TIME */}
                        {stepIndex === 6 && (
                          <div className="space-y-6">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                Preferred Time For A Quick Call?
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                Pick the window that fits your day best.
                              </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {CONTACT_TIME_OPTIONS.map((slot) => {
                                const isSel = formData.preferredTime === slot;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => {
                                      setStepError("");
                                      setFormData({ ...formData, preferredTime: slot });
                                    }}
                                    className={`p-5 text-left border transition-colors cursor-pointer flex items-center justify-between ${
                                      isSel
                                        ? "bg-[#151412] text-[#EFECE6] border-[#151412]"
                                        : "bg-[#EFECE6] text-[#151412] border-[#151412]/20 hover:border-[#2554E8]"
                                    }`}
                                  >
                                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                                      {slot}
                                    </span>
                                    <span
                                      className={`w-3 h-3 border ${
                                        isSel
                                          ? "bg-[#2554E8] border-[#2554E8]"
                                          : "border-[#151412]/30"
                                      }`}
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* STEP 08: PROJECT DETAILS & SUBMIT */}
                        {stepIndex === 7 && (
                          <div className="space-y-5">
                            <div>
                              <h2 className="font-sans font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#151412] mb-2">
                                Tell Us About Your Project Or Idea
                              </h2>
                              <p className="font-sans text-sm text-[#282D3B]">
                                Share your goals, timeline, or current challenges so our
                                specialists prepare before calling.
                              </p>
                            </div>

                            <textarea
                              rows={5}
                              autoFocus
                              value={formData.details}
                              onChange={(e) => {
                                setStepError("");
                                setFormData({ ...formData, details: e.target.value });
                              }}
                              placeholder="Example: Launching a D2C skincare brand next month. Need trademark filing, brand packaging identity, Next.js storefront, and Instagram launch plan..."
                              className="w-full p-5 bg-[#EFECE6] border border-[#151412]/30 focus:border-[#2554E8] text-[#151412] placeholder:text-[#282D3B]/45 focus:outline-none text-sm font-medium leading-relaxed resize-none"
                            />

                            {/* DPDP Act, 2023 Point-of-Collection Notice & Affirmative Consent */}
                            <div className="p-4 sm:p-5 bg-[#EFECE6] border border-[#151412]/20 space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#2554E8]">
                                  DATA NOTICE · INDIA DPDP ACT, 2023
                                </span>
                                <Link
                                  href="/privacy"
                                  className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#151412] underline hover:text-[#2554E8]"
                                >
                                  PRIVACY &amp; ERASURE
                                </Link>
                              </div>

                              <p className="font-sans text-xs text-[#282D3B] leading-relaxed">
                                We collect your name, Indian mobile/WhatsApp number, email,
                                and project brief strictly to evaluate and respond to your
                                enquiry. You can withdraw consent or erase your details
                                anytime on our{" "}
                                <Link
                                  href="/privacy"
                                  className="text-[#2554E8] underline font-semibold"
                                >
                                  Privacy &amp; Data Erasure desk
                                </Link>
                                .
                              </p>

                              <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
                                <input
                                  type="checkbox"
                                  checked={formData.consentAccepted}
                                  onChange={(e) => {
                                    setStepError("");
                                    setFormData({
                                      ...formData,
                                      consentAccepted: e.target.checked,
                                    });
                                  }}
                                  className="mt-0.5 h-4 w-4 accent-[#2554E8] cursor-pointer shrink-0 rounded-none"
                                />
                                <span className="font-sans text-xs font-semibold text-[#151412] leading-snug">
                                  I consent to OneNexus processing the details entered above
                                  solely to respond to this enquiry.
                                </span>
                              </label>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Error + Bottom Step Controls */}
                    <div className="mt-8 pt-6 border-t border-[#151412]/15">
                      {stepError && (
                        <div className="mb-4 p-3.5 bg-[#151412] text-[#EFECE6] border-l-4 border-[#2554E8] font-mono text-xs font-bold uppercase tracking-wider">
                          {stepError}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          disabled={stepIndex === 0 || isSubmitting}
                          onClick={() => goToStep(stepIndex - 1)}
                          className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#EFECE6] border border-[#151412]/25 hover:border-[#151412] text-[#151412] font-mono text-xs font-bold uppercase tracking-widest transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
                        >
                          <ArrowLeft size={14} />
                          <span>PREVIOUS</span>
                        </button>

                        {stepIndex < INTAKE_STEPS.length - 1 ? (
                          <button
                            type="button"
                            onClick={advanceStep}
                            className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#151412] hover:bg-[#2554E8] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer group"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 bg-[#2554E8] group-hover:bg-white transition-colors"
                            />
                            <span>NEXT FIELD</span>
                            <ArrowRight size={14} />
                          </button>
                        ) : (
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#2554E8] hover:bg-[#151412] disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                          >
                            <span>
                              {isSubmitting ? "SENDING ENQUIRY..." : "SUBMIT ENQUIRY"}
                            </span>
                            <ArrowUpRight size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* ========================================================= */}
            {/* RIGHT RAIL: LIVE BRIEF DOSSIER + DIRECT ONENEXUS DESK     */}
            {/* ========================================================= */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Live Audit Ledger */}
              <div className="bg-[#F4F0EA] border border-[#151412]">
                <div className="px-6 py-4 bg-[#EFECE6] border-b border-[#151412] flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#151412] block">
                      LIVE INTAKE DOSSIER
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#282D3B]/65">
                      TAB DRAFT AUTO-SAVED (30M)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {maxUnlockedStep > 0 && !submitted && (
                      <button
                        type="button"
                        onClick={handleResetEnquiry}
                        className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#282D3B]/75 hover:text-[#2554E8] underline cursor-pointer"
                      >
                        RESET
                      </button>
                    )}
                    <span className="font-mono text-[10px] font-bold text-[#2554E8]">
                      {dossierSummaryRows.filter((r) => r.filled).length}/
                      {INTAKE_STEPS.length}
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-[#151412]/10">
                  {dossierSummaryRows.map((row) => {
                    const clickable = row.idx <= maxUnlockedStep && !submitted;
                    const isCurrent = row.idx === stepIndex && !submitted;
                    return (
                      <button
                        key={row.label}
                        type="button"
                        disabled={!clickable}
                        onClick={() => goToStep(row.idx)}
                        className={`w-full px-6 py-3.5 text-left flex items-center justify-between gap-4 transition-colors ${
                          clickable
                            ? "cursor-pointer hover:bg-[#EFECE6]"
                            : "cursor-default"
                        } ${isCurrent ? "bg-[#EFECE6]" : ""}`}
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#282D3B]/65 block">
                            0{row.idx + 1} · {row.label}
                          </span>
                          <span
                            className={`font-sans text-xs font-bold block truncate ${
                              row.filled ? "text-[#151412]" : "text-[#282D3B]/40"
                            }`}
                          >
                            {row.value || "Pending"}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 shrink-0 ${
                            isCurrent
                              ? "bg-[#2554E8]"
                              : row.filled
                                ? "bg-[#151412]"
                                : "bg-[#151412]/15"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Contact Ink Box */}
              <div className="relative p-7 sm:p-8 bg-[#151412] text-[#EFECE6] border border-[#151412] space-y-6">
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#2554E8]"
                />

                <div>
                  <span className="font-mono text-[11px] text-[#9DB4F5] uppercase tracking-[0.2em] font-extrabold block mb-2">
                    DIRECT CHANNELS
                  </span>
                  <h3 className="font-sans font-black text-2xl uppercase tracking-tight">
                    Reach OneNexus
                  </h3>
                </div>

                {/* Email */}
                <div className="pt-5 border-t border-white/12 space-y-2">
                  <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest block font-bold">
                    OFFICIAL EMAIL
                  </span>
                  <a
                    href="mailto:onenexus789@gmail.com"
                    className="font-sans font-bold text-base text-white hover:text-[#9DB4F5] transition-colors flex items-center gap-2"
                  >
                    <Mail size={16} className="text-[#2554E8]" />
                    <span>onenexus789@gmail.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-[11px] font-mono font-bold text-[#9DB4F5] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedEmail ? "COPIED" : "COPY EMAIL"}</span>
                  </button>
                </div>

                {/* WhatsApp Desk */}
                <div className="pt-5 border-t border-white/12 space-y-2.5">
                  <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest block font-bold">
                    WHATSAPP DESK
                  </span>
                  <a
                    href={getWhatsAppUrl(
                      "Hi OneNexus! I am on your contact page and would like to discuss my business requirements."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2554E8] hover:bg-white hover:text-[#151412] text-white font-mono text-xs uppercase tracking-widest font-bold transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>CHAT ON WHATSAPP</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                {/* Pan-India Desk */}
                <div className="pt-5 border-t border-white/12 space-y-1.5">
                  <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest block font-bold">
                    PAN-INDIA COVERAGE
                  </span>
                  <Link
                    href="/services"
                    className="font-mono text-xs font-bold text-[#9DB4F5] hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <Globe size={14} className="text-[#2554E8]" />
                    <span>onenexusdigi.com</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
  );
}

export default function ContactPage() {
  const router = useRouter();
  const isClient = useIsClient();

  const initialQueryService =
    router.isReady && router.query.service
      ? Array.isArray(router.query.service)
        ? router.query.service[0] ?? ""
        : router.query.service
      : "";

  return (
    <>
      <Head>
        <title>Contact Us — OneNexus | Enquiry & Digital Growth Partner</title>
        <meta
          name="description"
          content="Submit a step-by-step project enquiry with OneNexus across AI Services, Branding, Design, Social Media, Website Engineering, and Legal foundations."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/onenexus-logo-bckgr.png" />
      </Head>

      <CustomCursor />

      <div className="min-h-screen bg-[#EFECE6] text-[#151412] selection:bg-[#2554E8] selection:text-white font-sans relative overflow-x-hidden pt-20">
        <Navbar />

        {/* Architectural Vertical Column Hairlines */}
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
          {/* Masthead Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#151412]/12 mb-10">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#2554E8] rounded-none" />
              <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#151412]">
                STEP-BY-STEP ENQUIRY
              </span>
            </div>
            <span className="font-mono text-xs sm:text-sm text-[#2554E8] tracking-widest uppercase font-bold">
              [ DIRECT PARTNER REVIEW ]
            </span>
          </div>

          {/* Editorial Headline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 pb-10 border-b border-[#151412]/12">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-sans font-black tracking-tighter leading-[0.9] text-[#151412] uppercase">
                Start Your{" "}
                <span className="text-[#2554E8] block sm:inline">
                  Growth Brief.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="font-sans text-sm sm:text-base text-[#282D3B] leading-relaxed">
                Complete one quick step at a time—your next field unlocks as soon as you
                confirm the current step. Takes under two minutes.
              </p>
            </div>
          </div>

          {isClient ? (
            <ContactIntakeWorkspace initialQueryService={initialQueryService} />
          ) : (
            <div className="h-[460px] bg-[#F4F0EA] border border-[#151412]" />
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
