export interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  kind: string;
  city: string;
  liveUrl: string;
  /** One sentence for the home page and search results. */
  summary: string;
  cover: Shot;
  shots: Shot[];
  phone: Shot;
  brief: string;
  built: { heading: string; detail: string }[];
  decision: { heading: string; body: string };
  /** Leave `before` out when there is no earlier measurement to compare with. */
  numbers: { label: string; before?: string; after: string }[];
  next: string;
  tools: string[];
}

const HOST = "krasva.workers.dev";
const shot = (name: string, alt: string, caption: string): Shot => ({
  src: `/media/work/${name}.webp`,
  alt,
  caption,
});

/** Every business here is invented. The websites are live and work. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "nerolune",
    index: "01",
    title: "Nerolune",
    kind: "Perfume house",
    city: "Online",
    liveUrl: `https://nerolune.${HOST}`,
    summary:
      "A perfume site that opens after dusk. Pour your own scent, watch a candle burn down, and walk into a dark room where your bottle is waiting.",
    cover: shot(
      "nerolune-1",
      "Nerolune page with a round perfume bottle rising out of a flowering stone",
      "The bottle rising out of the flowering stone."
    ),
    shots: [
      shot(
        "nerolune-2",
        "A round bottle filled with amber liquid beside three paper scent strips",
        "Pour your own. Pull a strip and the bottle fills."
      ),
      shot(
        "nerolune-3",
        "A lit candle on a table with scent strips, a written note and the bottle",
        "The hour. The candle burns down as you scroll."
      ),
    ],
    phone: shot("nerolune-m", "Pouring a blend on the Nerolune site on a phone", "Pouring a blend on a phone."),
    brief:
      "Make a perfume house that works only with night flowers feel like a place you want to visit, then turn that feeling into a booked consultation.",
    built: [
      {
        heading: "Pour your own blend",
        detail:
          "Pull three paper strips and a 3D bottle fills and changes colour. Turn it with your pointer or the arrow keys.",
      },
      {
        heading: "An hour by candlelight",
        detail:
          "As you scroll, a candle burns past each step of a consultation, then goes out. A note on the table is written from your blend.",
      },
      {
        heading: "A room you walk into",
        detail: "A picture turned into a space with depth. Scrolling walks you in, and your pointer is the lamp.",
      },
      {
        heading: "A card for your evening",
        detail: "Choose a date, hour and flower, add your name, and seal it in wax. Nothing you type is sent.",
      },
    ],
    decision: {
      heading: "Softer before slower",
      body: "3D glass and candlelight can stutter on an ordinary laptop. When a computer struggles, the site draws the 3D a little less sharply so it keeps moving. If the graphics chip drops the scene, it rebuilds itself.",
    },
    numbers: [{ label: "Downloaded on first load", after: "3.1 MB" }],
    next: "For a real perfume house, we would connect the booking form to their calendar and use their own scents and photographs.",
    tools: ["Three.js", "Lenis", "Cloudflare"],
  },
  {
    slug: "kota",
    index: "02",
    title: "KOTA Developments",
    kind: "Real-estate developer",
    city: "Hyderabad",
    liveUrl: `https://kota-developments-concept.${HOST}`,
    summary:
      "A site for a residential developer that answers the first question buyers ask: what will it cost me each month?",
    cover: shot("kota-1", "KOTA home page with a residential tower at dusk", "The opening screen."),
    shots: [
      shot(
        "kota-2",
        "Home-loan calculator showing a monthly payment of 1,85,933 rupees",
        "The loan calculator. Pick a project, move a slider, and the monthly payment updates at once."
      ),
    ],
    phone: shot("kota-m", "The KOTA loan calculator on a phone", "The same calculator on a phone."),
    brief:
      "Show three residential projects in a way that feels worth the price, then help a buyer work out whether they can afford one before they call.",
    built: [
      {
        heading: "Home-loan calculator",
        detail:
          "Price, down payment, interest rate and years, with the total interest shown plainly. We checked the maths by hand against the standard loan formula.",
      },
      {
        heading: "Day and night views",
        detail: "Scroll into the tower and switch the balcony from golden hour to evening.",
      },
      {
        heading: "Site-visit request",
        detail: "A short form with project, budget and a preferred time to visit.",
      },
    ],
    decision: {
      heading: "Make it light enough for a phone",
      body: "The first version sent about 33 MB to every visitor, because the photos were print-sized and the construction film loaded straight away. We resized every photo and re-encoded the film. The page looks the same and downloads about 2 MB.",
    },
    numbers: [{ label: "Downloaded on first load", before: "33 MB", after: "1.95 MB" }],
    next: "For a real developer, we would connect the visit form to their sales team and show live unit availability.",
    tools: ["Next.js", "GSAP", "Tailwind CSS", "Cloudflare"],
  },
  {
    slug: "kona",
    index: "03",
    title: "KŌNA Spatial Atelier",
    kind: "Interior architecture studio",
    city: "Mumbai & Bengaluru",
    liveUrl: `https://kona-spatial-atelier-concept.${HOST}`,
    summary:
      "A studio site where visitors change the light in a room, choose materials, and leave with a written brief.",
    cover: shot("kona-1", "KŌNA home page with a stone courtyard at night", "The opening screen."),
    shots: [
      shot(
        "kona-2",
        "Lighting stage showing a stone and teak room at golden dusk",
        "The lighting stage. Drag the clock from morning to night and the room follows."
      ),
      shot(
        "kona-3",
        "Scope brief form beside a generated project brief",
        "The scope brief. Choose a city, size and material to get a budget range and a plan."
      ),
    ],
    phone: shot("kona-m", "The KŌNA home page on a phone", "The opening screen on a phone."),
    brief:
      "Let someone feel how a studio thinks about light and material, and turn that interest into a useful first conversation.",
    built: [
      {
        heading: "Lighting stage",
        detail: "One room at three times of day, with a slider and a split view to compare them.",
      },
      {
        heading: "Scope brief",
        detail:
          "City, floor area, material and a few words in; a sample budget range, timeline and first ideas out. You can download it or save it as a PDF.",
      },
      {
        heading: "Studio desk",
        detail: "A password-protected page where the studio reads its bookings and briefs.",
      },
    ],
    decision: {
      heading: "Images, not a heavy 3D scene",
      body: "A full 3D room would have been slow on most phones. The lighting stage blends three carefully matched images, so it feels like moving light and still works on a modest device.",
    },
    numbers: [{ label: "Downloaded on first load", before: "5.3 MB", after: "1.4 MB" }],
    next: "For a real studio, we would use their own projects and prices, and send each brief to their email.",
    tools: ["Next.js", "GSAP", "Tailwind CSS", "Cloudflare Workers"],
  },
  {
    slug: "veda",
    index: "04",
    title: "Veda Atelier",
    kind: "Cosmetic dental clinic",
    city: "Hyderabad",
    liveUrl: `https://veda-atelier-concept.${HOST}`,
    summary:
      "A calm clinic site that puts prices in the open, with a plan estimator that leads into booking.",
    cover: shot("veda-1", "Veda home page with a softly lit consultation lounge", "The opening screen."),
    shots: [
      shot(
        "veda-2",
        "Plan estimator with treatments selected and a total price range",
        "The plan estimator. Tick treatments, set the number of veneers, and see a range."
      ),
      shot(
        "veda-3",
        "Slider comparing flat white veneers with layered porcelain",
        "A slider that explains why layered porcelain looks more natural than flat white."
      ),
    ],
    phone: shot("veda-m", "The Veda home page on a phone", "The opening screen on a phone."),
    brief:
      "Cosmetic patients want to know two things before they call: will it look natural, and what might it cost? Answer both without pressure.",
    built: [
      {
        heading: "Plan estimator",
        detail:
          "Adds up sample price ranges as you choose treatments, then carries your choice into the booking form.",
      },
      {
        heading: "Natural-look comparison",
        detail: "Drag across a close-up to compare two finishes. It also works with the arrow keys.",
      },
      {
        heading: "Booking with a demo deposit",
        detail:
          "Choose a treatment, day and time, then confirm a pretend ₹500 deposit. No card is asked for and no money moves.",
      },
    ],
    decision: {
      heading: "Be plain about the pretend payment",
      body: "The first checkout looked so real that a visitor could have thought they were paying. We rewrote it to say, at the button, that nothing is charged. A demo should never leave someone unsure about their money.",
    },
    numbers: [{ label: "Downloaded on first load", before: "5.3 MB", after: "1.3 MB" }],
    next: "For a real clinic, we would connect their calendar and payment account, and use their own cases with patient consent.",
    tools: ["Next.js", "Motion", "Tailwind CSS", "Cloudflare Workers"],
  },
  {
    slug: "halcyon",
    index: "05",
    title: "Halcyon Field",
    kind: "Clothing label",
    city: "Online",
    liveUrl: `https://halcyon-field-concept.${HOST}`,
    summary:
      "A slow, cinematic shop for a five-piece collection, with a working bag, size guide and sold-out list.",
    cover: shot(
      "halcyon-2",
      "Product film of a person in a cream hoodie by a window",
      "Each piece opens with its own short AI-made film."
    ),
    shots: [
      shot("halcyon-1", "Halcyon title screen over dark hills", "The opening screen."),
      shot(
        "halcyon-3",
        "Shopping bag panel with one hoodie, size M",
        "The bag. Change the quantity, remove a piece, or go to a sample checkout."
      ),
    ],
    phone: shot("halcyon-m", "The Halcyon collection list on a phone", "The collection on a phone."),
    brief:
      "Make five simple garments feel like a place you want to be, and still let someone shop without getting lost in it.",
    built: [
      {
        heading: "Two films for each piece",
        detail: "As you scroll, an ordinary room gives way to a landscape. The films were made with AI tools.",
      },
      {
        heading: "Bag and sample checkout",
        detail: "Sizes, quantities and a running total in a side panel. The checkout stops before any payment.",
      },
      {
        heading: "Size guide and sold-out list",
        detail: "Measurements in one tap, and a notify-me form on the piece that has sold out.",
      },
    ],
    decision: {
      heading: "Load each film only when it is needed",
      body: "All ten films used to start downloading together, and the title took more than ten seconds to appear. We made the files smaller, gave each one a still image, and now fetch a film only when you reach it.",
    },
    numbers: [
      { label: "Downloaded on first load", before: "60 MB", after: "1.2 MB" },
      { label: "Time until the title appears", before: "10.7 s", after: "2.0 s" },
    ],
    next: "For a real label, we would connect a shop system for stock, payment and delivery.",
    tools: ["Next.js", "Three.js", "GSAP", "Cloudflare"],
  },
  {
    slug: "sutra",
    index: "06",
    title: "Sutra Systems",
    kind: "Online course",
    city: "Bengaluru",
    liveUrl: `https://sutra-systems-concept.${HOST}`,
    summary:
      "A course site that helps someone pick the right track, reserve a seat in a demo checkout, and prove their pass is real.",
    cover: shot("sutra-1", "Sutra home page with a glass prism and a red light beam", "The opening screen."),
    shots: [
      shot(
        "sutra-2",
        "Pass verification page confirming a sample pass",
        "The verification page. Anyone can check a pass, but it shows only initials."
      ),
    ],
    phone: shot("sutra-m", "The Sutra home page on a phone", "The opening screen on a phone."),
    brief:
      "Courses ask people to trust a stranger with their money. Show what you will build, what it costs, and what you get at the end.",
    built: [
      {
        heading: "Track advisor",
        detail: "Say what you do and what you want, and it suggests one of three tracks.",
      },
      {
        heading: "Seat reservation and pass",
        detail: "A demo checkout that issues a unique pass and a calendar invite. No money moves.",
      },
      {
        heading: "Pass verification",
        detail: "A public page to check whether a pass was really issued.",
      },
    ],
    decision: {
      heading: "Prove the pass, protect the person",
      body: "A public page that confirms a pass could easily leak who bought it. Ours returns the track, date, status and initials, nothing else, and limits how many codes one visitor can try.",
    },
    numbers: [{ label: "Downloaded on first load", before: "2.0 MB", after: "0.64 MB" }],
    next: "For a real course, we would connect a payment account and email each pass to the student.",
    tools: ["Next.js", "GSAP", "Tailwind CSS", "Cloudflare Workers"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
