import { useMemo } from "react";
import { ArrowRight, Check } from "lucide-react";

export interface DeliverableOption {
  id: string;
  label: string;
  subtitle: string;
  phaseNote: string;
  stage: "build" | "extras";
}

export const DELIVERABLE_OPTIONS: DeliverableOption[] = [
  {
    id: "website",
    label: "Website",
    subtitle: "Designed, built and launched on your domain",
    phaseNote: "Every page designed and built",
    stage: "build",
  },
  {
    id: "tool",
    label: "Calculator or price guide",
    subtitle: "Answers the question people usually call about",
    phaseNote: "your calculator or price guide",
    stage: "build",
  },
  {
    id: "enquiries",
    label: "Enquiry form and inbox",
    subtitle: "Messages saved to a private page only you can open",
    phaseNote: "Your enquiry form and private inbox",
    stage: "extras",
  },
  {
    id: "film",
    label: "Launch film",
    subtitle: "15 to 30 seconds, made with AI tools",
    phaseNote: "your launch film",
    stage: "extras",
  },
  {
    id: "walkthrough",
    label: "3D walkthrough",
    subtitle: "In progress. Ask us if we are ready for yours",
    phaseNote: "a 3D walkthrough, if we are ready for it",
    stage: "build",
  },
];

export type TimelinePace = "quick" | "standard" | "larger";

const TIMELINE_OPTIONS: {
  id: TimelinePace;
  label: string;
  window: string;
  note: string;
}[] = [
  { id: "quick", label: "Quick", window: "3 – 4 weeks", note: "One page, a tight scope" },
  { id: "standard", label: "Standard", window: "6 – 8 weeks", note: "A full site with one or two tools" },
  { id: "larger", label: "Larger", window: "10 – 12 weeks", note: "Several pages, films or 3D" },
];

interface ScopeExplorerProps {
  selectedDeliverables: string[];
  onToggleDeliverable: (id: string) => void;
  timeline: TimelinePace;
  onChangeTimeline: (pace: TimelinePace) => void;
  onSendToInquiry: (summary: string) => void;
}

export function ScopeExplorer({
  selectedDeliverables,
  onToggleDeliverable,
  timeline,
  onChangeTimeline,
  onSendToInquiry,
}: ScopeExplorerProps) {
  const activeItems = useMemo(
    () => DELIVERABLE_OPTIONS.filter((opt) => selectedDeliverables.includes(opt.id)),
    [selectedDeliverables]
  );

  const selectedPace =
    TIMELINE_OPTIONS.find((t) => t.id === timeline) ?? TIMELINE_OPTIONS[1];

  const phases = useMemo(() => {
    const chosen = activeItems.length > 0 ? activeItems : [DELIVERABLE_OPTIONS[0]];
    const notes = (stage: DeliverableOption["stage"]) => {
      const text = chosen
        .filter((i) => i.stage === stage)
        .map((i) => i.phaseNote)
        .join(", then ");
      return text && text[0].toUpperCase() + text.slice(1) + ".";
    };
    const timing = {
      quick: ["Week 1", "Weeks 2 – 3", "Week 4"],
      standard: ["Weeks 1 – 2", "Weeks 3 – 6", "Weeks 7 – 8"],
      larger: ["Weeks 1 – 2", "Weeks 3 – 9", "Weeks 10 – 12"],
    }[timeline];

    return [
      {
        title: "Plan and design",
        timing: timing[0],
        detail: "We agree what the site must answer first, then show you the real look.",
      },
      {
        title: "Build",
        timing: timing[1],
        detail: notes("build") || "We build and test each part on phones and computers.",
      },
      {
        title: "Finish and launch",
        timing: timing[2],
        detail: `${notes("extras")} Final checks, launch and handover.`.trim(),
      },
    ];
  }, [activeItems, timeline]);

  const buildSummaryText = () => {
    const names = activeItems.length > 0 ? activeItems.map((i) => i.label).join(", ") : "Website";
    return `${names} (${selectedPace.label.toLowerCase()}, ${selectedPace.window})`;
  };

  return (
    <section
      id="plan"
      aria-labelledby="scope-explorer-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-[740px]">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
            <span className="font-mono text-[#D8C39E]">03.</span>
            <span>Plan a project</span>
            <span aria-hidden="true">·</span>
            <span>A guide, not a quote</span>
          </div>
          <h2
            id="scope-explorer-heading"
            className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
          >
            What would yours look like?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Deliverables Toggle Grid */}
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#F4F2ED]">1. Choose what you need</span>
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
                2. Choose a pace
              </span>
              <div
                role="radiogroup"
                aria-label="Pace"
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
                      <span className="block font-mono text-[12.5px] text-[#D8C39E] tabular-nums">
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
                <span className="text-[12px] text-[#9A9893]">Your rough plan</span>
                <h3 className="mt-1 font-serif text-[1.75rem] font-normal leading-[1.12] text-[#F4F2ED]">
                  {selectedPace.label}
                </h3>
              </div>
              <div className="text-right">
                <span className="block font-mono text-[12px] text-[#9A9893]">Rough time</span>
                <span className="font-mono text-[14px] text-[#D8C39E] tabular-nums">
                  {selectedPace.window}
                </span>
              </div>
            </div>

            {/* Active Deliverable Lineup (Unboxed text separated by typographic dots) */}
            <div className="text-[13px] leading-[1.6] text-[#C8C5BE]">
              <span className="text-[#9A9893]">Includes: </span>
              {activeItems.length > 0
                ? activeItems.map((i) => i.label).join(" · ")
                : "choose at least one item"}
            </div>

            {/* Phase Breakdown */}
            <div className="space-y-4">
              {phases.map((phase, i) => (
                <div
                  key={phase.title}
                  className="border-t border-white/[0.07] pt-4 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-center justify-between text-[12.5px] font-mono">
                    <span className="text-[#D8C39E]">Step {i + 1}</span>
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
                <span>Send this plan to us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-center text-[12.5px] text-[#9A9893]">
                We send a price after reading your message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
