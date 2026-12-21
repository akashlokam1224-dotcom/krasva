import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "../components/Header";
import { HeroScrollStage } from "../components/HeroScrollStage";
import { SelectedWork } from "../components/SelectedWork";
import { ServicesSection } from "../components/ServicesSection";
import { ScopeExplorer, type TimelinePace } from "../components/ScopeExplorer";
import { ProcessSection } from "../components/ProcessSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { getCaseStudy } from "../data/work";
import type { CapabilityId } from "../data/capabilities";

const SERVICE_TO_PLAN: Record<CapabilityId, string> = {
  websites: "website",
  films: "film",
  walkthroughs: "walkthrough",
};

export function HomePage() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selected, setSelected] = useState<string[]>(["website", "enquiries"]);
  const [timeline, setTimeline] = useState<TimelinePace>("standard");
  const [prefill, setPrefill] = useState({ scope: "", version: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const updateTicker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Arriving from a case study ("Ask us for something like this").
  useEffect(() => {
    const study = getCaseStudy(new URLSearchParams(window.location.search).get("like") ?? "");
    if (study) setPrefill({ scope: `Something like ${study.title}`, version: 1 });
  }, []);

  const scrollToSection = (selector: string) => {
    const target = selector === "#top" ? 0 : document.querySelector<HTMLElement>(selector);
    if (target === null) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target);
    else if (target === 0) window.scrollTo({ top: 0 });
    else target.scrollIntoView();
  };

  const addToPlan = (id: CapabilityId) => {
    const item = SERVICE_TO_PLAN[id];
    setSelected((prev) => (prev.includes(item) ? prev : [...prev, item]));
    scrollToSection("#plan");
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F2ED]">
      <Header onNavigate={scrollToSection} />
      <main id="main">
        <HeroScrollStage
          onExploreBuilds={() => scrollToSection("#work")}
          onStartProject={() => scrollToSection("#contact")}
        />
        <SelectedWork />
        <ServicesSection onAddToPlan={addToPlan} />
        <ScopeExplorer
          selectedDeliverables={selected}
          onToggleDeliverable={(id) =>
            setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
          }
          timeline={timeline}
          onChangeTimeline={setTimeline}
          onSendToInquiry={(scope) => {
            setPrefill((p) => ({ scope, version: p.version + 1 }));
            scrollToSection("#contact");
          }}
        />
        <ProcessSection />
        <ContactSection prefilledScope={prefill.scope} prefillVersion={prefill.version} />
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
