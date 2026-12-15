import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { CAPABILITIES, type CapabilityId, type CapabilityItem } from "../data/capabilities";

interface CapabilitiesSectionProps {
  onSelectForEstimator: (capabilityId: CapabilityId) => void;
}

const AI_SCENARIOS = [
  {
    id: "clinic",
    label: "Clinic Booking",
    question: "“Do porcelain veneers need multiple visits? What is the consultation fee?”",
    answer: "2 visits · ₹500 priority slot deposit via Razorpay UPI",
    action: "Slot locked + WhatsApp confirmation sent",
  },
  {
    id: "cohort",
    label: "Cohort Advisor",
    question: "“I build React apps—should I join the Weekend Workshop or 4-Week Cohort?”",
    answer: "Matched: 4-Week Production AI Cohort (₹24,999)",
    action: "Issued onboarding pass + .ics invite",
  },
  {
    id: "spatial",
    label: "3D Brief",
    question: "“Looking for a nocturnal penthouse walkthrough in Mumbai, 3,200 sq ft.”",
    answer: "Estimated band generated · Daylight + Cove lighting scope",
    action: "Dossier routed to partner calendar",
  },
] as const;

type LightingState = "dusk" | "night";

function CapabilityStage({ capability }: { capability: CapabilityItem }) {
  const [webPlate, setWebPlate] = useState<"veda" | "sutra">("veda");
  const [aiScenarioIdx, setAiScenarioIdx] = useState(0);
  const [lightingMode, setLightingMode] = useState<LightingState>("night");
  const [splitPct, setSplitPct] = useState(52);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 4, ry: x * 5 });
  };

  if (capability.visualPattern === "editorial-grid") {
    const activeSrc =
      webPlate === "veda" ? "/media/showcase/veda-atelier.jpg" : "/media/showcase/sutra-desk.jpg";
    return (
      <div className="relative h-60 sm:h-64 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.1]">
        <img
          src={activeSrc}
          alt={webPlate === "veda" ? "Veda Luxury Flagship UI" : "Sutra Cohort Console"}
          className="h-full w-full object-cover transition-all duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-[#07080A]/25 to-[#07080A]/55"
        />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#D8C39E] bg-[#07080A]/80 backdrop-blur-md border border-white/[0.1] rounded-full px-3 py-1">
            {webPlate === "veda" ? "Luxury Flagship" : "Editorial Console"}
          </span>
          <div className="inline-flex rounded-full bg-[#07080A]/85 backdrop-blur-md border border-white/[0.12] p-0.5">
            <button
              type="button"
              onClick={() => setWebPlate("veda")}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                webPlate === "veda" ? "bg-[#D8C39E] text-[#07080A]" : "text-[#C8C5BE]"
              }`}
            >
              Flagship
            </button>
            <button
              type="button"
              onClick={() => setWebPlate("sutra")}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                webPlate === "sutra" ? "bg-[#D8C39E] text-[#07080A]" : "text-[#C8C5BE]"
              }`}
            >
              Console
            </button>
          </div>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-[12px] text-[#F4F2ED]">
          <span>
            {webPlate === "veda"
              ? "Lenis scroll + verified Razorpay ₹500 booking deposit"
              : "Swiss grid curriculum + signed INR seat checkout"}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[#D8C39E]">60fps</span>
        </div>
      </div>
    );
  }

  if (capability.visualPattern === "agent-orchestration") {
    const scenario = AI_SCENARIOS[aiScenarioIdx];
    return (
      <div className="relative min-h-[15.5rem] w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.1] p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 82% 22%, rgba(216,195,158,0.14), transparent 65%)",
          }}
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#D8C39E]">Live Triage Simulator</span>
          <div className="flex flex-wrap gap-1.5">
            {AI_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAiScenarioIdx(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  idx === aiScenarioIdx
                    ? "bg-[#D8C39E] text-[#07080A]"
                    : "bg-[#12151C] text-[#9A9893] border border-white/[0.08] hover:text-[#F4F2ED]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 space-y-2.5">
          <div className="rounded-lg bg-[#0E1014] border border-white/[0.08] px-3.5 py-2.5 text-[12.5px] text-[#E4E1DA]">
            {scenario.question}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[#11141B] border border-[#D8C39E]/25 px-3.5 py-2.5">
              <span className="block font-mono text-[10px] text-[#D8C39E]">01 · Grounded Reply</span>
              <span className="mt-1 block text-[12px] text-[#F4F2ED]">{scenario.answer}</span>
            </div>
            <div className="rounded-lg bg-[#11141B] border border-white/[0.09] px-3.5 py-2.5">
              <span className="block font-mono text-[10px] text-[#9A9893]">02 · Automated Action</span>
              <span className="mt-1 block text-[12px] text-[#D4D1CA]">{scenario.action}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (capability.visualPattern === "spatial-lighting") {
    const rightSrc =
      lightingMode === "night" ? "/media/showcase/kona-night.jpg" : "/media/showcase/kona-dusk.jpg";
    return (
      <div
        onMouseMove={handleTiltMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.1] select-none transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Base Layer: Dusk / Nocturne 2700K */}
        <img
          src={rightSrc}
          alt={lightingMode === "night" ? "2700K Nocturne Lighting" : "3200K Golden Dusk Lighting"}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Clipped Layer: Morning Daylight 5200K */}
        <img
          src="/media/showcase/kona-morning.jpg"
          alt="5200K Morning Daylight"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        />

        {/* Split Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-[#D8C39E] shadow-[0_0_16px_rgba(216,195,158,0.8)]"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-[#07080A]/90 border border-[#D8C39E] text-[#D8C39E]">
            <MoveHorizontal className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Accessible Range Input Overlay for Dragging Split */}
        <input
          type="range"
          min={10}
          max={90}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          aria-label="Compare morning daylight and evening architectural lighting"
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />

        {/* Top Controls */}
        <div className="relative z-20 pointer-events-none flex items-center justify-between gap-2 p-3.5">
          <span className="font-mono text-[11px] text-[#F4F2ED] bg-[#07080A]/75 backdrop-blur-md border border-white/[0.12] rounded-full px-2.5 py-1">
            Morning 5200K
          </span>
          <div className="pointer-events-auto inline-flex rounded-full bg-[#07080A]/85 backdrop-blur-md border border-white/[0.12] p-0.5">
            <button
              type="button"
              onClick={() => setLightingMode("dusk")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                lightingMode === "dusk" ? "bg-[#D8C39E] text-[#07080A]" : "text-[#C8C5BE]"
              }`}
            >
              Dusk 3200K
            </button>
            <button
              type="button"
              onClick={() => setLightingMode("night")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                lightingMode === "night" ? "bg-[#D8C39E] text-[#07080A]" : "text-[#C8C5BE]"
              }`}
            >
              Nocturne 2700K
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-3.5 bottom-3 z-20 flex items-center justify-between text-[11px] text-[#F4F2ED]/90">
          <span className="rounded-full bg-[#07080A]/75 px-2.5 py-0.5 backdrop-blur-sm">
            Drag anywhere to compare lighting
          </span>
          <span className="font-mono text-[#D8C39E] bg-[#07080A]/75 px-2.5 py-0.5 rounded-full">
            {lightingMode === "night" ? "2700K Cove" : "3200K Dusk"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-60 sm:h-64 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.1] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#9A9893]">
        <span>Campaign Art Direction</span>
        <span className="text-[#D8C39E]">16:9 · 4:5 · 9:16</span>
      </div>
      <div className="grid grid-cols-12 gap-3 h-44 items-end">
        <div className="col-span-6 h-full relative overflow-hidden rounded-lg border border-white/[0.1] group">
          <img
            src="/media/showcase/kona-monolith.jpg"
            alt="16:9 Architectural Hero Cut"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2 left-2 font-mono text-[10px] text-[#F4F2ED] bg-[#07080A]/80 px-2 py-0.5 rounded">
            16:9 Film
          </span>
        </div>
        <div className="col-span-4 h-full relative overflow-hidden rounded-lg border border-white/[0.1] group">
          <img
            src="/media/showcase/veda-atelier.jpg"
            alt="4:5 Editorial Ad Frame"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2 left-2 font-mono text-[10px] text-[#F4F2ED] bg-[#07080A]/80 px-2 py-0.5 rounded">
            4:5 Still
          </span>
        </div>
        <div className="col-span-2 h-full relative overflow-hidden rounded-lg border border-white/[0.1] group">
          <img
            src="/media/showcase/sutra-desk.jpg"
            alt="9:16 Vertical Cut"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2 left-1.5 font-mono text-[10px] text-[#F4F2ED] bg-[#07080A]/80 px-1.5 py-0.5 rounded">
            9:16
          </span>
        </div>
      </div>
    </div>
  );
}

export function CapabilitiesSection({ onSelectForEstimator }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityId>("spatial-3d");
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-[740px]">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
            <span className="font-mono text-[#D8C39E]">02.</span>
            <span>Studio Capabilities</span>
            <span aria-hidden="true">·</span>
            <span>Four Disciplines</span>
          </div>
          <h2
            id="capabilities-heading"
            className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
          >
            Four disciplines, shipped as one system.
          </h2>
        </div>

        {/* Interactive 4-Tab Selector + Live Interactive Preview Panel */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 4 Clickable Capability Tabs */}
          <div
            role="tablist"
            aria-label="Studio capabilities"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {CAPABILITIES.map((cap) => {
              const selected = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`capability-panel-${cap.id}`}
                  id={`capability-tab-${cap.id}`}
                  onClick={() => setActiveId(cap.id)}
                  className={`group text-left rounded-2xl p-5 sm:p-6 border transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-[#11141A] border-[#D8C39E]/45"
                      : "bg-[#0E1014]/65 border-white/[0.08] hover:border-white/[0.18] hover:bg-[#0E1014]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        selected ? "text-[#D8C39E]" : "text-[#9A9893]"
                      }`}
                    >
                      {cap.index}
                    </span>
                    <span
                      className={`text-[12px] transition-opacity duration-200 ${
                        selected
                          ? "text-[#D8C39E] opacity-100"
                          : "text-[#9A9893] opacity-0 group-hover:opacity-70"
                      }`}
                    >
                      Active
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-[1.55rem] font-normal leading-[1.15] text-[#F4F2ED]">
                    {cap.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#9A9893]">
                    {cap.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Live Interactive Preview Panel */}
          <div
            role="tabpanel"
            id={`capability-panel-${active.id}`}
            aria-labelledby={`capability-tab-${active.id}`}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0E1014] border border-white/[0.08] p-6 sm:p-8"
          >
            <div key={active.id} className="space-y-6">
              <CapabilityStage capability={active} />

              <div>
                <div className="flex items-center gap-2 text-[12px] text-[#9A9893]">
                  <span className="font-mono text-[#D8C39E]">{active.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{active.previewTitle}</span>
                </div>
                <h3 className="mt-2 font-serif text-[2rem] font-light leading-[1.1] text-[#F4F2ED]">
                  {active.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#B8B4AC]">
                  {active.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
                <div>
                  <h4 className="text-[12.5px] font-medium text-[#D8C39E]">Core Deliverables</h4>
                  <ul className="mt-3 space-y-2 text-[13.5px] text-[#D4D1CA]">
                    {active.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-[#D8C39E]/80 text-[11px] mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[12.5px] font-medium text-[#D8C39E]">
                    Architecture Highlights
                  </h4>
                  <div className="mt-3 space-y-3">
                    {active.architectureStack.map((item) => (
                      <div key={item.layer}>
                        <span className="block font-mono text-[11px] text-[#9A9893]">
                          {item.layer}
                        </span>
                        <span className="block text-[13px] leading-[1.5] text-[#D4D1CA]">
                          {item.spec}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <span className="text-[12.5px] text-[#9A9893]">{active.previewCaption}</span>
              <button
                type="button"
                onClick={() => onSelectForEstimator(active.id)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#D8C39E] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Add to Scope Explorer</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
