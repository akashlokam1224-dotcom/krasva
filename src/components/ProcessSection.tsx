import { PROCESS_STAGES } from "../data/capabilities";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
              <span className="font-mono text-[#D8C39E]">04.</span>
              <span>Atelier Process</span>
              <span aria-hidden="true">·</span>
              <span>From Blueprint to Modular Handoff</span>
            </div>
            <h2
              id="process-heading"
              className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.06] text-[#F4F2ED]"
            >
              Measured pacing, transparent milestones, zero black boxes.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#9A9893]">
              Every build is structured in clean TypeScript modules with documented media and brand
              configuration slots so your internal team can extend or maintain the flagship without
              friction.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.index}
              className="flex flex-col justify-between rounded-2xl bg-[#0E1014] border border-white/[0.08] p-6"
            >
              <div>
                <div className="flex items-center justify-between text-[12px] font-mono">
                  <span className="text-[#D8C39E] tabular-nums">{stage.index}</span>
                  <span className="text-[#9A9893]">{stage.duration}</span>
                </div>
                <h3 className="mt-4 font-serif text-[1.6rem] font-normal leading-[1.15] text-[#F4F2ED]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#9A9893]">
                  {stage.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07] text-[12px] text-[#C8C5BE]">
                <span className="block text-[#9A9893] text-[11px] font-mono">Handoff Artifact</span>
                <span className="mt-1 block">{stage.artifact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
