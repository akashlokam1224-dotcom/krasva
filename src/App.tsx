import { useState } from "react";
import { Header } from "./components/Header";
import { HeroScrollStage } from "./components/HeroScrollStage";
import { SelectedWork } from "./components/SelectedWork";
import { CaseStudyDrawer } from "./components/CaseStudyDrawer";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { ScopeExplorer, type TimelinePace } from "./components/ScopeExplorer";
import { ProcessSection } from "./components/ProcessSection";
import { InquirySection } from "./components/InquirySection";
import { ConciergeDrawer } from "./components/ConciergeDrawer";
import { Footer } from "./components/Footer";
import { CONCEPT_PROOFS, type ConceptId, type ConceptProof } from "./data/proofs";
import type { CapabilityId } from "./data/capabilities";

const CAPABILITY_TO_DELIVERABLE: Record<CapabilityId, string> = {
  "web-apps": "motion-site",
  "ai-agents": "ai-agent",
  "spatial-3d": "spatial-3d",
  creatives: "ad-creatives",
};

export default function App() {
  const [activeProof, setActiveProof] = useState<ConceptProof | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([
    "motion-site",
    "ai-agent",
  ]);
  const [timeline, setTimeline] = useState<TimelinePace>("flagship");

  const [prefilledScope, setPrefilledScope] = useState("");
  const [prefillVersion, setPrefillVersion] = useState(0);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleToggleDeliverable = (id: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCapabilityToEstimator = (capabilityId: CapabilityId) => {
    const deliverableId = CAPABILITY_TO_DELIVERABLE[capabilityId];
    setSelectedDeliverables((prev) =>
      prev.includes(deliverableId) ? prev : [...prev, deliverableId]
    );
    scrollToSection("#estimator");
  };

  const handlePrefillInquiry = (scopeSummary: string, presetIds?: string[]) => {
    if (presetIds && presetIds.length > 0) {
      setSelectedDeliverables(presetIds);
    }
    setPrefilledScope(scopeSummary);
    setPrefillVersion((v) => v + 1);
    scrollToSection("#inquiry");
  };

  const handleOpenConciergeWithPrompt = (prompt: string) => {
    setQueuedPrompt(prompt);
    setConciergeOpen(true);
  };

  const handleOpenProofById = (id: ConceptId) => {
    const found = CONCEPT_PROOFS.find((p) => p.id === id) ?? null;
    setActiveProof(found);
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F2ED]">
      <Header onOpenConcierge={() => setConciergeOpen(true)} />

      <main>
        <HeroScrollStage
          onExploreBuilds={() => scrollToSection("#work")}
          onLaunchConcierge={() => setConciergeOpen(true)}
        />

        <SelectedWork onSelectProof={setActiveProof} />

        <CapabilitiesSection onSelectForEstimator={handleAddCapabilityToEstimator} />

        <ScopeExplorer
          selectedDeliverables={selectedDeliverables}
          onToggleDeliverable={handleToggleDeliverable}
          timeline={timeline}
          onChangeTimeline={setTimeline}
          onSendToInquiry={(summary) => handlePrefillInquiry(summary)}
          onSendToConcierge={handleOpenConciergeWithPrompt}
        />

        <ProcessSection />

        <InquirySection
          prefilledScope={prefilledScope}
          prefillVersion={prefillVersion}
          onOpenConcierge={() => setConciergeOpen(true)}
        />
      </main>

      <Footer onOpenConcierge={() => setConciergeOpen(true)} />

      <CaseStudyDrawer
        proof={activeProof}
        onClose={() => setActiveProof(null)}
        onPrefillInquiry={handlePrefillInquiry}
        onAskConcierge={handleOpenConciergeWithPrompt}
      />

      <ConciergeDrawer
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        queuedPrompt={queuedPrompt}
        onClearQueuedPrompt={() => setQueuedPrompt(null)}
        onOpenProofById={handleOpenProofById}
        onPrefillInquiry={(summary) => handlePrefillInquiry(summary)}
      />
    </div>
  );
}
