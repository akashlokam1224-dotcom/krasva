/**
 * Central brand configuration for easy studio handoff.
 * Update BRAND_NAME and contact details here to propagate across the entire site.
 */

export const BRAND_NAME = "Krasva";
export const BRAND_FULL_TITLE = `${BRAND_NAME} — Web, AI & Spatial Design Studio`;
export const BRAND_TAGLINE =
  "Multidisciplinary atelier engineering digital flagships, intelligent agents, and interactive 3D spaces.";

export const STUDIO_CONTACT = {
  email: "atelier@krasva.studio",
  whatsappDisplay: "+91 90000 00000",
  whatsappHref: "#inquiry",
  cities: ["Hyderabad", "Bengaluru", "Mumbai"],
  hours: "Mon – Sat · 10:00 – 19:30 IST",
  responseSla: "Same-day architectural review",
} as const;
