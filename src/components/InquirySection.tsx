import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, MessageSquare, RotateCcw } from "lucide-react";
import { BRAND_NAME, STUDIO_CONTACT } from "../config/brand";

interface InquirySectionProps {
  prefilledScope: string;
  prefillVersion: number;
  onOpenConcierge: () => void;
}

interface FormErrors {
  name?: string;
  contact?: string;
  scope?: string;
  brief?: string;
}

export function InquirySection({
  prefilledScope,
  prefillVersion,
  onOpenConcierge,
}: InquirySectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [scope, setScope] = useState("Custom Motion Site · 24/7 AI Agent");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefillBanner, setPrefillBanner] = useState(false);

  useEffect(() => {
    if (prefillVersion > 0 && prefilledScope) {
      setScope(prefilledScope);
      setSubmitted(false);
      setPrefillBanner(true);
      setErrors((prev) => ({ ...prev, scope: undefined }));
    }
  }, [prefilledScope, prefillVersion]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name or studio name.";
    }
    const cleanContact = contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const looksLikePhone = /^[+\d][\d\s\-()]{7,}$/.test(cleanContact);
    if (!looksLikeEmail && !looksLikePhone) {
      next.contact = "Enter a valid email address or WhatsApp number.";
    }
    if (scope.trim().length < 3) {
      next.scope = "Please specify your target deliverables or project scope.";
    }
    if (brief.trim().length < 12) {
      next.brief = "Share at least a short sentence about your goals or launch window.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
    setPrefillBanner(false);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setContact("");
    setBrief("");
    setErrors({});
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Contact & Direct Context */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
                <span className="font-mono text-[#D8C39E]">05.</span>
                <span>Private Commission</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_CONTACT.responseSla}</span>
              </div>
              <h2
                id="inquiry-heading"
                className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.06] text-[#F4F2ED]"
              >
                Begin an architectural brief with {BRAND_NAME}.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#9A9893]">
                Tell us what you are building — whether a luxury clinic flagship, an applied AI
                cohort platform, or a nocturnal 3D residence gallery. We review every inquiry
                personally.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/[0.08] pt-6 text-[13.5px]">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                <span className="text-[#9A9893]">Direct Atelier Desk</span>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="font-mono text-[#F4F2ED] hover:text-[#D8C39E] transition-colors"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                <span className="text-[#9A9893]">WhatsApp Concierge</span>
                <span className="font-mono text-[#F4F2ED] tabular-nums">
                  {STUDIO_CONTACT.whatsappDisplay}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                <span className="text-[#9A9893]">Studio Presence</span>
                <span className="text-[#F4F2ED]">{STUDIO_CONTACT.cities.join(" · ")}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#9A9893]">Studio Hours</span>
                <span className="text-[#C8C5BE]">{STUDIO_CONTACT.hours}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenConcierge}
              className="inline-flex items-center gap-2 rounded-full bg-[#0E1014] border border-white/[0.12] px-5 py-3 text-[13.5px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/55 transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-[#D8C39E]" aria-hidden="true" />
              <span>Prefer a guided conversation? Open Studio AI</span>
            </button>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0E1014] border border-white/[0.08] p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 space-y-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#D8C39E]/15 border border-[#D8C39E]/40 text-[#D8C39E]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[12px] text-[#D8C39E]">
                    Brief Received · {STUDIO_CONTACT.responseSla}
                  </span>
                  <h3 className="mt-2 font-serif text-[2.1rem] font-light leading-[1.1] text-[#F4F2ED]">
                    Thank you, {name.trim()}. Your dossier is queued for partner review.
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#9A9893]">
                    We will reach out via <span className="text-[#F4F2ED]">{contact.trim()}</span>{" "}
                    with an architectural outline and recommended kickoff window.
                  </p>
                </div>

                <div className="rounded-xl bg-[#07080A] border border-white/[0.08] p-4 space-y-2 text-[13px]">
                  <div>
                    <span className="text-[#9A9893]">Selected Scope: </span>
                    <span className="text-[#F4F2ED]">{scope}</span>
                  </div>
                  <div>
                    <span className="text-[#9A9893]">Project Brief: </span>
                    <span className="text-[#C8C5BE]">{brief}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/55 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Submit Another Brief</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {prefillBanner && (
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-[#D8C39E]/10 border border-[#D8C39E]/30 px-4 py-3 text-[13px] text-[#F4F2ED]">
                    <span>Your selected scope has been pre-filled below.</span>
                    <button
                      type="button"
                      onClick={() => setPrefillBanner(false)}
                      className="text-[12px] text-[#D8C39E] hover:underline cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[13px] font-medium text-[#F4F2ED]"
                    >
                      Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Aarav Mehta / Studio Name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-xl bg-[#07080A] border border-white/[0.1] px-4 py-3 text-[14px] text-[#F4F2ED] placeholder:text-[#6B6A66] focus:border-[#D8C39E]/70 focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E69F45]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-[13px] font-medium text-[#F4F2ED]"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder="you@domain.com or +91 98..."
                      aria-invalid={Boolean(errors.contact)}
                      className="mt-2 w-full rounded-xl bg-[#07080A] border border-white/[0.1] px-4 py-3 text-[14px] text-[#F4F2ED] placeholder:text-[#6B6A66] focus:border-[#D8C39E]/70 focus:outline-none transition-colors"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E69F45]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-scope"
                    className="block text-[13px] font-medium text-[#F4F2ED]"
                  >
                    Project Scope
                  </label>
                  <input
                    id="inquiry-scope"
                    type="text"
                    value={scope}
                    onChange={(e) => {
                      setScope(e.target.value);
                      if (errors.scope) setErrors((prev) => ({ ...prev, scope: undefined }));
                    }}
                    placeholder="Custom Motion Site, 24/7 AI Agent, 3D Walkthrough..."
                    aria-invalid={Boolean(errors.scope)}
                    className="mt-2 w-full rounded-xl bg-[#07080A] border border-white/[0.1] px-4 py-3 text-[14px] text-[#F4F2ED] placeholder:text-[#6B6A66] focus:border-[#D8C39E]/70 focus:outline-none transition-colors"
                  />
                  {errors.scope && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E69F45]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.scope}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block text-[13px] font-medium text-[#F4F2ED]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                    }}
                    placeholder="Share your brand context, desired launch window, and any AI, payment, or 3D goals..."
                    aria-invalid={Boolean(errors.brief)}
                    className="mt-2 w-full rounded-xl bg-[#07080A] border border-white/[0.1] px-4 py-3 text-[14px] text-[#F4F2ED] placeholder:text-[#6B6A66] focus:border-[#D8C39E]/70 focus:outline-none transition-colors resize-y"
                  />
                  {errors.brief && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E69F45]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[12.5px] text-[#9A9893]">
                    No automated spam — reviewed directly by studio leads.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-[#D8C39E] px-7 py-3.5 text-[14px] font-medium text-[#07080A] hover:bg-[#E7D8BC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Architectural Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
