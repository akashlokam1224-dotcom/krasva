import { PROCESS_STAGES } from "../data/capabilities";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
              <span className="font-mono text-[#D8C39E]">04.</span>
              <span>Process</span>
              <span aria-hidden="true">·</span>
              <span>Four Clean Phases</span>
            </div>
            <h2
              id="process-heading"
              className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.45rem)] leading-[1.06] text-[#F4F2ED]"
            >
              Clear milestones. Full ownership on launch.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#9A9893]">
              We ship clean, modular codebases with your own domains, payment accounts, and API keys
              connected—never locked behind proprietary agency templates.
            </p>
          </div>
        </div>

        {/* Architectural Horizontal Ledger (cleanly bounded columns across mobile, tablet, and desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.12]">
          {PROCESS_STAGES.map((stage, idx) => (
            <div
              key={stage.index}
              className={`group relative min-w-0 flex flex-col justify-between py-8 border-b border-white/[0.08] lg:border-b-0 ${
                idx % 2 === 0 ? "md:pr-8 lg:pr-7 md:border-r md:border-white/[0.08]" : "md:pl-8 lg:pl-7"
              } ${
                idx === 0
                  ? "lg:pl-0"
                  : idx === PROCESS_STAGES.length - 1
                    ? "lg:pr-0 lg:border-r-0"
                    : "lg:px-7 lg:border-r lg:border-white/[0.08]"
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-serif text-[2.6rem] leading-none font-light text-[#D8C39E]/85 group-hover:text-[#D8C39E] transition-colors tabular-nums shrink-0">
                    {stage.index}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#12151C] border border-[#D8C39E]/35 px-3 py-1 text-[13.5px] sm:text-[14px] font-bold text-[#F4F2ED] tracking-[0.01em] whitespace-nowrap shrink-0">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[1.55rem] font-normal leading-[1.15] text-[#F4F2ED]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9A9893] break-words">
                  {stage.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] text-[12px] text-[#C8C5BE] min-w-0">
                <span className="block font-mono text-[10.5px] text-[#9A9893]">Deliverable</span>
                <span className="mt-1 block break-words">{stage.artifact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
