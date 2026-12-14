export type CapabilityId = "web-apps" | "ai-agents" | "spatial-3d" | "creatives";

export interface CapabilityItem {
  id: CapabilityId;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  architectureStack: {
    layer: string;
    spec: string;
  }[];
  previewTitle: string;
  previewCaption: string;
  visualPattern: "editorial-grid" | "agent-orchestration" | "spatial-lighting" | "campaign-frames";
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-apps",
    index: "01",
    shortTitle: "Websites, Apps & Dashboards",
    title: "Websites, Apps & Dashboards",
    subtitle: "Editorial flagships, product portals, and operational consoles",
    description:
      "We architect bespoke web flagships and interactive applications with tactile typography, 60fps scroll choreography, and rock-solid checkout and dashboard plumbing.",
    deliverables: [
      "Bespoke Motion & Editorial Flagship Sites",
      "Client Portals, Cohort Platforms & Admin Consoles",
      "Razorpay / Stripe Checkout & Verified Webhooks",
      "Design Systems & Modular TypeScript Handoff",
    ],
    architectureStack: [
      { layer: "Interface", spec: "React 19, TypeScript, Tailwind CSS, GSAP ScrollTrigger" },
      { layer: "Performance", spec: "Compositor-only transforms, GPU shaders, strict CWV budgets" },
      { layer: "Commerce", spec: "Cryptographically verified INR & global payment pipelines" },
    ],
    previewTitle: "Flagship Interface Architecture",
    previewCaption: "Editorial grid cadence paired with sub-200ms state transitions.",
    visualPattern: "editorial-grid",
  },
  {
    id: "ai-agents",
    index: "02",
    shortTitle: "AI Agents & Automation",
    title: "AI Agents & Automation",
    subtitle: "24/7 domain-trained concierges and workflow routing",
    description:
      "We embed quiet, high-trust AI concierges directly into your flagship — qualifying leads, answering nuanced domain questions, estimating project briefs, and booking consultations without generic chatbot clutter.",
    deliverables: [
      "24/7 Brand-Voice AI Concierge & Lead Qualifier",
      "Structured Scope & Brief Extraction Pipelines",
      "WhatsApp, CRM & Calendar Booking Automation",
      "Guardrailed Knowledge Bases with Zero Hallucination Drift",
    ],
    architectureStack: [
      { layer: "Reasoning", spec: "Structured tool-calling, curated studio/domain knowledge grounding" },
      { layer: "Routing", spec: "Automated CRM handoff, priority booking & deposit triggers" },
      { layer: "UX Craft", spec: "Editorial slide-over drawers with contextual starter prompts" },
    ],
    previewTitle: "Conversational Triage & Handoff",
    previewCaption: "Natural inquiry qualification wired straight into your booking pipeline.",
    visualPattern: "agent-orchestration",
  },
  {
    id: "spatial-3d",
    index: "03",
    shortTitle: "3D Architectural Walkthroughs",
    title: "3D Architectural Walkthroughs",
    subtitle: "Real-time light studies, WebGL shaders, and interactive spaces",
    description:
      "From fluted-glass refraction shaders to interactive architectural elevation stages, we translate physical materiality, daylight shifts, and spatial volume into fluid browser experiences.",
    deliverables: [
      "Interactive 3D Residence & Hospitality Galleries",
      "Multi-State Daylight & Nocturnal Lighting Stages",
      "Custom WebGL2 / GLSL Material & Glass Shaders",
      "Interactive Floorplan & Material Spec Inspectors",
    ],
    architectureStack: [
      { layer: "Rendering", spec: "Native WebGL2 / GLSL shaders & calibrated CSS 3D depth" },
      { layer: "Lighting", spec: "Real-time Dawn, Golden Hour, and Nocturnal scene grading" },
      { layer: "Resilience", spec: "Reduced-motion compliance & static gradient fallbacks" },
    ],
    previewTitle: "Atmospheric Lighting & Material Stage",
    previewCaption: "Real-time specular refraction and calibrated multi-state illumination.",
    visualPattern: "spatial-lighting",
  },
  {
    id: "creatives",
    index: "04",
    shortTitle: "Marketing & Ad Creatives",
    title: "Marketing & Ad Creatives",
    subtitle: "Launch films, motion stills, and conversion-grade visual systems",
    description:
      "A flagship only performs when every acquisition touchpoint carries the same restraint and craft. We produce cohesive launch visuals, kinetic social cuts, and editorial ad systems tuned to your landing experience.",
    deliverables: [
      "Launch Art Direction & Hero Motion Reels",
      "Editorial Performance Ad Suites (Static & Motion)",
      "Architectural & Product Visual Storytelling",
      "Consistent Landing-to-Creative Funnel Alignment",
    ],
    architectureStack: [
      { layer: "Visual Craft", spec: "Luxury editorial grading, fluted glass & chiaroscuro lighting" },
      { layer: "Formats", spec: "16:9 flagship reels, 4:5 editorial stills, 9:16 vertical cuts" },
      { layer: "Conversion", spec: "Message-matched entry routes into AI Concierge & Estimator" },
    ],
    previewTitle: "Cohesive Campaign Art Direction",
    previewCaption: "Unified lighting and typographic language from first impression to deposit.",
    visualPattern: "campaign-frames",
  },
];

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  summary: string;
  artifact: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: "01",
    title: "Architectural Discovery",
    duration: "Week 1",
    summary:
      "We map your commercial objective, audience psychology, AI knowledge boundaries, and spatial references into a concise system blueprint.",
    artifact: "Information Architecture & Visual Direction Dossier",
  },
  {
    index: "02",
    title: "Editorial Craft & Motion",
    duration: "Weeks 2 – 3",
    summary:
      "We compose high-contrast typography, interactive 3D/WebGL atmosphere, and 60fps scroll choreography built directly in production code.",
    artifact: "Interactive Staging Flagship & Lighting Calibration",
  },
  {
    index: "03",
    title: "Intelligence & Checkout Wiring",
    duration: "Weeks 4 – 5",
    summary:
      "We connect your 24/7 AI Concierge, lead-qualification guardrails, payment deposits, and mentor or client dashboards.",
    artifact: "End-to-End Automated Booking & Payment Pipeline",
  },
  {
    index: "04",
    title: "Calibration & Clean Handoff",
    duration: "Final Week",
    summary:
      "Every breakpoint, shader fallback, and keyboard path is audited before we deliver a clean modular codebase and launch creative kit.",
    artifact: "Production Deployment & Modular Handoff Repository",
  },
];
