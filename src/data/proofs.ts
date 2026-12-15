export type ConceptId = "veda" | "sutra" | "kona";

export interface ConceptProof {
  id: ConceptId;
  index: string;
  label: "Studio Concept Build";
  title: string;
  city: string;
  discipline: string;
  summary: string;
  headlineSpec: string;
  year: string;
  /** Optional 16:9 image or video override. Leave "" to render bespoke interactive UI/spatial stage. */
  mediaUrl: string;
  /** Optional poster image override if mediaUrl is a video. */
  posterUrl: string;
  accentHex: string;
  surfaceTint: string;
  deliverables: string[];
  architectureHighlights: {
    heading: string;
    detail: string;
  }[];
  interactionNotes: {
    desktop: string;
    mobile: string;
  };
  scopePreset: string[];
}

export const CONCEPT_PROOFS: ConceptProof[] = [
  {
    id: "veda",
    index: "01",
    label: "Studio Concept Build",
    title: "Veda Dental & Aesthetic Atelier",
    city: "Hyderabad",
    discipline: "Luxury Clinic Flagship · AI Concierge · Priority Deposit",
    summary:
      "A serene digital flagship for a cosmetic dentistry and facial aesthetics sanctuary, pairing editorial treatment monographs with a 24/7 AI patient concierge and ₹500 Razorpay priority slot reservation.",
    headlineSpec: "Luxury Clinic Website, 24/7 AI Concierge & ₹500 Razorpay Priority Deposit",
    year: "2026",
    mediaUrl: "/media/veda-reel.mp4",
    posterUrl: "/media/veda-poster.jpg",
    accentHex: "#D8C39E",
    surfaceTint: "from-[#1A1612] via-[#0E1014] to-[#08090C]",
    deliverables: [
      "Editorial Treatment Monograph",
      "24/7 AI Patient Concierge",
      "₹500 Razorpay Priority Deposit Flow",
      "WhatsApp & Calendar Slot Sync",
    ],
    architectureHighlights: [
      {
        heading: "Calm Clinical Editorial Architecture",
        detail:
          "Warm travertine-inspired dark surfaces and unhurried serif pacing replace sterile medical templates, letting porcelain veneer and aligner pathways feel bespoke.",
      },
      {
        heading: "24/7 AI Triage & Consultation Concierge",
        detail:
          "Answers procedure recovery, duration, and pre-visit questions instantaneously before routing qualified patients directly into open clinical consultation windows.",
      },
      {
        heading: "₹500 Priority Deposit Checkout",
        detail:
          "Razorpay UPI & card checkout locks high-intent consultations with an instant receipt and automated appointment dossier.",
      },
    ],
    interactionNotes: {
      desktop:
        "Split-pane consultation preview with live AI pre-screening assistant and one-step ₹500 priority slot reservation.",
      mobile:
        "Thumb-first appointment drawer with instant UPI deposit trigger and quiet treatment comparison cards.",
    },
    scopePreset: ["motion-site", "ai-agent", "payment-checkout"],
  },
  {
    id: "sutra",
    index: "02",
    label: "Studio Concept Build",
    title: "Sutra Systems",
    city: "Bengaluru",
    discipline: "Cohort Platform · AI Program Advisor · INR Checkout",
    summary:
      "A Swiss-editorial learning platform engineered for applied AI and systems cohorts, uniting an interactive curriculum syllabus, an AI program advisor, cryptographic INR checkout, and a live mentor review console.",
    headlineSpec:
      "Swiss-Editorial Cohort Platform, AI Program Advisor, Cryptographic INR Checkout & Mentor Console",
    year: "2026",
    mediaUrl: "/media/sutra-reel.mp4",
    posterUrl: "/media/sutra-poster.jpg",
    accentHex: "#C9B38A",
    surfaceTint: "from-[#12141C] via-[#0E1014] to-[#07080A]",
    deliverables: [
      "Swiss-Grid Curriculum & Cohort Portal",
      "AI Program & Track Advisor",
      "Cryptographic INR Checkout Pipeline",
      "Mentor Critique & Cohort Console",
    ],
    architectureHighlights: [
      {
        heading: "Swiss-Editorial Information Hierarchy",
        detail:
          "Strict hairline grids and tabular cohort schedules make dense technical syllabi effortless to scan for senior engineers and founders.",
      },
      {
        heading: "AI Program Advisor",
        detail:
          "Maps a prospective fellow's current stack and weekly bandwidth to the right cohort track, capstone scope, and prerequisite reading.",
      },
      {
        heading: "Cryptographic INR Checkout & Mentor Console",
        detail:
          "Signed webhook verification secures cohort seat enrollment in INR and provisions instant mentor feedback queues upon confirmation.",
      },
    ],
    interactionNotes: {
      desktop:
        "Dual-column syllabus ledger paired with live mentor review queue and verified seat enrollment module.",
      mobile:
        "Focused cohort track selector with collapsible week-by-week syllabus and rapid seat checkout sheet.",
    },
    scopePreset: ["motion-site", "ai-agent", "payment-checkout"],
  },
  {
    id: "kona",
    index: "03",
    label: "Studio Concept Build",
    title: "KŌNA Spatial Atelier",
    city: "Mumbai & Bengaluru",
    discipline: "Nocturnal 3D Gallery · Daylight Stage · Spatial Brief Estimator",
    summary:
      "An architectural showcase built for boutique residential and hospitality practices, featuring a nocturnal 3D residence gallery, a real-time 3-state daylight lighting stage, and an AI spatial brief estimator.",
    headlineSpec:
      "Nocturnal 3D Gallery, 3-State Daylight Lighting Stage & AI Spatial Brief Estimator",
    year: "2026",
    mediaUrl: "/media/kona-reel.mp4",
    posterUrl: "/media/kona-poster.jpg",
    accentHex: "#E0C38E",
    surfaceTint: "from-[#14151D] via-[#0E1014] to-[#07080A]",
    deliverables: [
      "Nocturnal 3D Architectural Gallery",
      "3-State Daylight Lighting Stage",
      "Interactive Floorplan & Material Inspector",
      "AI Spatial Brief & Budget Estimator",
    ],
    architectureHighlights: [
      {
        heading: "Real-Time 3-State Lighting Stage",
        detail:
          "Visitors transition seamlessly between Morning Sun, Golden Hour, and Nocturnal Gallery lighting to evaluate stone, timber, and indirect cove washes.",
      },
      {
        heading: "Low-Latency Spatial Exploration",
        detail:
          "Smooth perspective shifts and calibrated camera compositions keep 60fps responsiveness without heavy plugin overhead.",
      },
      {
        heading: "AI Spatial Brief Estimator",
        detail:
          "Translates square footage, site city, and finish palette into an organized architectural brief ready for partner review.",
      },
    ],
    interactionNotes: {
      desktop:
        "Full-bleed 16:9 architectural viewport with live Dawn / Golden / Nocturne light switcher and elevation metadata.",
      mobile:
        "Touch-calibrated elevation scrubber with quick lighting presets and spatial brief handoff.",
    },
    scopePreset: ["motion-site", "ai-agent", "spatial-3d"],
  },
];
