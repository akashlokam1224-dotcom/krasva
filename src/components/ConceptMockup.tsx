import { useState } from "react";
import type { ConceptProof } from "../data/proofs";

interface ConceptMockupProps {
  proof: ConceptProof;
  viewport?: "desktop" | "mobile";
  interactive?: boolean;
  showVideo?: boolean;
}

type KonaLightState = "dawn" | "golden" | "nocturne";

const KONA_LIGHTING: Record<
  KonaLightState,
  {
    label: string;
    skyGradient: string;
    wallWash: string;
    floorReflect: string;
    apertureGlow: string;
    kelvin: string;
  }
> = {
  dawn: {
    label: "Dawn",
    skyGradient:
      "radial-gradient(ellipse 80% 65% at 68% 18%, rgba(164, 188, 224, 0.34), rgba(28, 34, 48, 0.72) 56%, #0B0D12 100%)",
    wallWash: "rgba(186, 206, 232, 0.14)",
    floorReflect: "linear-gradient(180deg, rgba(164,188,224,0.12), rgba(7,8,10,0.92))",
    apertureGlow: "rgba(198, 218, 244, 0.42)",
    kelvin: "5200K",
  },
  golden: {
    label: "Golden",
    skyGradient:
      "radial-gradient(ellipse 78% 68% at 72% 24%, rgba(230, 159, 69, 0.45), rgba(92, 54, 24, 0.48) 54%, #0B0A09 100%)",
    wallWash: "rgba(230, 159, 69, 0.2)",
    floorReflect: "linear-gradient(180deg, rgba(216,195,158,0.2), rgba(7,8,10,0.94))",
    apertureGlow: "rgba(235, 178, 96, 0.56)",
    kelvin: "3200K",
  },
  nocturne: {
    label: "Nocturne",
    skyGradient:
      "radial-gradient(ellipse 72% 62% at 65% 22%, rgba(59, 70, 150, 0.44), rgba(16, 20, 34, 0.8) 56%, #07080A 100%)",
    wallWash: "rgba(216, 195, 158, 0.13)",
    floorReflect: "linear-gradient(180deg, rgba(84,96,178,0.16), rgba(7,8,10,0.96))",
    apertureGlow: "rgba(216, 195, 158, 0.36)",
    kelvin: "2700K",
  },
};

export function ConceptMockup({
  proof,
  viewport = "desktop",
  interactive = false,
  showVideo = true,
}: ConceptMockupProps) {
  const [mediaError, setMediaError] = useState(false);
  const [konaLight, setKonaLight] = useState<KonaLightState>("nocturne");

  const isVideo =
    Boolean(proof.mediaUrl) && /\.(mp4|webm|ogg)(\?.*)?$/i.test(proof.mediaUrl);

  // If a real local/hosted mediaUrl is provided in src/data/proofs.ts, display it cleanly
  if (showVideo && proof.mediaUrl && !mediaError) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0C10]">
        {isVideo ? (
          <video
            src={proof.mediaUrl}
            poster={proof.posterUrl || undefined}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setMediaError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={proof.mediaUrl}
            alt={`${proof.title} preview`}
            referrerPolicy="no-referrer"
            onError={() => setMediaError(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  const isMobile = viewport === "mobile";

  // 01: Veda Dental & Aesthetic Atelier
  if (proof.id === "veda") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0B0E] text-[#F4F2ED] select-none">
        {/* Warm chiaroscuro ambient light */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 70% at 82% 18%, rgba(216,195,158,0.20), transparent 62%), radial-gradient(ellipse 65% 65% at 15% 88%, rgba(230,159,69,0.11), transparent 60%)",
          }}
        />
        {/* Subtle vertical fluted motif */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/3 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 14px)",
          }}
        />

        <div
          className={`relative z-10 flex h-full flex-col justify-between ${
            isMobile ? "p-4" : "p-5 sm:p-6"
          }`}
        >
          {/* Mockup top bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5 text-[10px] text-[#9A9893]">
            <span className="font-serif text-[13px] tracking-[0.08em] text-[#F4F2ED]">
              VEDA ATELIER
            </span>
            <span className="truncate">Jubilee Hills · Hyderabad</span>
          </div>

          {/* Center composition */}
          <div
            className={`my-auto grid gap-4 ${
              isMobile ? "grid-cols-1 py-3" : "grid-cols-12 items-end py-2"
            }`}
          >
            <div className={isMobile ? "" : "col-span-7"}>
              <p className="text-[10px] text-[#D8C39E] tracking-[0.06em]">
                Cosmetic Dentistry · Facial Aesthetics
              </p>
              <h4
                className={`mt-1.5 font-serif font-light leading-[1.04] text-[#F4F2ED] ${
                  isMobile ? "text-[22px]" : "text-[24px] sm:text-[28px]"
                }`}
              >
                Quiet precision for porcelain craft.
              </h4>
              <div className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-2.5 text-[10.5px] text-[#B8B4AC]">
                <div className="flex items-center justify-between">
                  <span>Porcelain Veneer Study</span>
                  <span className="font-mono text-[#D8C39E] tabular-nums">45 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Digital Smile Simulation</span>
                  <span className="font-mono text-[#D8C39E] tabular-nums">3D Scan</span>
                </div>
              </div>
            </div>

            {/* Priority Deposit & AI Triage Panel */}
            <div
              className={`${
                isMobile ? "" : "col-span-5"
              } rounded-xl bg-[#111318]/90 border border-white/[0.09] p-3.5 space-y-2.5`}
            >
              <div className="flex items-center justify-between text-[10px] text-[#9A9893]">
                <span>AI Patient Concierge</span>
                <span className="text-[#D8C39E]">24/7 Active</span>
              </div>
              <p className="text-[10.5px] leading-[1.45] text-[#D4D1CA]">
                &ldquo;Evening slot open tomorrow at 18:30 with Dr. Menon. Hold priority
                chair?&rdquo;
              </p>
              <div className="flex items-center justify-between border-t border-white/[0.07] pt-2">
                <div>
                  <span className="block text-[9.5px] text-[#9A9893]">Razorpay Priority</span>
                  <span className="font-mono text-[12px] font-medium text-[#F4F2ED] tabular-nums">
                    ₹500 Deposit
                  </span>
                </div>
                <span className="rounded-full bg-[#D8C39E] px-2.5 py-1 text-[10px] font-medium text-[#07080A]">
                  Reserve Slot
                </span>
              </div>
            </div>
          </div>

          {/* Bottom hairline spec */}
          <div className="flex items-center justify-between border-t border-white/[0.07] pt-2 text-[9.5px] text-[#9A9893]">
            <span>UPI · Cards · Instant Dossier</span>
            <span className="font-mono tabular-nums">01 / VEDA</span>
          </div>
        </div>
      </div>
    );
  }

  // 02: Sutra Systems
  if (proof.id === "sutra") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#090B10] text-[#F4F2ED] select-none">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 65% at 24% 20%, rgba(59,70,150,0.24), transparent 62%), radial-gradient(ellipse 55% 60% at 88% 82%, rgba(216,195,158,0.12), transparent 62%)",
          }}
        />
        {/* Crisp Swiss hairline grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div
          className={`relative z-10 flex h-full flex-col justify-between ${
            isMobile ? "p-4" : "p-5 sm:p-6"
          }`}
        >
          {/* Swiss editorial top bar */}
          <div className="flex items-center justify-between border-b border-white/[0.1] pb-2.5 text-[10px]">
            <span className="font-mono tracking-[0.14em] text-[#F4F2ED]">SUTRA SYSTEMS</span>
            <span className="text-[#9A9893]">Bengaluru · Cohort IV</span>
          </div>

          {/* Main grid */}
          <div
            className={`my-auto grid gap-3.5 ${
              isMobile ? "grid-cols-1 py-2.5" : "grid-cols-12 items-stretch py-2"
            }`}
          >
            <div className={isMobile ? "" : "col-span-7 flex flex-col justify-between"}>
              <div>
                <p className="font-mono text-[9.5px] text-[#D8C39E]">
                  Applied Systems &amp; Agent Engineering
                </p>
                <h4
                  className={`mt-1.5 font-serif font-light leading-[1.06] text-[#F4F2ED] ${
                    isMobile ? "text-[21px]" : "text-[23px] sm:text-[26px]"
                  }`}
                >
                  Structured rigor for engineering fellows.
                </h4>
              </div>

              {/* Swiss syllabus ledger */}
              <div className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08] text-[10px]">
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-mono text-[#9A9893] tabular-nums">WK 01–02</span>
                  <span className="text-[#E6E3DC]">Tool-Calling &amp; Eval Harnesses</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-mono text-[#9A9893] tabular-nums">WK 03–04</span>
                  <span className="text-[#E6E3DC]">Latency Budgets &amp; Routing</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-mono text-[#9A9893] tabular-nums">WK 05–06</span>
                  <span className="text-[#E6E3DC]">Production Capstone Critique</span>
                </div>
              </div>
            </div>

            {/* Advisor & Cryptographic INR Checkout module */}
            <div
              className={`${
                isMobile ? "" : "col-span-5"
              } rounded-xl bg-[#0F1219]/92 border border-white/[0.1] p-3.5 flex flex-col justify-between gap-2.5`}
            >
              <div>
                <div className="flex items-center justify-between text-[9.5px] text-[#9A9893]">
                  <span>AI Program Advisor</span>
                  <span className="font-mono text-[#D8C39E]">Track B</span>
                </div>
                <p className="mt-1.5 text-[10.5px] leading-[1.45] text-[#D4D1CA]">
                  Recommended for backend engineers targeting production agent orchestration.
                </p>
              </div>
              <div className="space-y-1.5 border-t border-white/[0.08] pt-2 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#9A9893]">Mentor Console</span>
                  <span className="text-[#F4F2ED]">Weekly PR Audit</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9A9893]">INR Checkout</span>
                  <span className="font-mono text-[#D8C39E]">HMAC Signed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-2 text-[9.5px] text-[#9A9893]">
            <span>Syllabus · Advisor · Verified Seat Ledger</span>
            <span className="font-mono tabular-nums">02 / SUTRA</span>
          </div>
        </div>
      </div>
    );
  }

  // 03: KŌNA Spatial Atelier (with live 3-State Daylight Lighting Stage)
  const light = KONA_LIGHTING[konaLight];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#07080A] text-[#F4F2ED] select-none">
      {/* Dynamic architectural lighting field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-all duration-500"
        style={{ background: light.skyGradient }}
      />

      {/* Architectural pavilion geometry (CSS spatial perspective) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {/* Ceiling slab */}
        <div
          className="absolute top-0 left-[14%] right-[10%] h-[18%] border-b border-white/[0.12] transition-colors duration-500"
          style={{
            background: `linear-gradient(180deg, rgba(10,11,15,0.88), ${light.wallWash})`,
          }}
        />
        {/* Architectural colonnade / monolith pillars */}
        <div className="absolute top-[18%] bottom-[24%] left-[18%] w-[11%] bg-[#090A0D]/90 border-r border-white/[0.1] shadow-[14px_0_32px_rgba(0,0,0,0.65)]" />
        <div className="absolute top-[18%] bottom-[24%] left-[44%] w-[6%] bg-[#0B0C10]/85 border-r border-white/[0.09] shadow-[10px_0_24px_rgba(0,0,0,0.55)]" />
        {/* Luminous courtyard aperture */}
        <div
          className="absolute top-[20%] bottom-[26%] left-[53%] right-[14%] border border-white/[0.12] transition-all duration-500"
          style={{
            boxShadow: `inset 0 0 46px ${light.apertureGlow}`,
            background: `linear-gradient(135deg, ${light.apertureGlow}, transparent 72%)`,
          }}
        />
        {/* Reflective honed basalt floor plane */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[26%] border-t border-white/[0.1] transition-all duration-500"
          style={{ background: light.floorReflect }}
        />
      </div>

      {/* Foreground HUD & 3-State Daylight Switcher */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between ${
          isMobile ? "p-4" : "p-5 sm:p-6"
        }`}
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-serif text-[14px] tracking-[0.16em] text-[#F4F2ED]">KŌNA</span>
          <span className="font-mono text-[#D8C39E] tabular-nums">
            {light.label} · {light.kelvin}
          </span>
        </div>

        <div className="my-auto max-w-[260px]">
          <p className="text-[10px] text-[#D8C39E]/90">Pavilion Residence · Elevation IV</p>
          <h4
            className={`mt-1 font-serif font-light leading-[1.06] text-[#F4F2ED] ${
              isMobile ? "text-[21px]" : "text-[24px] sm:text-[27px]"
            }`}
          >
            Light sculpted in stone and shadow.
          </h4>
        </div>

        {/* Interactive or Preview 3-State Daylight Lighting Stage */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.1] pt-2.5">
          <div className="flex items-center gap-1 rounded-full bg-[#07080A]/80 backdrop-blur-md border border-white/[0.12] p-0.5">
            {(["dawn", "golden", "nocturne"] as KonaLightState[]).map((mode) => {
              const active = konaLight === mode;
              if (interactive) {
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setKonaLight(mode);
                    }}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#D8C39E] text-[#07080A]"
                        : "text-[#B8B4AC] hover:text-[#F4F2ED]"
                    }`}
                  >
                    {KONA_LIGHTING[mode].label}
                  </button>
                );
              }
              return (
                <span
                  key={mode}
                  onClick={(e) => {
                    e.stopPropagation();
                    setKonaLight(mode);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setKonaLight(mode);
                    }
                  }}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-[#D8C39E] text-[#07080A]"
                      : "text-[#B8B4AC] hover:text-[#F4F2ED]"
                  }`}
                >
                  {KONA_LIGHTING[mode].label}
                </span>
              );
            })}
          </div>
          <span className="font-mono text-[9.5px] text-[#B8B4AC] tabular-nums">
            03 / KŌNA
          </span>
        </div>
      </div>
    </div>
  );
}
