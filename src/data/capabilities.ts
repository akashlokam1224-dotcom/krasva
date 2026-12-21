export type CapabilityId = "websites" | "films" | "walkthroughs";

export interface CapabilityItem {
  id: CapabilityId;
  index: string;
  title: string;
  subtitle: string;
  status?: string;
  description: string;
  listHeading: string;
  deliverables: string[];
  notesHeading: string;
  notes: { label: string; text: string }[];
  caption: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "websites",
    index: "01",
    title: "Websites",
    subtitle: "Designed around your business and quick on a phone",
    description:
      "A site that says what you do in the first few seconds, loads quickly, and gives people one clear next step.",
    listHeading: "What you get",
    deliverables: [
      "Design and build of the whole site",
      "Useful tools such as calculators and price guides",
      "An enquiry form with a private inbox",
      "Share previews, search basics and launch",
    ],
    notesHeading: "How we work",
    notes: [
      { label: "Speed", text: "We measure page weight before and after, and show you both." },
      { label: "Ownership", text: "Your domain, your hosting account and your code." },
    ],
    caption: "Real screenshots from our live concept builds.",
  },
  {
    id: "films",
    index: "02",
    title: "Launch films",
    subtitle: "Short films made with AI tools, for launches and social",
    description:
      "Fifteen to thirty seconds that show what is new and why it matters, cut for your website and for social feeds.",
    listHeading: "What you get",
    deliverables: [
      "A launch film of 15 to 30 seconds",
      "Wide, square and vertical versions",
      "Still images to post alongside it",
    ],
    notesHeading: "How we work",
    notes: [
      { label: "Made with AI", text: "We use AI tools for images and motion, and we say so." },
      { label: "Your facts", text: "Only claims you can stand behind go on screen." },
    ],
    caption: "Films made for our own concept builds. Prices and offers shown are invented.",
  },
  {
    id: "walkthroughs",
    index: "03",
    title: "3D walkthroughs",
    subtitle: "Move through a space before it is built",
    status: "In progress",
    description:
      "We are building our next walkthrough now and will show it here when it is ready. Until then, this light study from the KŌNA concept shows one room at three times of day.",
    listHeading: "What we are building towards",
    deliverables: [
      "Room-by-room walkthroughs in the browser",
      "Light studies from day to evening",
      "Floor plans people can explore",
    ],
    notesHeading: "Where it stands",
    notes: [
      { label: "Status", text: "In progress. Ask us and we will tell you honestly if we are ready." },
      { label: "Who", text: "The two of us build these together." },
    ],
    caption: "An image study, not a 3D model.",
  },
];

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  summary: string;
  artifact: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: "01",
    title: "Talk",
    duration: "Week 1",
    summary:
      "You tell us who you serve and what you want them to do. We agree what the site must answer first.",
    artifact: "A one-page plan and a price",
  },
  {
    index: "02",
    title: "Design",
    duration: "Weeks 2 – 3",
    summary:
      "You see the real look early, with your words and photos in place, and tell us what feels wrong.",
    artifact: "A working first version to open on your phone",
  },
  {
    index: "03",
    title: "Build",
    duration: "Weeks 4 – 5",
    summary:
      "We finish every page and the tools your visitors use, then test it all on phones and computers.",
    artifact: "The full site on a private link",
  },
  {
    index: "04",
    title: "Launch",
    duration: "Final week",
    summary:
      "We put it on your domain, check speed and share previews, and show you how to read your enquiries.",
    artifact: "A live site, and the code in your hands",
  },
];
