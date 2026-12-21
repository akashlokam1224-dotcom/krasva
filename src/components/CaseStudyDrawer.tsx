import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, MessageSquare, Monitor, Smartphone, X } from "lucide-react";
import type { ConceptProof } from "../data/proofs";
import { useDrawerPresence } from "../lib/useDrawerPresence";
import { ConceptMockup } from "./ConceptMockup";

interface CaseStudyDrawerProps {
  proof: ConceptProof | null;
  onClose: () => void;
  onPrefillInquiry: (scopeSummary: string, presetIds?: string[]) => void;
  onAskConcierge: (prompt: string) => void;
}

export function CaseStudyDrawer({
  proof: proofProp,
  onClose,
  onPrefillInquiry,
  onAskConcierge,
}: CaseStudyDrawerProps) {
  const [viewport, setViewport] = useState<"reel" | "desktop" | "mobile">("reel");

  // Keep the last case study on screen while the drawer slides out
  const lastProof = useRef<ConceptProof | null>(null);
  if (proofProp) lastProof.current = proofProp;
  const proof = proofProp ?? lastProof.current;
  const { mounted, shown } = useDrawerPresence(Boolean(proofProp));

  useEffect(() => {
    if (!proofProp) return;
    setViewport(proofProp.mediaUrl ? "reel" : "desktop");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [proofProp, onClose]);

  if (!mounted || !proof) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className={`fixed inset-0 z-[70] flex justify-end bg-black/75 backdrop-blur-sm transition-opacity duration-200 ${
        shown ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`atelier-scroll relative flex h-full w-full max-w-[820px] flex-col overflow-y-auto bg-[#0B0D11] border-l border-white/[0.1] shadow-2xl transition-[translate,opacity] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:translate-x-0 motion-reduce:duration-150 ${
          shown ? "translate-x-0 duration-[400ms]" : "translate-x-full duration-[250ms] motion-reduce:opacity-0"
        }`}
      >
        {/* Sticky Drawer Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#0B0D11]/92 backdrop-blur-xl border-b border-white/[0.08] px-6 sm:px-8 py-4">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893] min-w-0">
            <span className="font-mono text-[#D8C39E] tabular-nums">{proof.index}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{proof.label}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate">{proof.city}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-[#F4F2ED] hover:border-[#D8C39E]/60 hover:bg-white/[0.05] transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Viewport Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <h2
                id="case-study-title"
                className="font-serif text-[2.2rem] sm:text-[2.65rem] font-light leading-[1.06] text-[#F4F2ED]"
              >
                {proof.title}
              </h2>
              <p className="mt-2 text-[14px] text-[#C8C5BE]">{proof.headlineSpec}</p>
            </div>

            {/* Interactive Reel / Desktop / Mobile Viewport Toggle */}
            <div
              role="group"
              aria-label="Preview viewport mode"
              className="inline-flex items-center gap-1 self-start rounded-full bg-[#12151C] border border-white/[0.09] p-1 shrink-0"
            >
              {proof.mediaUrl && (
                <button
                  type="button"
                  aria-pressed={viewport === "reel"}
                  onClick={() => setViewport("reel")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    viewport === "reel"
                      ? "bg-[#D8C39E] text-[#07080A]"
                      : "text-[#9A9893] hover:text-[#F4F2ED]"
                  }`}
                >
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reel</span>
                </button>
              )}
              <button
                type="button"
                aria-pressed={viewport === "desktop"}
                onClick={() => setViewport("desktop")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  viewport === "desktop"
                    ? "bg-[#D8C39E] text-[#07080A]"
                    : "text-[#9A9893] hover:text-[#F4F2ED]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                aria-pressed={viewport === "mobile"}
                onClick={() => setViewport("mobile")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  viewport === "mobile"
                    ? "bg-[#D8C39E] text-[#07080A]"
                    : "text-[#9A9893] hover:text-[#F4F2ED]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          {/* Interactive 16:9 Reel / Desktop / 9:16 Mobile Media Preview Stage */}
          <div className="rounded-2xl bg-[#07080A] border border-white/[0.08] p-4 sm:p-5">
            {viewport === "reel" ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08]">
                <ConceptMockup proof={proof} viewport="desktop" interactive showVideo />
              </div>
            ) : viewport === "desktop" ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08]">
                <ConceptMockup proof={proof} viewport="desktop" interactive showVideo={false} />
              </div>
            ) : (
              <div className="flex justify-center py-2">
                <div className="w-[310px] aspect-[9/16] max-h-[540px] overflow-hidden rounded-[28px] border-[3px] border-white/[0.14] bg-[#07080A] shadow-2xl">
                  <ConceptMockup proof={proof} viewport="mobile" interactive showVideo={false} />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#9A9893]">
              <span>
                {viewport === "reel"
                  ? "Recorded launch reel from the working Studio Concept Build."
                  : viewport === "desktop"
                    ? proof.interactionNotes.desktop
                    : proof.interactionNotes.mobile}
              </span>
              <span className="font-mono text-[11.5px] text-[#D8C39E]/90">
                {viewport === "reel"
                  ? "Launch Reel · 16:9"
                  : viewport === "desktop"
                    ? "Interactive · 16:9"
                    : "Mobile Frame"}
              </span>
            </div>
          </div>

          {/* Summary & Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-serif text-[1.5rem] font-normal text-[#F4F2ED]">
                Architectural Breakdown
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#B8B4AC]">{proof.summary}</p>
              <div className="space-y-4 pt-2">
                {proof.architectureHighlights.map((item) => (
                  <div key={item.heading} className="border-t border-white/[0.07] pt-3.5">
                    <h4 className="text-[14px] font-medium text-[#F4F2ED]">{item.heading}</h4>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-[#9A9893]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#0E1014] border border-white/[0.08] p-5">
                <h3 className="text-[13px] font-medium text-[#D8C39E]">System Deliverables</h3>
                <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#D4D1CA]">
                  {proof.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-[11px] text-[#D8C39E] mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onPrefillInquiry(
                      `Interested in an architecture inspired by ${proof.title} (${proof.headlineSpec}).`,
                      proof.scopePreset
                    );
                    onClose();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D8C39E] px-5 py-3 text-[13.5px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors cursor-pointer"
                >
                  <span>Build a Similar System</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAskConcierge(
                      `Walk me through the architecture behind ${proof.title}.`
                    );
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#12151C] border border-white/[0.1] px-5 py-3 text-[13.5px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/55 transition-colors cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 text-[#D8C39E]" aria-hidden="true" />
                  <span>Ask Studio AI About This</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
