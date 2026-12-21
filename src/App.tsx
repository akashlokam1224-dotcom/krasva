import { HomePage } from "./pages/HomePage";
import { NotFoundPage, WorkPage } from "./pages/WorkPage";
import { getCaseStudy } from "./data/work";

/** Picks the page for an address. Every link is a normal page load, so no router is needed. */
export default function App({ path }: { path: string }) {
  const clean = path.replace(/\/+$/, "") || "/";
  const study = getCaseStudy(clean.match(/^\/work\/([a-z]+)$/)?.[1] ?? "");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#D8C39E] focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-[#07080A]"
      >
        Skip to content
      </a>
      {study ? <WorkPage study={study} /> : clean === "/" ? <HomePage /> : <NotFoundPage />}
    </>
  );
}
