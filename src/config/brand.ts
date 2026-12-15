/**
 * Central brand configuration for easy studio handoff.
 * Update BRAND_NAME and contact details here to propagate across the entire site.
 */

export const BRAND_NAME = "Krasva";
export const BRAND_FULL_TITLE = `${BRAND_NAME} — Web, AI & Spatial Design Studio`;
export const BRAND_TAGLINE =
  "Websites, 24/7 AI agents, and interactive 3D spaces built to convert.";

export const STUDIO_CONTACT = {
  email: "atelier@krasva.studio",
  whatsappDisplay: "+91 90000 00000",
  whatsappHref: "#inquiry",
  cities: ["India", "Global"],
  hours: "Mon – Sat · 10:00 – 19:30 IST",
  responseSla: "Same-day partner reply",
} as const;
