export const filters = [
  "All Work",
  "Product & UX",
  "Design Systems",
  "Brand Identity",
  "Motion & 3D",
  "AI-Native Builds",
];
export const campaign = { profit: 1.37, conversion: 93 };
export const cv = "/archive/dominic-kirby-cv.docx";
export type Artifact = { src: string; caption: string; video?: string };
function art(file: string, caption: string, video?: string): Artifact {
  return {
    src: "/archive/" + file,
    caption,
    video: video && "/archive/" + video,
  };
}
const brand = [
  art("rezolve-cover.webp", "Rezolve Ai brand guidelines"),
  art("rezolve-logo.webp", "Primary logo"),
  art("rezolve-mark.webp", "Brand mark"),
  art("rezolve-colour.webp", "Colour palette"),
  art("rezolve-type.webp", "Typography"),
  art("rezolve-system.webp", "Identity system"),
  art("addventure-application.webp", "AddVenture · Presentation mockup"),
];
const retail = [
  art("george-denim-layout-iterations.png", "Denim · Layout iterations"),
  art("george-denim-grid-execution.png", "Denim · Grid execution"),
  art("george-denim-banner-explorations.png", "Denim · Banner explorations"),
  art("george-banner.webp", "Campaign banner"),
  art("george-banner-2.webp", "Alternative banner"),
  art("george-email.webp", "Full email layout"),
];
const tower = art(
  "tower.webp",
  "Rezolve Ai · Tower animation",
  "rezolve-motion.mp4",
);
const pitch = {
  label: "Rezolve Pay identity proposal (PDF)",
  href: "/archive/rezolve-pay-brand-pitch.pdf",
};
const film = {
  label: "Watch More time for what matters",
  href: "https://youtu.be/5vxU8x9QljQ",
};
const events = [
  { label: "Shoptalk main stage", href: "https://youtu.be/kSfZFAEXIbw" },
  { label: "Nasdaq anniversary wrap", href: "https://youtu.be/lodGlxwsLYw" },
];
function media(
  slug: string,
  gallery: Artifact[] = [],
  links: { label: string; href: string }[] = [],
  video?: string,
  cover = `/work/${slug}/poster.webp`,
  caption = "Concept poster",
) {
  return { slug, cover, video, gallery, links, caption };
}
export const projects = [
  {
    ...media("yousame"),
    title: "youSAME",
    tags: ["Product & UX", "AI-Native Builds"],
    year: "2026",
    role: "Design Engineer",
    deliverables: "Next.js web app",
    impact: "Shared workspace",
    summary:
      "A practice workspace for client records, documents and recurring deadlines.",
    challenge:
      "An accountant needs to see what is due next without losing the history behind a client’s records. A late entry makes that harder: the date work happened isn’t always the day someone records it.",
    approach:
      "I took the product from mapping the accountant’s day to building the web app. I organised work around the client, so onboarding, documents and notes have a common starting point. Role-based views change what each person sees without splitting the record.",
    craft:
      "I built the interface in Next.js with Supabase behind it. Retrospective entry lets the accountant record earlier activity, while archiving keeps inactive work out of the current list. Notes stay alongside the work they explain.",
    flow: [
      "Onboard a client",
      "Attach documents",
      "Track recurring deadlines",
      "Archive the record",
    ],
    outcome:
      "The accountant can look ahead at recurring work and back at the context of a past entry in the same workspace. Separating active work from history mattered as much as the onboarding flow.",
    metrics: ["Next.js", "Supabase"],
  },
  {
    ...media("asda-george", retail, [
      { label: "Desktop walkthrough", href: "https://youtu.be/MzXq4cuYIqU" },
      { label: "Mobile walkthrough", href: "https://youtu.be/d8YR0Wtrs2Q" },
    ]),
    title: "ASDA George",
    tags: ["Product & UX", "Design Systems"],
    year: "2022–2025",
    role: "UX/UI Digital Designer · Biglight",
    deliverables: "Figma library, CRM",
    impact: "93% team peak",
    summary:
      "Reusable modules for George across mobile, web and email at Biglight.",
    challenge:
      "Seasonal retail campaigns change faster than a team can redesign every page and email. Shoppers still need to recognise the offer when they move from their inbox to the storefront.",
    approach:
      "At Biglight, I worked with marketing, development and product teams to separate the parts of a page that change with a campaign from the patterns shoppers rely on. I built accessibility into the individual Figma modules so teams could reuse those decisions.",
    craft:
      "For denim, I explored banner treatments and grid layouts before bringing them together in the storefront. Interactive prototypes let us review how product selection worked on desktop and mobile before handoff.",
    outcome: `George CRM campaigns recorded 40–50% open rates, conversion up to ${campaign.conversion}% and profit ranging from £340K to £${campaign.profit}M+ per email. These are campaign team results, not a measured lift from my design work alone.`,
    metrics: ["40–50% open rate", "93% peak conversion"],
  },
  {
    ...media(
      "rezolve-ai",
      brand,
      [
        pitch,
        { label: "Product experience", href: "https://youtu.be/uW61yQ1pz4o" },
        ...events,
      ],
      tower.video,
      undefined,
      tower.caption,
    ),
    title: "Rezolve Ai",
    tags: ["Product & UX", "Design Systems", "Brand Identity", "Motion & 3D"],
    year: "2025–2026",
    role: "Senior Designer",
    deliverables: "Identity, UI, 3D",
    impact: "Global rebrand",
    summary:
      "A shared identity for conversational commerce, payments and event screens.",
    challenge:
      "A shopper talking to an AI assistant and an audience watching a launch in Times Square have very different amounts of time to take in a message. Both needed to recognise Rezolve Ai.",
    approach:
      "I developed the company guidelines from scratch in partnership with the executive team. I defined how rezolvePay, AddVenture and the Truther bridge identity relate to the parent brand, rather than treating each launch as a separate design problem.",
    craft:
      "I partnered with the CTO and CPO on product UX/UI, including the AI voice assistant, and reviewed app concepts produced by an agency. For Shoptalk and Nasdaq MarketSite, I translated the same hierarchy into large-format motion.",
    outcome:
      "The guidelines gave product, marketing, investor relations and PR teams a common reference. The payment proposal shows how that identity can adapt to a small checkout surface.",
    metrics: ["Brand guidelines", "Voice UX", "3D motion"],
  },
  {
    ...media("aropa"),
    title: "ARO / AROPA",
    tags: ["Product & UX", "Brand Identity", "AI-Native Builds"],
    year: "2026",
    role: "Design Engineer",
    deliverables: "B2B prototype",
    impact: "Artist discovery",
    summary:
      "A corporate art marketplace prototype built around seasonal rotations.",
    challenge:
      "When artwork rotates through a workplace, the connection to its creator can disappear. A business needs to choose work for a season, while a visitor wants to know who made the piece in front of them.",
    approach:
      "I shaped the proposition and mapped the two journeys around one shared destination: the artist profile. That decision connected the identity and the marketplace with the physical exhibition.",
    craft:
      "I built a Next.js and Supabase prototype for the corporate selection journey. A QR link beside each work takes visitors directly to its artist instead of asking them to search the catalogue.",
    flow: [
      "Choose a rotation",
      "Display artwork",
      "Scan a QR code",
      "Meet the artist",
    ],
    outcome:
      "The prototype demonstrates both routes into artist discovery. The profile remains useful even as the collection on the walls changes.",
    metrics: ["Seasonal rotation", "QR profiles"],
  },
  {
    ...media("livia-match", [], [film]),
    title: "Livia Match",
    tags: ["Motion & 3D", "Product & UX"],
    year: "2026",
    role: "Motion Designer",
    deliverables: "Launch film",
    impact: "Product launch",
    summary:
      "A stop-motion-style film showing how an agent briefs an AI property search.",
    challenge:
      "Agents spend evenings comparing properties. For Lab378’s launch film, the challenge was to explain how matching works without turning the story into a feature tour.",
    approach:
      "I wrote and directed the story of Silas, a beaver estate agent working late. The film follows him from a client brief to a shortlist and home to his family. A golden trail makes the matching process visible.",
    craft:
      "I used Google Veo 3 to create a claymation look, then tracked Figma screens into the footage with Mocha AE. My role covered film direction, production and screen compositing, not ownership of the underlying product UX.",
    outcome:
      "The finished film, “More time for what matters”, connects the search interaction to the time Silas gets back. It is the only film here made with Veo 3.",
    metrics: ["Art direction", "Mocha AE"],
  },
  {
    ...media("automation-lab"),
    title: "Creative Automation Lab",
    tags: ["Motion & 3D", "AI-Native Builds"],
    year: "2025–2026",
    role: "Design Engineer",
    deliverables: "Scripts, rigs",
    impact: "Repeatable builds",
    summary: "Production tools for repeatable UI walkthroughs and 3D motion.",
    challenge:
      "Small changes to a product screen can ripple through an entire walkthrough. Repeating those edits by hand takes time away from motion direction.",
    approach:
      "I separated changing content from fixed animation rules. Structured CSV inputs drive walkthroughs, with Figma MCP connecting design context to production.",
    craft:
      "I wrote custom Python and ExtendScript rigs for Blender and After Effects. The scripts take care of repeatable setup while timing and composition remain creative decisions.",
    flow: ["Prepare CSV", "Run ExtendScript", "Review in After Effects"],
    outcome:
      "I can reuse a setup across screen variants and revise content without rebuilding each animation. Keeping creative decisions outside the script makes the same tools useful across projects.",
    metrics: ["Python", "ExtendScript"],
  },
].map((p, i) => ({ ...p, index: String(i + 1).padStart(2, "0") }));
export type Project = (typeof projects)[number];
export const ranges = {
  brand: {
    title: "Brand Identity",
    intro:
      "How a corporate identity extends into payments, new ventures and the spaces where people encounter art.",
    cover: brand[0].src,
    features: [
      {
        title: "Rezolve Ai",
        text: projects[2].approach,
        artifacts: brand,
        links: [pitch],
      },
      {
        title: "ARO / AROPA",
        text: projects[3].approach,
        artifacts: [
          { src: projects[3].cover, caption: "AROPA · Concept poster" },
        ],
        links: [{ label: "Explore the prototype story", href: "/work/aropa" }],
      },
    ],
  },
  motion: {
    title: "Motion & Visual Craft",
    intro:
      "From a product story told in claymation style to a building-sized animation in Times Square.",
    cover: projects[4].cover,
    features: [
      {
        title: "Livia Match",
        text: projects[4].craft,
        artifacts: [
          { src: projects[4].cover, caption: "Livia Match · Concept poster" },
        ],
        links: [film],
      },
      {
        title: "Rezolve Ai",
        text: "I designed modular motion for Shoptalk Vegas and Europe and animated the Nasdaq wrap for Rezolve’s tenth anniversary.",
        artifacts: [tower],
        links: events,
      },
      {
        title: "Not On The Highstreet",
        text: "As Digital Designer I built templates and adapted seasonal creative across email, social and motion.",
        artifacts: [
          art("advent.webp", "Advent campaign", "noths-advent.mp4"),
          art("noths-social.webp", "Social campaign creative"),
        ],
        links: [
          { label: "Creative Automation Lab", href: "/work/automation-lab" },
        ],
      },
    ],
  },
};
