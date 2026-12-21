import { useRef, useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { CAPABILITIES, type CapabilityId } from "../data/capabilities";

interface ServicesSectionProps {
  onAddToPlan: (id: CapabilityId) => void;
}

function Toggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full bg-[#07080A]/85 backdrop-blur-md border border-white/[0.12] p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
            value === o.id ? "bg-[#D8C39E] text-[#07080A]" : "text-[#C8C5BE] hover:text-[#F4F2ED]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const STAGE =
  "relative aspect-video w-full overflow-hidden rounded-xl bg-[#07080A] border border-white/[0.1]";

function WebsitesStage() {
  const [view, setView] = useState<"computer" | "phone">("computer");
  return (
    <div className={STAGE}>
      {view === "computer" ? (
        <img
          src="/media/work/kota-1.webp"
          alt="The KOTA site on a computer"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full items-start justify-center gap-5 bg-[#12151C] px-4 pt-14">
          {["kota-m", "veda-m", "halcyon-m"].map((name, i) => (
            <img
              key={name}
              src={`/media/work/${name}.webp`}
              alt={i === 0 ? "The KOTA, Veda and Halcyon sites on phones" : ""}
              width={700}
              height={1515}
              className={`h-auto w-[42%] sm:w-[27%] rounded-xl border border-white/[0.14] ${
                i === 2 ? "hidden sm:block" : ""
              }`}
            />
          ))}
        </div>
      )}
      <div className="absolute right-3 top-3">
        <Toggle
          label="Screen size"
          options={[
            { id: "computer", label: "Computer" },
            { id: "phone", label: "Phone" },
          ]}
          value={view}
          onChange={setView}
        />
      </div>
    </div>
  );
}

function FilmsStage() {
  const [film, setFilm] = useState<"kona" | "sutra">("kona");
  return (
    <div className={STAGE}>
      <video
        key={film}
        src={`/media/${film}-reel.mp4`}
        poster={`/media/${film}-poster.jpg`}
        aria-label={film === "kona" ? "Launch film for the KŌNA concept" : "Launch film for the Sutra concept"}
        controls
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover"
      />
      <div className="absolute right-3 top-3">
        <Toggle
          label="Film"
          options={[
            { id: "kona", label: "KŌNA" },
            { id: "sutra", label: "Sutra" },
          ]}
          value={film}
          onChange={setFilm}
        />
      </div>
    </div>
  );
}

function LightStage() {
  const [evening, setEvening] = useState<"dusk" | "night">("night");
  const [split, setSplit] = useState(52);
  return (
    <div className={`${STAGE} select-none`}>
      <img
        src={`/media/showcase/kona-${evening}.jpg`}
        alt={evening === "night" ? "The room at night" : "The room at dusk"}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <img
        src="/media/showcase/kona-morning.jpg"
        alt="The same room in the morning"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-px bg-[#D8C39E]"
        style={{ left: `${split}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-[#07080A]/90 border border-[#D8C39E] text-[#D8C39E]">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>
      <input
        type="range"
        min={10}
        max={90}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Compare morning and evening light"
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-inset peer-focus-visible:ring-[#D8C39E]"
      />
      <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-[#07080A]/80 border border-white/[0.12] px-3 py-1.5 text-[12px] text-[#F4F2ED]">
        Morning
      </span>
      <div className="absolute right-3 top-3 z-20">
        <Toggle
          label="Evening light"
          options={[
            { id: "dusk", label: "Dusk" },
            { id: "night", label: "Night" },
          ]}
          value={evening}
          onChange={setEvening}
        />
      </div>
    </div>
  );
}

const STAGES = {
  websites: WebsitesStage,
  films: FilmsStage,
  walkthroughs: LightStage,
} as const;

export function ServicesSection({ onAddToPlan }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityId>("websites");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = CAPABILITIES.find((c) => c.id === activeId)!;
  const Stage = STAGES[active.id];

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + CAPABILITIES.length) % CAPABILITIES.length;
    setActiveId(CAPABILITIES[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#07080A] py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex items-center gap-2.5 text-[12.5px] text-[#9A9893]">
          <span className="font-mono text-[#D8C39E]">02.</span>
          <span>Services</span>
        </div>
        <h2
          id="services-heading"
          className="mt-3 font-serif font-light text-[clamp(2.2rem,4.4vw,3.55rem)] leading-[1.06] text-[#F4F2ED]"
        >
          Three things we make.
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {CAPABILITIES.map((cap, i) => {
              const selected = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`service-tab-${cap.id}`}
                  aria-selected={selected}
                  aria-controls="service-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(cap.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`text-left rounded-2xl p-5 sm:p-6 border transition-colors duration-200 cursor-pointer ${
                    selected
                      ? "bg-[#11141A] border-[#D8C39E]/45"
                      : "bg-[#0E1014]/65 border-white/[0.08] hover:border-white/[0.18] hover:bg-[#0E1014]"
                  }`}
                >
                  <span className="flex items-center justify-between gap-4 text-[12.5px]">
                    <span className={`font-mono tabular-nums ${selected ? "text-[#D8C39E]" : "text-[#9A9893]"}`}>
                      {cap.index}
                    </span>
                    {cap.status && <span className="text-[#9A9893]">{cap.status}</span>}
                  </span>
                  <span className="mt-2 block font-serif text-[1.65rem] leading-[1.15] text-[#F4F2ED]">
                    {cap.title}
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-[1.55] text-[#9A9893]">
                    {cap.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="service-panel"
            aria-labelledby={`service-tab-${active.id}`}
            className="lg:col-span-7 rounded-2xl bg-[#0E1014] border border-white/[0.08] p-5 sm:p-8"
          >
            <Stage key={active.id} />
            <p className="mt-3 text-[12.5px] text-[#9A9893]">{active.caption}</p>
            <p className="mt-6 text-[15px] leading-[1.68] text-[#C8C5BE] text-pretty">{active.description}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
              <div>
                <h3 className="services-sub text-[13px] font-medium text-[#D8C39E]">{active.listHeading}</h3>
                <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.5] text-[#D4D1CA]">
                  {active.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="services-sub text-[13px] font-medium text-[#D8C39E]">{active.notesHeading}</h3>
                <dl className="mt-3 space-y-3 text-[13.5px] leading-[1.5]">
                  {active.notes.map((n) => (
                    <div key={n.label}>
                      <dt className="text-[#9A9893]">{n.label}</dt>
                      <dd className="text-[#D4D1CA]">{n.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAddToPlan(active.id)}
              className="mt-7 inline-flex items-center gap-1.5 py-1 text-[13.5px] font-medium text-[#D8C39E] hover:text-[#F4F2ED] transition-colors cursor-pointer"
            >
              <span>Add to a project plan</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
