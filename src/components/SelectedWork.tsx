import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "../data/work";

interface WorkRowProps {
  study: CaseStudy;
  index: number;
}

function WorkRow({ study, index }: WorkRowProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });
  const mediaFirst = index % 2 === 0;
  const href = `/work/${study.slug}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 3.4, ry: x * 4.2, hovered: true });
  };

  return (
    <article
      className="reveal-row group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-white/[0.08] pt-12 sm:pt-16"
    >
      <div
        className={`lg:col-span-7 ${mediaFirst ? "lg:order-1" : "lg:order-2"}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, hovered: false })}
      >
        {/* The title and button carry the same link for keyboard and screen-reader users. */}
        <a
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0E1014] border border-white/[0.1] group-hover:border-[#D8C39E]/45 transition-[border-color,transform] duration-300 ease-out shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
          style={{
            transform: tilt.hovered
              ? `perspective(1300px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.012)`
              : "perspective(1300px) rotateX(0deg) rotateY(0deg) scale(1)",
          }}
        >
          <img
            src={study.cover.src}
            alt=""
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </a>
      </div>

      <div className={`lg:col-span-5 ${mediaFirst ? "lg:order-2" : "lg:order-1"} space-y-5`}>
        <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-[#9A9893]">
          <span className="font-mono text-[#D8C39E] tabular-nums">{study.index}</span>
          <span aria-hidden="true">·</span>
          <span>Concept build</span>
          <span aria-hidden="true">·</span>
          <span>{study.kind}</span>
        </div>

        <h3 className="font-serif font-light text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] text-[#F4F2ED] transition-colors duration-200 group-hover:text-[#D8C39E]">
          <a href={href}>{study.title}</a>
        </h3>

        <p className="text-[15px] leading-[1.68] text-[#B8B4AC] text-pretty">{study.summary}</p>

        <p className="border-t border-white/[0.07] pt-4 text-[13.5px] text-[#D4D1CA]">
          {study.numbers[0].label}: {study.numbers[0].before && `${study.numbers[0].before} down to `}
          <span className="text-[#D8C39E]">{study.numbers[0].after}</span>
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={href}
            aria-label={`How we built it: ${study.title}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#D8C39E] px-5 py-2.5 text-[13.5px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors"
          >
            <span>How we built it</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener"
            aria-label={`Open the live site: ${study.title} (new tab)`}
            className="inline-flex items-center gap-1.5 py-2 text-[13.5px] font-medium text-[#F4F2ED] hover:text-[#D8C39E] transition-colors"
          >
            <span>Open the live site</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
              <span className="font-mono text-[#D8C39E]">01.</span>
              <span>Work</span>
              <span aria-hidden="true">·</span>
              <span>Six concept builds</span>
            </div>
            <h2
              id="work-heading"
              className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
            >
              Six sites you can open and use.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.68] text-[#B8B4AC] text-pretty">
            The businesses are invented; the websites are real. Open one, move the loan calculator, fill
            the shopping bag, and see how it holds up on your phone.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-16">
          {CASE_STUDIES.map((study, idx) => (
            <WorkRow key={study.slug} study={study} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
