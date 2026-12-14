import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES, type CapabilityId, type CapabilityItem } from "../data/capabilities";

interface CapabilitiesSectionProps {
  onSelectForEstimator: (capabilityId: CapabilityId) => void;
}

function CapabilitySchematic({ capability }: { capability: CapabilityItem }) {
  if (capability.visualPattern === "editorial-grid") {
    return (
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.08] p-5 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(216,195,158,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,195,158,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9A9893]">
          <span>Flagship Layout Matrix</span>
          <span className="text-[#D8C39E]">60fps Compositor</span>
        </div>
        <div className="relative z-10 grid grid-cols-12 gap-3 items-end">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-20 bg-[#D8C39E]/60 rounded-sm" />
            <div className="h-6 w-full bg-white/[0.1] rounded-sm" />
            <div className="h-2 w-4/5 bg-white/[0.06] rounded-sm" />
          </div>
          <div className="col-span-5 rounded-lg bg-[#12151C] border border-white/[0.09] p-3 space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono text-[#D8C39E]">
              <span>Checkout</span>
              <span>Verified</span>
            </div>
            <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-[#D8C39E]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (capability.visualPattern === "agent-orchestration") {
    return (
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.08] p-5 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 78% 28%, rgba(216,195,158,0.16), transparent 65%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9A9893]">
          <span>Concierge Pipeline</span>
          <span className="text-[#D8C39E]">24/7 Qualification</span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-3 items-center">
          {[
            { step: "01", label: "Visitor Intent", detail: "Domain Triage" },
            { step: "02", label: "Guardrail Match", detail: "Studio Knowledge" },
            { step: "03", label: "Action Handoff", detail: "Deposit / CRM" },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg bg-[#10131A]/90 border border-white/[0.09] p-3"
            >
              <span className="font-mono text-[10px] text-[#D8C39E] tabular-nums">
                {node.step}
              </span>
              <p className="mt-1 text-[12px] font-medium text-[#F4F2ED]">{node.label}</p>
              <p className="mt-0.5 text-[10.5px] text-[#9A9893]">{node.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (capability.visualPattern === "spatial-lighting") {
    return (
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.08] p-5 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(7,8,10,0.8) 0px, rgba(216,195,158,0.12) 10px, rgba(59,70,150,0.16) 18px, rgba(7,8,10,0.92) 26px)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#C8C5BE]">
          <span>GLSL Refraction &amp; Daylight Stage</span>
          <span className="text-[#D8C39E]">3-State Rig</span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2.5">
          {[
            { state: "Dawn", temp: "5200K", swatch: "from-[#9AB2D8]/50 to-[#141822]" },
            { state: "Golden", temp: "3200K", swatch: "from-[#E69F45]/60 to-[#1B140C]" },
            { state: "Nocturne", temp: "2700K", swatch: "from-[#3B4696]/65 to-[#0B0C14]" },
          ].map((item) => (
            <div
              key={item.state}
              className="rounded-lg bg-[#0D0F14]/90 border border-white/[0.1] p-2.5"
            >
              <div className={`h-10 w-full rounded bg-gradient-to-br ${item.swatch}`} />
              <div className="mt-2 flex items-center justify-between text-[10.5px]">
                <span className="text-[#F4F2ED]">{item.state}</span>
                <span className="font-mono text-[#9A9893] tabular-nums">{item.temp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.08] p-5 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 22% 78%, rgba(230,159,69,0.22), transparent 62%), radial-gradient(ellipse 55% 65% at 80% 24%, rgba(59,70,150,0.22), transparent 62%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9A9893]">
        <span>Campaign Frame Ratios</span>
        <span className="text-[#D8C39E]">Editorial Grade</span>
      </div>
      <div className="relative z-10 flex items-end gap-3">
        <div className="flex-1 h-24 rounded-lg bg-[#101319]/90 border border-white/[0.1] p-3 flex flex-col justify-between">
          <span className="font-mono text-[10px] text-[#D8C39E]">16:9</span>
          <span className="text-[11px] text-[#D4D1CA]">Hero Launch Film</span>
        </div>
        <div className="w-24 h-24 rounded-lg bg-[#101319]/90 border border-white/[0.1] p-3 flex flex-col justify-between">
          <span className="font-mono text-[10px] text-[#D8C39E]">4:5</span>
          <span className="text-[11px] text-[#D4D1CA]">Still Cut</span>
        </div>
        <div className="w-16 h-24 rounded-lg bg-[#101319]/90 border border-white/[0.1] p-2.5 flex flex-col justify-between">
          <span className="font-mono text-[10px] text-[#D8C39E]">9:16</span>
          <span className="text-[10.5px] text-[#D4D1CA]">Reel</span>
        </div>
      </div>
    </div>
  );
}

export function CapabilitiesSection({ onSelectForEstimator }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityId>("web-apps");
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
            <span>Four Integrated Disciplines</span>
          </div>
          <h2
            id="capabilities-heading"
            className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
          >
            One multidisciplinary team from first refraction to production handoff.
          </h2>
        </div>

        {/* Interactive 4-Tab Selector + Morphing Live Preview Panel */}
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
                        selected ? "text-[#D8C39E] opacity-100" : "text-[#9A9893] opacity-0 group-hover:opacity-70"
                      }`}
                    >
                      Selected
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-[1.6rem] font-normal leading-[1.15] text-[#F4F2ED]">
                    {cap.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#9A9893]">
                    {cap.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Live Morphing Architectural Preview Panel */}
          <div
            role="tabpanel"
            id={`capability-panel-${active.id}`}
            aria-labelledby={`capability-tab-${active.id}`}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0E1014] border border-white/[0.08] p-6 sm:p-8"
          >
            <div key={active.id} className="space-y-6">
              {/* Visual Schematic */}
              <CapabilitySchematic capability={active} />

              {/* Copy & Architecture Highlights */}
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
