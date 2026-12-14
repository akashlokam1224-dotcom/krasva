import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CONCEPT_PROOFS, type ConceptProof } from "../data/proofs";
import { ConceptMockup } from "./ConceptMockup";

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkProps {
  onSelectProof: (proof: ConceptProof) => void;
}

interface TiltCardProps {
  proof: ConceptProof;
  onSelect: (proof: ConceptProof) => void;
}

function ConceptCard({ proof, onSelect }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 5.2,
      ry: x * 6.2,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <article
      className="proof-card group relative flex flex-col rounded-2xl bg-[#0E1014] border border-white/[0.08] hover:border-[#D8C39E]/35 transition-[border-color,transform] duration-200 ease-out will-change-transform"
      style={{
        transform: tilt.hovered
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 16:9 Architectural Media Preview Slot */}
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
        className="relative aspect-video w-full overflow-hidden rounded-t-[15px] border-b border-white/[0.07] cursor-pointer"
      >
        <ConceptMockup proof={proof} viewport="desktop" />
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Clean unboxed editorial metadata with typographic separators (no static pills) */}
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#9A9893]">
            <span className="font-mono text-[#D8C39E] tabular-nums">{proof.index}</span>
            <span aria-hidden="true">·</span>
            <span>{proof.label}</span>
            <span aria-hidden="true">·</span>
            <span>{proof.city}</span>
          </div>

          <h3 className="mt-3 font-serif text-[1.85rem] leading-[1.12] font-normal text-[#F4F2ED] group-hover:text-[#D8C39E] transition-colors duration-200">
            {proof.title}
          </h3>

          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#9A9893]">{proof.summary}</p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-4">
          <span className="text-[12.5px] text-[#C8C5BE] truncate">{proof.discipline}</span>
          <button
            type="button"
            onClick={() => onSelect(proof)}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#D8C39E] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inspect Build</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork({ onSelectProof }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proof-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-white/[0.08]">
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
              Proof of craft, engineered without borrowed claims.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-[#9A9893]">
              Every showcase below is an in-house Studio Concept Build demonstrating how we unite
              editorial design, 24/7 AI concierges, verified INR payments, and real-time 3D
              lighting stages. Inspect any build in desktop or mobile view.
            </p>
          </div>
        </div>

        {/* 3 Concept Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CONCEPT_PROOFS.map((proof) => (
            <ConceptCard key={proof.id} proof={proof} onSelect={onSelectProof} />
          ))}
        </div>
      </div>
    </section>
  );
}
