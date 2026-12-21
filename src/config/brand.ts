/**
 * Central brand configuration.
 * Change the name, address or contact details here and they update across the site.
 */

export const BRAND_NAME = "Krasva";
export const BRAND_TAGLINE = "Websites, launch films and 3D walkthroughs. A two-person studio in India.";

/** Public address of the site. Used for canonical links and share images. */
export const SITE_URL = "https://krasva.kona-spatial-atelier-concept.workers.dev";

export const STUDIO_CONTACT = {
  email: "akashlokam1224@gmail.com",
  basedIn: "India",
  worksWith: "India and worldwide",
} as const;

/**
 * Cloudflare Turnstile (spam check). Leave empty to keep it off.
 * To switch it on: put the public site key here, and store the secret on the
 * Worker with `wrangler secret put TURNSTILE_SECRET`.
 */
export const TURNSTILE_SITE_KEY = "";
