/**
 * Isolated mock AI response adapter for the Krasva Studio Concierge.
 * Zero external API keys or network calls are used here; swap this adapter
 * with a server-side /api/concierge endpoint during production handoff.
 */

import { BRAND_NAME, STUDIO_CONTACT } from "../config/brand";
import { CONCEPT_PROOFS } from "../data/proofs";

export interface ConciergeMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  highlights?: string[];
  suggestedActions?: {
    label: string;
    actionType: "prompt" | "open-proof" | "prefill-inquiry";
    payload: string;
  }[];
  timestamp: string;
}

export const STARTER_PROMPTS = [
  "How do you combine 3D + AI agents?",
  "Show me your 3 concept builds",
  "I need a 3D walkthrough + lead bot",
  "What is your typical timeline & handoff?",
] as const;

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function createInitialMessages(): ConciergeMessage[] {
  return [
    {
      id: "welcome",
      role: "assistant",
      content: `Welcome to the ${BRAND_NAME} Atelier. I can walk you through our 3 Studio Concept Builds, explain how we pair WebGL spatial stages with 24/7 AI concierges, or shape a tailored roadmap for your project.`,
      suggestedActions: [
        {
          label: "Explore all 3 concept builds",
          actionType: "prompt",
          payload: "Show me your 3 concept builds",
        },
        {
          label: "Jump to Project Inquiry",
          actionType: "prefill-inquiry",
          payload: "General Studio Flagship & AI Concierge Inquiry",
        },
      ],
      timestamp: formatTime(),
    },
  ];
}

export async function getConciergeReply(userInput: string): Promise<ConciergeMessage> {
  const normalized = userInput.toLowerCase();

  // Subtle realistic studio response cadence (380ms - 560ms)
  await new Promise((resolve) => setTimeout(resolve, 440));

  if (
    normalized.includes("3 concept") ||
    normalized.includes("builds") ||
    normalized.includes("portfolio") ||
    normalized.includes("veda") ||
    normalized.includes("sutra") ||
    normalized.includes("kona")
  ) {
    return {
      id: `reply-${Date.now()}`,
      role: "assistant",
      content: `We showcase three self-initiated Studio Concept Builds designed to demonstrate our engineering range across luxury healthcare, cohort education, and spatial architecture:`,
      highlights: CONCEPT_PROOFS.map(
        (p) => `${p.index}. ${p.title} (${p.city}) — ${p.headlineSpec}`
      ),
      suggestedActions: [
        { label: "Inspect Veda Atelier", actionType: "open-proof", payload: "veda" },
        { label: "Inspect Sutra Systems", actionType: "open-proof", payload: "sutra" },
        { label: "Inspect KŌNA Spatial", actionType: "open-proof", payload: "kona" },
      ],
      timestamp: formatTime(),
    };
  }

  if (
    normalized.includes("walkthrough") ||
    normalized.includes("lead bot") ||
    normalized.includes("real estate") ||
    normalized.includes("architect")
  ) {
    return {
      id: `reply-${Date.now()}`,
      role: "assistant",
      content: `For a 3D walkthrough paired with a 24/7 lead qualification bot, we follow our KŌNA Spatial Atelier architecture. Visitors explore a multi-state daylight stage (Dawn, Golden Hour, Nocturne) while the embedded AI concierge captures site size, city, timeline, and budget range — then sends a structured brief straight to your team.`,
      highlights: [
        "Phase 1 (Weeks 1–2): Spatial lighting stage, floorplan views & editorial flagship",
        "Phase 2 (Weeks 3–4): Guardrailed AI brief estimator + WhatsApp / CRM handoff",
        "Phase 3 (Week 5): Performance calibration, mobile touch controls & clean handoff",
      ],
      suggestedActions: [
        {
          label: "Pre-fill inquiry with 3D + Lead Bot",
          actionType: "prefill-inquiry",
          payload: "3D Architectural Walkthrough + 24/7 AI Lead Qualification Concierge",
        },
        {
          label: "Inspect KŌNA Spatial Build",
          actionType: "open-proof",
          payload: "kona",
        },
      ],
      timestamp: formatTime(),
    };
  }

  if (
    normalized.includes("combine 3d") ||
    normalized.includes("3d + ai") ||
    normalized.includes("shader") ||
    normalized.includes("webgl") ||
    normalized.includes("agent")
  ) {
    return {
      id: `reply-${Date.now()}`,
      role: "assistant",
      content: `We treat spatial visuals and AI agents as one unified system rather than bolted-on widgets. Lightweight WebGL2/GLSL shaders and 60fps GSAP stages establish immediate visual authority, while the AI concierge shares live context with what the visitor is inspecting — such as a specific floorplan, lighting mood, or treatment tier.`,
      highlights: [
        "Zero heavy runtime bloat: native WebGL2 & compositor-only motion keep 60fps steady",
        "Context-aware concierge: knows which space, cohort, or service tier the visitor opened",
        "Direct action handoff: turns curiosity into qualified briefs or Razorpay priority deposits",
      ],
      suggestedActions: [
        {
          label: "I need a 3D walkthrough + lead bot",
          actionType: "prompt",
          payload: "I need a 3D walkthrough + lead bot",
        },
        {
          label: "Send this scope to Inquiry Form",
          actionType: "prefill-inquiry",
          payload: "Custom Motion Flagship + Spatial 3D Stage + Context-Aware AI Agent",
        },
      ],
      timestamp: formatTime(),
    };
  }

  if (
    normalized.includes("timeline") ||
    normalized.includes("price") ||
    normalized.includes("cost") ||
    normalized.includes("handoff") ||
    normalized.includes("roadmap")
  ) {
    return {
      id: `reply-${Date.now()}`,
      role: "assistant",
      content: `Most ${BRAND_NAME} engagements run 4 to 8 weeks from architectural discovery to production launch, depending on whether we are shipping a focused flagship or pairing custom 3D stages, AI agents, and payment pipelines. Every project ends with a modular React + TypeScript repository ready for your internal team.`,
      highlights: [
        "Sprint (3–4 Weeks): Bespoke motion flagship + AI concierge or priority deposit",
        "Flagship (6–8 Weeks): Full site + 3D spatial stage + AI agent + payment checkout",
        `Direct review: ${STUDIO_CONTACT.responseSla} across ${STUDIO_CONTACT.cities.join(", ")} & global timezones`,
      ],
      suggestedActions: [
        {
          label: "Pre-fill Inquiry Form",
          actionType: "prefill-inquiry",
          payload: "Flagship Studio Build (6–8 Weeks)",
        },
      ],
      timestamp: formatTime(),
    };
  }

  return {
    id: `reply-${Date.now()}`,
    role: "assistant",
    content: `Noted. At ${BRAND_NAME}, we scope every engagement around your commercial goal — combining editorial web engineering, domain-grounded AI agents, payment flows, and real-time 3D spatial stages. Would you like me to carry your note directly into our Project Inquiry form for a partner-level architectural review?`,
    highlights: [
      `Captured brief: "${userInput.trim().slice(0, 110)}${userInput.trim().length > 110 ? "…" : ""}"`,
      `Studio hubs: ${STUDIO_CONTACT.cities.join(" · ")}`,
    ],
    suggestedActions: [
      {
        label: "Send brief to Inquiry Form",
        actionType: "prefill-inquiry",
        payload: userInput.trim(),
      },
      {
        label: "Show me your 3 concept builds",
        actionType: "prompt",
        payload: "Show me your 3 concept builds",
      },
    ],
    timestamp: formatTime(),
  };
}
