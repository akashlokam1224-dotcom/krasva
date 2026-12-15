import { BRAND_NAME, BRAND_TAGLINE, STUDIO_CONTACT } from "../config/brand";

interface FooterProps {
  onOpenConcierge: () => void;
  onNavigate?: (selector: string) => void;
}

export function Footer({ onOpenConcierge, onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(selector);
    }
  };
  return (
    <footer className="bg-[#07080A] border-t border-white/[0.08] py-14">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/[0.07]">
          <div className="max-w-[460px]">
            <div className="flex items-center gap-2.5 text-[#F4F2ED]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#D8C39E]"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeOpacity="0.8"
                />
                <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="1.25" />
                <line x1="9" y1="12" x2="20" y2="4" stroke="currentColor" strokeWidth="1.25" />
                <line x1="9" y1="12" x2="20" y2="20" stroke="currentColor" strokeWidth="1.25" />
              </svg>
              <span className="font-serif text-[1.45rem] tracking-[0.04em]">{BRAND_NAME}</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.65] text-[#9A9893]">{BRAND_TAGLINE}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#C8C5BE]">
            <a
              href="#work"
              onClick={(e) => handleLink(e, "#work")}
              className="hover:text-[#D8C39E] transition-colors"
            >
              Work
            </a>
            <a
              href="#capabilities"
              onClick={(e) => handleLink(e, "#capabilities")}
              className="hover:text-[#D8C39E] transition-colors"
            >
              Capabilities
            </a>
            <a
              href="#estimator"
              onClick={(e) => handleLink(e, "#estimator")}
              className="hover:text-[#D8C39E] transition-colors"
            >
              Estimator
            </a>
            <a
              href="#process"
              onClick={(e) => handleLink(e, "#process")}
              className="hover:text-[#D8C39E] transition-colors"
            >
              Process
            </a>
            <button
              type="button"
              onClick={onOpenConcierge}
              className="text-[#D8C39E] hover:text-[#F4F2ED] transition-colors cursor-pointer"
            >
              AI Concierge
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#7C7B76]">
          <span>
            © {new Date().getFullYear()} {BRAND_NAME} Atelier ·{" "}
            {STUDIO_CONTACT.cities.join(" · ")}
          </span>
          <span>Web Flagships · AI Agents · Spatial 3D</span>
        </div>
      </div>
    </footer>
  );
}
