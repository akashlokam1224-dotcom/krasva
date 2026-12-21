# Site rating and premium upgrade list (2026-12-15)

Checks used: desktop and phone-size walkthrough, web-design-guidelines review, Impeccable critique and detector (code + live page at 390x844 and 1440x900), the animation audit and measurements, a speed test on a production build, a crawler-view test. Nothing was tested on a real phone, with a screen reader, or on a slow network.

## Rating: 6 / 10 today (8.5 reachable)

| Area | Score | Why |
|---|---|---|
| Visual design | 8.5 | Cohesive dark editorial look, strong imagery, distinctive glass hero |
| Motion | 8 | GSAP reveals, shader, estimator; three real motion issues already fixed |
| Speed | 7.5 | Hero text appears in 0.6 s locally, layout shift 0.006. But 4.9 MB of images and video load on first visit |
| Mobile | 7 | No sideways overflow, clean layout. Long (12,300 px), tiny preview mockups, hover hints shown on touch |
| Accessibility | 5 | Labels and focus rings are good. No skip link, no focus handling in drawers, form errors not announced, 10.5 to 11 px labels, placeholders at 3.7:1 contrast |
| Trust and content | 4 | Placeholder phone and email, "live builds" without links, wording written for designers rather than clinic or contractor owners, no people or about section, concierge is scripted |
| Findability | 2.5 | Crawlers without JavaScript see 8 words; no canonical, robots, sitemap or structured data; og:image path is relative |
| Can it win a client | 2 | The enquiry form sends nothing but tells the visitor "Your dossier is queued" |

Impeccable heuristics (8 scored, 2 not applicable to a portfolio): 21/32, "Acceptable" band.

## Fix first (these unlock everything else)
1. Make the form really send, or stop claiming it did (`InquirySection.tsx:60-67`). Plan in the brief: Cloudflare Pages Function + Turnstile.
2. Real phone and email (`src/config/brand.ts`); a real WhatsApp link instead of `#inquiry`.
3. Let search and AI crawlers read the page (pre-render the HTML), and add canonical, absolute og:image (1200x630), theme-color, robots.txt, sitemap, Organization schema.
4. Deploy the three concept builds and link them, or change "Three live builds" (`SelectedWork.tsx:200`) until they are live.
5. Rewrite the hero line and first paragraph for your real clients (clinics, architects, contractors, gyms).

## Premium upgrades, biggest wow first
1. **Real interactive 3D walkthrough** replacing the KŌNA mock: room navigation, floor-plan view, day-to-night slider (skills: 3d-virtual-tour, 3d-modular-buildings, 3d-sky-background, 3d-high-resolution-textures). Needs three.js added.
2. **Floor-plan-to-3D opening** on first load (skill: 3d-floorplan-intro). Signature moment for the 3D service.
3. **Scroll-driven 3D tour** for the work section (scroll-3d-scene-tour).
4. **Real case-study pages with their own links** (`/work/veda`), shareable, with page transitions.
5. **A real AI Concierge** answering through a server function. For an AI agents studio this is the strongest proof you can show.
6. **People and proof:** short About with founder photos, a 30 to 60 second reel at the top, process photos. Only real, labelled material.
7. **Typography and contrast pass:** labels to 12 px or more, placeholders to 4.5:1, `text-wrap: pretty` on paragraphs, consider a more distinctive body font than Plus Jakarta Sans (detector flags it as overused).
8. **Micro-moments (Emil skills):** button press feedback, chat message entrance, enquiry-sent moment.
9. **Phone polish:** sticky WhatsApp button in the thumb zone, hide "Move cursor" hint on touch, larger preview mockups, lazy-load media, preload fonts.

## Detector findings kept and dropped
Kept: tiny text (10.5 to 11 px), low-contrast placeholders, paragraph stragglers, card inside card (enquiry), overused body font. Dropped as intentional: oversized hero headline and the "italic serif" flag (only one word is italic; luxury editorial look).
