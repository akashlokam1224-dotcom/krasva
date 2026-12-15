import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { CONCEPT_PROOFS, type ConceptProof } from "../data/proofs";
import { ConceptMockup } from "./ConceptMockup";

interface SelectedWorkProps {
  onSelectProof: (proof: ConceptProof) => void;
}

interface FlagshipRowProps {
  proof: ConceptProof;
  index: number;
  visible: boolean;
  onSelect: (proof: ConceptProof) => void;
}

function FlagshipShowcaseRow({ proof, index, visible, onSelect }: FlagshipRowProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });
  const mediaFirst = index % 2 === 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 3.4,
      ry: x * 4.2,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <article
      className="proof-card group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-white/[0.08] pt-12 sm:pt-16 transition-[opacity,transform] duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${index * 110}ms` : "0ms",
        transform: visible ? "translateY(0px)" : "translateY(26px)",
      }}
    >
      {/* Large 16:9 Architectural Media Stage */}
      <div
        className={`lg:col-span-7 ${mediaFirst ? "lg:order-1" : "lg:order-2"}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          onClick={() => onSelect(proof)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(proof);
            }
          }}
          aria-label={`Open case study for ${proof.title}`}
          className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0E1014] border border-white/[0.1] group-hover:border-[#D8C39E]/45 transition-[border-color,transform,box-shadow] duration-300 ease-out cursor-pointer shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
          style={{
            transform: tilt.hovered
              ? `perspective(1300px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.012)`
              : "perspective(1300px) rotateX(0deg) rotateY(0deg) scale(1)",
          }}
        >
          <ConceptMockup proof={proof} viewport="desktop" />

          {/* Subtle bottom scrim & floating action chip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07080A]/85 via-[#07080A]/30 to-transparent"
          />
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#07080A]/80 backdrop-blur-md border border-white/[0.12] px-3 py-1 text-[11.5px] font-mono text-[#D8C39E]">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Launch Reel · {proof.city}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#D8C39E] px-3 py-1 text-[11.5px] font-medium text-[#07080A] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span>Inspect Build</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Monograph */}
      <div className={`lg:col-span-5 ${mediaFirst ? "lg:order-2" : "lg:order-1"} space-y-5`}>
        <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-[#9A9893]">
          <span className="font-mono text-[#D8C39E] tabular-nums">{proof.index}</span>
          <span aria-hidden="true">·</span>
          <span>{proof.label}</span>
          <span aria-hidden="true">·</span>
          <span>{proof.city}</span>
        </div>

        <h3 className="font-serif font-light text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] text-[#F4F2ED] group-hover:text-[#D8C39E] transition-colors duration-200">
          {proof.title}
        </h3>

        <p className="text-[15px] leading-[1.68] text-[#B8B4AC]">{proof.summary}</p>

        <ul className="space-y-2 border-t border-white/[0.07] pt-4 text-[13.5px] text-[#D4D1CA]">
          {proof.deliverables.slice(0, 3).map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-[#D8C39E]">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onSelect(proof)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D8C39E] px-5 py-2.5 text-[13px] font-medium text-[#07080A] hover:bg-[#E7D8BC] transition-colors cursor-pointer"
          >
            <span>Inspect Build &amp; UI</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-[12.5px] text-[#9A9893]">{proof.discipline}</span>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork({ onSelectProof }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const revealIfInView = () => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.94 && rect.bottom >= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04 }
    );
    observer.observe(section);

    const onScroll = () => {
      if (revealIfInView()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
              <span className="font-mono text-[#D8C39E]">01.</span>
              <span>Selected Work</span>
              <span aria-hidden="true">·</span>
              <span>Three Studio Concept Builds</span>
            </div>
            <h2
              id="selected-work-heading"
              className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
            >
              Three live builds. Real motion, real systems.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#9A9893]">
              Each showcase is a complete Studio Concept Build combining bespoke motion, 24/7 AI
              agents, verified INR checkout, and interactive 3D stages.
            </p>
          </div>
        </div>

        {/* Large Alternating Flagship Showcases */}
        <div className="space-y-14 sm:space-y-16">
          {CONCEPT_PROOFS.map((proof, idx) => (
            <FlagshipShowcaseRow
              key={proof.id}
              proof={proof}
              index={idx}
              visible={visible}
              onSelect={onSelectProof}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
