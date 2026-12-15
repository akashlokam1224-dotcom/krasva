import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_NAME } from "../config/brand";

interface HeaderProps {
  onOpenConcierge: () => void;
  onNavigate?: (selector: string) => void;
}

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Estimator", href: "#estimator" },
  { label: "Process", href: "#process" },
] as const;

export function Header({ onOpenConcierge, onNavigate }: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 28);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Hairline scroll-progress bar along the top edge */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[1.5px] bg-white/[0.05] pointer-events-none"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#D8C39E]/60 via-[#D8C39E] to-[#E69F45] transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Floating Liquid-Glass Header (Strict 3-Zone Top Bar Contract) */}
      <header className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div
          className={`mx-auto max-w-[1220px] pointer-events-auto flex items-center justify-between gap-8 rounded-full px-5 sm:px-6 h-14 transition-all duration-300 ${
            isScrolled
              ? "bg-[#0E1014]/82 backdrop-blur-xl border border-white/[0.1] shadow-[0_16px_48px_rgba(0,0,0,0.52)]"
              : "bg-[#0E1014]/52 backdrop-blur-lg border border-white/[0.08]"
          }`}
        >
          {/* Zone 1: Minimal Geometric Mark + Single-Line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#top");
            }}
            className="flex items-center gap-2.5 text-[#F4F2ED] whitespace-nowrap shrink-0 group"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#D8C39E] transition-transform duration-300 group-hover:scale-105"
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
            <span className="font-serif text-[1.45rem] leading-none tracking-[0.04em] font-medium">
              {BRAND_NAME}
            </span>
          </a>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-[#9A9893]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 text-[#C8C5BE] hover:text-[#F4F2ED] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#D8C39E] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenConcierge}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D8C39E] px-4 py-2 text-[13px] font-medium text-[#07080A] hover:bg-[#E5D4B5] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Test AI Concierge
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden items-center justify-center h-10 w-10 rounded-full border border-white/[0.1] text-[#F4F2ED] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden mx-auto max-w-[1220px] mt-2 rounded-2xl bg-[#0E1014]/95 backdrop-blur-xl border border-white/[0.1] p-5 pointer-events-auto shadow-2xl">
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="py-2 text-base font-medium text-[#F4F2ED] border-b border-white/[0.06] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConcierge();
                }}
                className="mt-2 w-full rounded-full bg-[#D8C39E] px-4 py-3 text-sm font-medium text-[#07080A] hover:bg-[#E5D4B5] transition-colors cursor-pointer"
              >
                Test AI Concierge
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
