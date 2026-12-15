import { useMemo } from "react";
import { ArrowRight, Check, MessageSquare } from "lucide-react";

export interface DeliverableOption {
  id: string;
  label: string;
  subtitle: string;
  phaseNote: string;
  effortWeeks: number;
}

export const DELIVERABLE_OPTIONS: DeliverableOption[] = [
  {
    id: "motion-site",
    label: "Custom Motion Site",
    subtitle: "Editorial flagship, GSAP scroll choreography & responsive system",
    phaseNote: "Flagship UI architecture, typography, and 60fps scroll stages",
    effortWeeks: 2.5,
  },
  {
    id: "ai-agent",
    label: "24/7 AI Agent",
    subtitle: "Domain-grounded concierge, lead qualification & CRM handoff",
    phaseNote: "Brand-voice AI concierge with structured brief capture",
    effortWeeks: 1.5,
  },
  {
    id: "payment-checkout",
    label: "Payment Checkout",
    subtitle: "Razorpay / Stripe priority deposits & verified webhooks",
    phaseNote: "Cryptographically verified INR / global payment flow",
    effortWeeks: 1,
  },
  {
    id: "spatial-3d",
    label: "3D Walkthrough",
    subtitle: "Interactive WebGL lighting stage & nocturnal spatial gallery",
    phaseNote: "Real-time 3-state daylight lighting stage & shader refraction",
    effortWeeks: 2.5,
  },
  {
    id: "ad-creatives",
    label: "Ad Creatives",
    subtitle: "Launch motion reels & editorial static ad systems",
    phaseNote: "Cohesive 16:9, 4:5, and 9:16 launch creative suite",
    effortWeeks: 1,
  },
];

export type TimelinePace = "sprint" | "flagship" | "atelier";

const TIMELINE_OPTIONS: {
  id: TimelinePace;
  label: string;
  window: string;
  note: string;
}[] = [
  {
    id: "sprint",
    label: "Focused Sprint",
    window: "3 – 4 Weeks",
    note: "Parallel tracks for rapid flagship launch",
  },
  {
    id: "flagship",
    label: "Flagship Cadence",
    window: "6 – 8 Weeks",
    note: "Balanced craft, testing, and AI calibration",
  },
  {
    id: "atelier",
    label: "Atelier Partnership",
    window: "10 – 12 Weeks",
    note: "Deep spatial staging, dashboards & campaign suite",
  },
];

interface ScopeExplorerProps {
  selectedDeliverables: string[];
  onToggleDeliverable: (id: string) => void;
  timeline: TimelinePace;
  onChangeTimeline: (pace: TimelinePace) => void;
  onSendToInquiry: (summary: string) => void;
  onSendToConcierge: (prompt: string) => void;
}

export function ScopeExplorer({
  selectedDeliverables,
  onToggleDeliverable,
  timeline,
  onChangeTimeline,
  onSendToInquiry,
  onSendToConcierge,
}: ScopeExplorerProps) {
  const activeItems = useMemo(
    () => DELIVERABLE_OPTIONS.filter((opt) => selectedDeliverables.includes(opt.id)),
    [selectedDeliverables]
  );

  const selectedPace =
    TIMELINE_OPTIONS.find((t) => t.id === timeline) ?? TIMELINE_OPTIONS[1];

  const recommendedTier = useMemo(() => {
    const hasSpatial = selectedDeliverables.includes("spatial-3d");
    const hasAI = selectedDeliverables.includes("ai-agent");
    const hasPayment = selectedDeliverables.includes("payment-checkout");
    if (hasSpatial || selectedDeliverables.length >= 4 || timeline === "atelier") {
      return {
        name: "Custom Atelier & Spatial Suite",
        note: "Custom multi-discipline build · 50% kickoff / 50% launch",
      };
    }
    if (hasAI || hasPayment || selectedDeliverables.length >= 2) {
      return {
        name: "Growth Web + AI System",
        note: "Conversion flagship + AI automation · Fixed quote after brief",
      };
    }
    return {
      name: "Founding Flagship Sprint",
      note: "Focused single-surface launch · Fixed quote after brief",
    };
  }, [selectedDeliverables, timeline]);

  const roadmapPhases = useMemo(() => {
    const chosen = activeItems.length > 0 ? activeItems : [DELIVERABLE_OPTIONS[0]];
    const totalEffort = chosen.reduce((acc, item) => acc + item.effortWeeks, 0);

    const discoveryLabel = timeline === "sprint" ? "Week 1" : "Weeks 1 – 2";
    const buildLabel =
      timeline === "sprint"
        ? "Weeks 2 – 3"
        : timeline === "flagship"
          ? "Weeks 3 – 6"
          : "Weeks 3 – 9";
    const launchLabel =
      timeline === "sprint"
        ? "Week 4"
        : timeline === "flagship"
          ? "Weeks 7 – 8"
          : "Weeks 10 – 12";

    const coreBuildDetails = chosen
      .filter((i) => i.id === "motion-site" || i.id === "spatial-3d")
      .map((i) => i.phaseNote);

    const automationDetails = chosen
      .filter(
        (i) => i.id === "ai-agent" || i.id === "payment-checkout" || i.id === "ad-creatives"
      )
      .map((i) => i.phaseNote);

    return {
      estimatedWeeks: Math.max(3, Math.ceil(totalEffort)),
      phases: [
        {
          step: "Phase 01",
          timing: discoveryLabel,
          title: "Architecture & Visual System",
          detail:
            "Information hierarchy, typography calibration, shader art direction, and technical specification.",
        },
        {
          step: "Phase 02",
          timing: buildLabel,
          title: "Primary Engineering & Craft",
          detail:
            coreBuildDetails.length > 0
              ? coreBuildDetails.join(" + ")
              : "Bespoke component system, responsive breakpoints, and performance tuning.",
        },
        {
          step: "Phase 03",
          timing: launchLabel,
          title: "Intelligence, Commerce & Handoff",
          detail:
            automationDetails.length > 0
              ? automationDetails.join(" + ")
              : "QA across desktop/mobile viewports, accessibility audit, and modular repo handoff.",
        },
      ],
    };
  }, [activeItems, timeline]);

  const buildSummaryText = () => {
    const names =
      activeItems.length > 0
        ? activeItems.map((i) => i.label).join(", ")
        : "Custom Motion Site";
    return `Tier: ${recommendedTier.name} | Deliverables: ${names} | Preferred Cadence: ${selectedPace.label} (${selectedPace.window})`;
  };

  return (
    <section
      id="estimator"
      aria-labelledby="scope-explorer-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-[740px]">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
            <span className="font-mono text-[#D8C39E]">03.</span>
            <span>Project Scope Explorer</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Roadmap Builder</span>
          </div>
          <h2
            id="scope-explorer-heading"
            className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
          >
            Build your project roadmap.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Deliverables Toggle Grid */}
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#F4F2ED]">1. Select Deliverables</span>
                <span className="font-mono text-[12px] text-[#9A9893] tabular-nums">
                  {selectedDeliverables.length} selected
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERABLE_OPTIONS.map((option) => {
                  const active = selectedDeliverables.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleDeliverable(option.id)}
                      className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer ${
                        active
                          ? "bg-[#12151C] border-[#D8C39E]/55"
                          : "bg-[#0E1014] border-white/[0.08] hover:border-white/[0.18]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-medium text-[#F4F2ED]">
                          {option.label}
                        </span>
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors shrink-0 ${
                            active
                              ? "bg-[#D8C39E] border-[#D8C39E] text-[#07080A]"
                              : "border-white/[0.2] text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#9A9893]">
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline Cadence Selector */}
            <div>
              <span className="block text-[13px] font-medium text-[#F4F2ED]">
                2. Target Timeline Cadence
              </span>
              <div
                role="radiogroup"
                aria-label="Target timeline cadence"
                className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {TIMELINE_OPTIONS.map((item) => {
                  const active = timeline === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onChangeTimeline(item.id)}
                      className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer ${
                        active
                          ? "bg-[#12151C] border-[#D8C39E]/55"
                          : "bg-[#0E1014] border-white/[0.08] hover:border-white/[0.18]"
                      }`}
                    >
                      <span className="block font-mono text-[11.5px] text-[#D8C39E] tabular-nums">
                        {item.window}
                      </span>
                      <span className="mt-1 block text-[14px] font-medium text-[#F4F2ED]">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[12px] leading-[1.45] text-[#9A9893]">
                        {item.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Tailored Roadmap Output */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0E1014] border border-white/[0.09] p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <span className="text-[12px] text-[#9A9893]">Tailored Studio Roadmap</span>
                <h3 className="mt-1 font-serif text-[1.75rem] font-normal leading-[1.12] text-[#F4F2ED]">
                  {selectedPace.label}
                </h3>
              </div>
              <div className="text-right">
                <span className="block font-mono text-[11px] text-[#9A9893]">Target Window</span>
                <span className="font-mono text-[14px] text-[#D8C39E] tabular-nums">
                  {selectedPace.window}
                </span>
              </div>
            </div>

            {/* Recommended Engagement Tier */}
            <div className="rounded-xl bg-[#07080A] border border-[#D8C39E]/25 px-4 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#9A9893]">
                  Recommended Tier
                </span>
                <span className="font-mono text-[10.5px] text-[#D8C39E]">Partner Quote</span>
              </div>
              <p className="mt-1 text-[14.5px] font-medium text-[#F4F2ED]">
                {recommendedTier.name}
              </p>
              <p className="mt-0.5 text-[12px] text-[#9A9893]">{recommendedTier.note}</p>
            </div>

            {/* Active Deliverable Lineup (Unboxed text separated by typographic dots) */}
            <div className="text-[13px] leading-[1.6] text-[#C8C5BE]">
              <span className="text-[#9A9893]">Included stack: </span>
              {activeItems.length > 0
                ? activeItems.map((i) => i.label).join(" · ")
                : "Select at least one deliverable to customize"}
            </div>

            {/* Phase Breakdown */}
            <div className="space-y-4">
              {roadmapPhases.phases.map((phase) => (
                <div
                  key={phase.step}
                  className="border-t border-white/[0.07] pt-4 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-center justify-between text-[11.5px] font-mono">
                    <span className="text-[#D8C39E]">{phase.step}</span>
                    <span className="text-[#9A9893] tabular-nums">{phase.timing}</span>
                  </div>
                  <h4 className="mt-1 text-[14px] font-medium text-[#F4F2ED]">{phase.title}</h4>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#9A9893]">{phase.detail}</p>
                </div>
              ))}
            </div>

            {/* One-Click Pre-fill CTAs */}
            <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
              <button
                type="button"
                onClick={() => onSendToInquiry(buildSummaryText())}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D8C39E] px-5 py-3 text-[13.5px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors cursor-pointer"
              >
                <span>Pre-fill Project Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onSendToConcierge(
                    `Build a detailed roadmap for this scope: ${buildSummaryText()}`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#12151C] border border-white/[0.1] px-5 py-3 text-[13.5px] font-medium text-[#F4F2ED] hover:border-[#D8C39E]/55 transition-colors cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-[#D8C39E]" aria-hidden="true" />
                <span>Review Scope with Studio AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
