import { renderToString } from "react-dom/server";
import App from "./App";
import { BRAND_NAME, SITE_URL } from "./config/brand";
import { CASE_STUDIES } from "./data/work";

export interface PageOutput {
  /** File inside dist/ */
  file: string;
  path: string;
  title: string;
  description: string;
  image: string;
  html: string;
  jsonLd: object | null;
  index: boolean;
}

const page = (p: Omit<PageOutput, "html">): PageOutput => ({
  ...p,
  html: renderToString(<App path={p.path} />),
});

export const siteUrl = SITE_URL;

export function renderPages(): PageOutput[] {
  return [
    page({
      file: "index.html",
      path: "/",
      title: `${BRAND_NAME}: websites, launch films and 3D walkthroughs`,
      description:
        "A two-person studio in India. We design and build websites and launch films for founders, clinics, restaurants, hotels and real-estate teams. See five live concept builds.",
      image: "/og/home.jpg",
      index: true,
      jsonLd: { "@context": "https://schema.org", "@type": "WebSite", name: BRAND_NAME, url: `${SITE_URL}/` },
    }),
    ...CASE_STUDIES.map((c) =>
      page({
        file: `work/${c.slug}.html`,
        path: `/work/${c.slug}`,
        title: `${c.title}: a concept build by ${BRAND_NAME}`,
        description: c.summary,
        image: `/og/${c.slug}.jpg`,
        index: true,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${c.title} (concept build)`,
          description: c.summary,
          url: `${SITE_URL}/work/${c.slug}`,
          creator: { "@type": "Person", name: "Akash Lokam" },
        },
      })
    ),
    page({
      file: "404.html",
      path: "/404",
      title: `Page not found: ${BRAND_NAME}`,
      description: "That page is not here.",
      image: "/og/home.jpg",
      index: false,
      jsonLd: null,
    }),
  ];
}
