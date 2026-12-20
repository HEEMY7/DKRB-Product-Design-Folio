export type MockupName =
  | "yousame-trio"
  | "yousame-dashboard"
  | "yousame-add"
  | "yousame-documents"
  | "yousame-reminder";

export type Media =
  | {
      kind: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      fit?: "contain" | "cover";
      position?: string;
      rounded?: boolean;
    }
  | {
      kind: "video";
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
      rounded?: boolean;
    }
  | { kind: "mockup"; name: MockupName; alt: string }
  | { kind: "placeholder"; label: string; ratio: string };

export type Link = { label: string; href: string };

export type StudyMedia = {
  layout: "wide" | "detail" | "sequence";
  ratio: string;
  items: Media[];
  caption: string;
  stage?: boolean;
};

export type OutcomeFact = { value: string; caption: string };

type SectionBase = { id: string; draft?: boolean };

export type StudySection = SectionBase &
  (
    | { variant: "chapter"; label: string; statement: string; media?: StudyMedia }
    | { variant: "prose"; label: string; body: string[]; links?: Link[] }
    | {
        variant: "feature";
        heading: string;
        body: string;
        list?: string[];
        links?: Link[];
        media?: StudyMedia;
      }
    | { variant: "interlude"; media: StudyMedia }
    | { variant: "outcomes"; label: string; facts: OutcomeFact[]; reflection: string }
  );

export type Project = {
  slug: string;
  title: string;
  published: boolean;
  summary: [string, string];
  studySummary: string;
  years: string;
  role: string;
  scope: string;
  links: Link[];
  preview: Media;
  previewRatio: string;
  previewNote?: string;
  previewLabel: string;
  cover: Media[];
  coverRatio: string;
  coverNote?: string;
  sections: StudySection[];
};

export const contact = {
  email: "domkirby.pro@gmail.com",
  linkedin: "https://www.linkedin.com/in/dominic-kirby-71b7ba14a/",
  linkedinLabel: "linkedin.com/in/dominic-kirby",
  cv: "/archive/dominic-kirby-cv.docx",
};

const georgeGrid: Media = {
  kind: "image",
  src: "/archive/george-denim-grid-execution.png",
  alt: "George Destination Denim page shown at desktop and mobile widths, with fit tiles for Wonder Fit, Skinny, Straight, Mom and Jegging.",
  width: 2648,
  height: 1872,
  fit: "contain",
};

export const projects: Project[] = [
  {
    slug: "yousame",
    title: "youSAME",
    published: true,
    summary: [
      "A practice workspace where accountants keep client records, documents and recurring deadlines together.",
      "I took the product from mapping the accountant’s day to building the web app, organising onboarding, documents and notes around the client.",
    ],
    studySummary:
      "A practice workspace for client records, documents and recurring deadlines. I mapped the accountant’s day, designed the interface and built the web app.",
    years: "2026",
    role: "Design Engineer",
    scope: "Product design and Next.js build",
    links: [],
    preview: {
      kind: "mockup",
      name: "yousame-trio",
      alt: "Three youSAME screens: adding a client, a documents checklist with two missing items, and a reminder being set.",
    },
    previewRatio: "869 / 548",
    previewNote: "Illustrative mockup with fictional client data",
    previewLabel: "View the youSAME case study",
    cover: [
      {
        kind: "mockup",
        name: "yousame-add",
        alt: "Add client form with name, entity type, year end and assigned accountant.",
      },
      {
        kind: "mockup",
        name: "yousame-documents",
        alt: "Documents checklist for a fictional client showing two missing items above two received items.",
      },
      {
        kind: "mockup",
        name: "yousame-reminder",
        alt: "Reminder confirmation for the two missing documents, repeating weekly until received.",
      },
    ],
    coverRatio: "1275 / 482",
    coverNote: "Illustrative mockup with fictional client data",
    sections: [
      {
        id: "challenge",
        variant: "chapter",
        label: "Challenge",
        statement:
          "An accountant needs to see what is due next without losing the history behind a client’s records.",
      },
      {
        id: "solution",
        variant: "prose",
        label: "Solution",
        body: [
          "youSAME is a shared workspace for a small accounting practice. Each client has one record that holds onboarding details, documents, notes and recurring deadlines.",
          "I took the product from mapping the accountant’s day to building the web app. I designed the interface and built it in Next.js with Supabase behind it. Role-based views change what each person sees without splitting the record.",
        ],
      },
      {
        id: "overview",
        variant: "interlude",
        media: {
          layout: "wide",
          ratio: "1275 / 870",
          stage: true,
          items: [
            {
              kind: "video",
              src: "/v2/yousame-desktop-tour.mp4",
              poster: "/v2/yousame-desktop-tour-poster.webp",
              alt: "Desktop tour of youSAME: the practice overview, onboarding leads, the jobs board, filing deadlines, bank CSV reconciliation and team settings.",
              width: 1500,
              height: 1092,
            },
          ],
          caption:
            "One client, from lead to job. The desktop tour moves through the practice overview, onboarding, jobs, deadlines and bank reconciliation, ending with the job handed to a reviewer. Sandbox with sample data.",
        },
      },
      {
        id: "key-product-flow",
        variant: "chapter",
        label: "Key product flow",
        statement: "Follow a client from first enquiry to a job ready for sign-off.",
      },
      {
        id: "client-first",
        variant: "feature",
        heading: "Organise the work around the client, not the task",
        body: "Onboarding, documents and notes share a common starting point. Activating a lead creates the client record and its first job together, so paperwork is tracked from the moment the client is accepted.",
        media: {
          layout: "detail",
          ratio: "1 / 1",
          stage: true,
          items: [
            {
              kind: "video",
              src: "/v2/yousame-onboarding.mp4",
              poster: "/v2/yousame-onboarding-poster.webp",
              alt: "Mobile recording: a lead is reviewed and activated, then found in the client directory with her job awaiting documents.",
              width: 828,
              height: 1820,
            },
          ],
          caption:
            "Client onboarding on mobile. Maya Ellis is activated from the leads queue, and her record appears in the directory with a job already waiting for documents. Sample data.",
        },
      },
      {
        id: "missing-first",
        variant: "feature",
        heading: "Show what is missing before what is received",
        body: "Missing documents and upcoming deadlines need to be visible together, so the accountant can chase what is outstanding before it holds up a return.",
        media: {
          layout: "detail",
          ratio: "4 / 5",
          stage: true,
          items: [
            {
              kind: "mockup",
              name: "yousame-documents",
              alt: "Documents checklist for a fictional client showing two missing items above two received items.",
            },
          ],
          caption: "What is still outstanding? Missing items sit above received ones, with a count in the heading.",
        },
      },
      {
        id: "bank-reconciliation",
        variant: "feature",
        heading: "Let the bank statement do the matching",
        body: "Uploading a bank CSV matches most payments to the right HMRC box automatically and flags the rest. The accountant reviews only the exceptions, approving a CIS deduction or excluding a non-allowable expense, and watches the box totals update before locking them.",
        media: {
          layout: "detail",
          ratio: "1 / 1",
          stage: true,
          items: [
            {
              kind: "video",
              src: "/v2/yousame-reconciliation.mp4",
              poster: "/v2/yousame-reconciliation-poster.webp",
              alt: "Mobile recording: a bank CSV with ten transactions, two flagged for review, approved and locked into an HMRC box summary.",
              width: 828,
              height: 1820,
            },
          ],
          caption:
            "Bank reconciliation on mobile. Eight of ten payments match on upload; the two flagged ones are resolved before the totals are locked and handed off. Sample data.",
        },
      },
      {
        id: "job-handoff",
        variant: "feature",
        heading: "Hand off the job with its context attached",
        body: "When a preparer finishes, the job moves to a senior reviewer with its checklist, tax figures and handoff notes intact. Role-based views mean the reviewer’s filter shows the job as soon as it arrives, without a separate message to explain it.",
        media: {
          layout: "detail",
          ratio: "1 / 1",
          stage: true,
          items: [
            {
              kind: "video",
              src: "/v2/yousame-handoff.mp4",
              poster: "/v2/yousame-handoff-poster.webp",
              alt: "Mobile recording: a preparer checks a client’s documents, tax summary and notes, then hands the job to a reviewer.",
              width: 828,
              height: 1820,
            },
          ],
          caption:
            "Job handoff on mobile. Anna confirms Oliver Bennett’s documents and figures, then hands the job to Denise, where it appears under Denise Review. Sample data.",
        },
      },
      {
        id: "retrospective-entry",
        variant: "feature",
        heading: "Record work on the date it happened",
        body: "A late entry makes the picture harder to read, because the date work happened isn’t always the day someone records it. Retrospective entry lets the accountant record earlier activity on its real date.",
      },
      {
        id: "behind-the-scenes",
        variant: "chapter",
        label: "Behind the scenes",
        statement: "Archiving keeps inactive work out of the current list without deleting its history.",
        draft: true,
        media: {
          layout: "wide",
          ratio: "16 / 7",
          items: [
            {
              kind: "placeholder",
              label: "Annotated exploration of task-first versus client-first structure",
              ratio: "16 / 7",
            },
          ],
          caption: "To confirm with Dominic: which structures were compared before choosing the client record, and why the alternative was rejected.",
        },
      },
      {
        id: "outcomes",
        variant: "outcomes",
        label: "Outcomes",
        facts: [
          { value: "Design Engineer", caption: "From mapping the day to the build" },
          { value: "Next.js", caption: "With Supabase behind it" },
          { value: "4 core tasks", caption: "Onboard, attach, track, archive" },
        ],
        reflection:
          "The accountant can look ahead at recurring work and back at the context of a past entry in the same workspace. Separating active work from history mattered as much as the onboarding flow.",
      },
    ],
  },
  {
    slug: "rezolve-ai",
    title: "Rezolve Ai",
    published: true,
    summary: [
      "A shared identity and product language for conversational commerce, payments and event screens.",
      "I partnered with the CTO and CPO on product UX/UI, including the AI voice assistant, and developed the brand guidelines from scratch.",
    ],
    studySummary:
      "A shared identity for conversational commerce, payments and event screens. I partnered with the CTO and CPO on product UX/UI, including the AI voice assistant.",
    years: "2025–2026",
    role: "Senior Designer",
    scope: "Identity, product UI and 3D motion",
    links: [{ label: "Product experience", href: "https://youtu.be/uW61yQ1pz4o" }],
    preview: {
      kind: "video",
      src: "/assets/voice-agent.mp4",
      poster: "/v2/voice-agent-poster.webp",
      alt: "Demo recording of the Rezolve Ai site with the voice assistant microphone control.",
      width: 1920,
      height: 1080,
      rounded: true,
    },
    previewRatio: "869 / 548",
    previewNote: "Demo recording",
    previewLabel: "View the Rezolve Ai case study",
    cover: [
      {
        kind: "video",
        src: "/assets/voice-agent.mp4",
        poster: "/v2/voice-agent-poster.webp",
        alt: "Demo recording of the Rezolve Ai voice assistant entry point.",
        width: 1920,
        height: 1080,
      },
    ],
    coverRatio: "1275 / 600",
    coverNote: "Demo recording",
    sections: [
      {
        id: "challenge",
        variant: "chapter",
        label: "Challenge",
        statement:
          "A shopper talking to an AI assistant and an audience watching a launch have very different amounts of time.",
      },
      {
        id: "solution",
        variant: "prose",
        label: "Solution",
        body: [
          "Both needed to recognise Rezolve Ai. The identity had to hold together across a conversation, a checkout and a building-sized screen in Times Square.",
          "I developed the company guidelines from scratch in partnership with the executive team. I partnered with the CTO and CPO on product UX/UI, including the AI voice assistant, and reviewed app concepts produced by an agency.",
        ],
      },
      {
        id: "key-product-flow",
        variant: "chapter",
        label: "Key product flow",
        statement: "Follow a shopper’s ambiguous request through clarification to a product choice.",
        draft: true,
        media: {
          layout: "sequence",
          ratio: "1275 / 560",
          stage: true,
          items: [
            { kind: "placeholder", label: "Shopper request", ratio: "9 / 16" },
            { kind: "placeholder", label: "Assistant clarifies", ratio: "9 / 16" },
            { kind: "placeholder", label: "Product choice", ratio: "9 / 16" },
          ],
          caption:
            "To confirm with Dominic: which parts of the conversational interface he designed, and the clarification step a shopper sees. Demo screens needed.",
        },
      },
      {
        id: "identity-system",
        variant: "feature",
        heading: "Relate every launch to the parent brand",
        body: "Instead of solving each launch as a separate problem, I defined how rezolvePay, AddVenture and the Truther bridge identity relate to Rezolve Ai. The guidelines cover the logo, mark, colour, typography and the system that connects them.",
        links: [
          { label: "Rezolve Pay identity proposal (PDF)", href: "/archive/rezolve-pay-brand-pitch.pdf" },
        ],
        media: {
          layout: "sequence",
          ratio: "850 / 479",
          items: [
            {
              kind: "image",
              src: "/archive/rezolve-logo.webp",
              alt: "Rezolve Ai primary logo page from the brand guidelines.",
              width: 850,
              height: 479,
              rounded: true,
            },
            {
              kind: "image",
              src: "/archive/rezolve-colour.webp",
              alt: "Rezolve Ai colour palette page from the brand guidelines.",
              width: 850,
              height: 479,
              rounded: true,
            },
            {
              kind: "image",
              src: "/archive/rezolve-type.webp",
              alt: "Rezolve Ai typography page from the brand guidelines.",
              width: 850,
              height: 479,
              rounded: true,
            },
          ],
          caption:
            "What can product, marketing and investor teams reuse? Logo, colour and type from the guidelines.",
        },
      },
      {
        id: "large-format",
        variant: "feature",
        heading: "Carry the same hierarchy to building scale",
        body: "For Shoptalk and Nasdaq MarketSite, I translated the same hierarchy into large-format motion.",
        links: [
          { label: "Shoptalk main stage", href: "https://youtu.be/kSfZFAEXIbw" },
          { label: "Nasdaq anniversary wrap", href: "https://youtu.be/lodGlxwsLYw" },
        ],
        media: {
          layout: "wide",
          ratio: "1832 / 1080",
          items: [
            {
              kind: "video",
              src: "/archive/rezolve-motion.mp4",
              poster: "/v2/tower-poster.webp",
              alt: "Rezolve Ai tower animation in blue chrome.",
              width: 1832,
              height: 1080,
              rounded: true,
            },
          ],
          caption:
            "Does the hierarchy survive at building scale? The tower animation produced for event screens.",
        },
      },
      {
        id: "outcomes",
        variant: "outcomes",
        label: "Outcomes",
        facts: [
          { value: "Senior Designer", caption: "Partnered with the CTO and CPO" },
          { value: "3 identities", caption: "rezolvePay, AddVenture and Truther" },
          { value: "2 venues", caption: "Shoptalk and Nasdaq MarketSite" },
        ],
        reflection:
          "The guidelines gave product, marketing, investor relations and PR teams a common reference. The payment proposal shows how that identity can adapt to a small checkout surface.",
      },
    ],
  },
  {
    slug: "george-at-asda",
    title: "George at ASDA",
    published: true,
    summary: [
      "Reusable modules for George across mobile, web and email, built at Biglight.",
      "I separated the parts of a page that change with a campaign from the patterns shoppers rely on, and built accessibility into each Figma module.",
    ],
    studySummary:
      "Reusable modules for George across mobile, web and email. At Biglight, I separated what changes with a campaign from the patterns shoppers rely on.",
    years: "2022–2025",
    role: "UX/UI Digital Designer · Biglight",
    scope: "Figma library and CRM",
    links: [
      { label: "Desktop walkthrough", href: "https://youtu.be/MzXq4cuYIqU" },
      { label: "Mobile walkthrough", href: "https://youtu.be/d8YR0Wtrs2Q" },
    ],
    preview: georgeGrid,
    previewRatio: "869 / 548",
    previewLabel: "View the George at ASDA case study",
    cover: [
      {
        kind: "image",
        src: "/archive/george-denim-layout-iterations.png",
        alt: "Destination Denim layout iterations for George at desktop and mobile widths.",
        width: 2646,
        height: 1876,
        fit: "cover",
        position: "center top",
      },
    ],
    coverRatio: "1275 / 600",
    sections: [
      {
        id: "challenge",
        variant: "chapter",
        label: "Challenge",
        statement: "Seasonal campaigns change faster than a team can redesign every page and email.",
      },
      {
        id: "solution",
        variant: "prose",
        label: "Solution",
        body: [
          "Shoppers still need to recognise the offer when they move from their inbox to the storefront.",
          "At Biglight, I worked with marketing, development and product teams on George. I separated the parts of a page that change with a campaign from the patterns shoppers rely on, and built accessibility into the individual Figma modules so teams could reuse those decisions.",
        ],
      },
      {
        id: "exploration",
        variant: "feature",
        heading: "Explore the banner before the grid",
        body: "For denim, I explored banner treatments and grid layouts separately before bringing them together on the storefront.",
        media: {
          layout: "detail",
          ratio: "1064 / 1626",
          items: [
            {
              kind: "image",
              src: "/archive/george-denim-banner-explorations.png",
              alt: "Destination Denim banner treatment explorations.",
              width: 1064,
              height: 1626,
              fit: "contain",
            },
          ],
          caption: "Which banner treatment carries the campaign? Explorations before the storefront layout.",
        },
      },
      {
        id: "component-rules",
        variant: "feature",
        heading: "Turn one proven module into a reusable rule",
        body: "To confirm with Dominic: one Figma component, its variants and the production problem each rule solved.",
        draft: true,
        media: {
          layout: "wide",
          ratio: "16 / 7",
          items: [
            { kind: "placeholder", label: "Figma component anatomy and state variants", ratio: "16 / 7" },
          ],
          caption: "What could be reused across campaigns?",
        },
      },
      {
        id: "responsive-layout",
        variant: "feature",
        heading: "Review desktop and mobile before handoff",
        body: "Interactive prototypes let us review how product selection works on the denim storefront at both widths before development.",
        links: [
          { label: "Desktop walkthrough", href: "https://youtu.be/MzXq4cuYIqU" },
          { label: "Mobile walkthrough", href: "https://youtu.be/d8YR0Wtrs2Q" },
        ],
        media: {
          layout: "wide",
          ratio: "2648 / 1872",
          items: [georgeGrid],
          caption: "Does the grid hold at both widths? The final Destination Denim page on desktop and mobile.",
        },
      },
      {
        id: "email",
        variant: "interlude",
        media: {
          layout: "detail",
          ratio: "403 / 900",
          items: [
            {
              kind: "image",
              src: "/archive/george-email.webp",
              alt: "Top of a George campaign email built from the reusable modules.",
              width: 403,
              height: 2600,
              fit: "cover",
              position: "top",
            },
          ],
          caption:
            "How does the inbox connect to the storefront? The opening of a campaign email built from the same modules.",
        },
      },
      {
        id: "outcomes",
        variant: "outcomes",
        label: "Outcomes",
        facts: [
          { value: "40–50%", caption: "Open rates across George CRM campaigns" },
          { value: "Up to 93%", caption: "Campaign conversion" },
          { value: "£1.37M+", caption: "Highest recorded profit per email" },
        ],
        reflection:
          "Profit ranged from £340K to £1.37M+ per email. These are campaign team results, not a measured lift from my design work alone.",
      },
    ],
  },
  {
    slug: "aropa",
    title: "ARO / AROPA",
    published: false,
    summary: ["A corporate art marketplace prototype built around seasonal rotations.", "Unpublished in V2."],
    studySummary: "Unpublished.",
    years: "2026",
    role: "Design Engineer",
    scope: "B2B prototype",
    links: [],
    preview: { kind: "placeholder", label: "Unpublished", ratio: "869 / 548" },
    previewRatio: "869 / 548",
    previewLabel: "Unpublished",
    cover: [],
    coverRatio: "1275 / 482",
    sections: [],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const index = publishedProjects.findIndex((p) => p.slug === slug);
  if (index === -1 || publishedProjects.length < 2) return undefined;
  return publishedProjects[(index + 1) % publishedProjects.length];
}

export type OtherWork = {
  id: string;
  title: string;
  description: string;
  link?: Link;
  media: Media;
};

export const otherWork: OtherWork[] = [
  {
    id: "motion-interaction",
    title: "Motion & Interaction",
    description:
      "Modular motion for Shoptalk Vegas and Europe, and the Nasdaq wrap for Rezolve’s tenth anniversary.",
    link: { label: "Shoptalk main stage", href: "https://youtu.be/kSfZFAEXIbw" },
    media: {
      kind: "video",
      src: "/archive/rezolve-motion.mp4",
      poster: "/v2/tower-poster.webp",
      alt: "Rezolve Ai tower animation in blue chrome.",
      width: 1832,
      height: 1080,
      rounded: true,
    },
  },
  {
    id: "visual-design",
    title: "Visual Design",
    description:
      "As Digital Designer at Not On The High Street, I built templates and adapted seasonal creative across email, social and motion.",
    media: {
      kind: "image",
      src: "/archive/noths-social.webp",
      alt: "Not On The High Street seasonal social creative.",
      width: 1600,
      height: 1686,
      fit: "contain",
    },
  },
  {
    id: "brand-identity",
    title: "Brand Identity",
    description:
      "Rezolve Ai brand guidelines, developed from scratch with the executive team and extended to rezolvePay and AddVenture.",
    link: {
      label: "Rezolve Pay proposal (PDF)",
      href: "/archive/rezolve-pay-brand-pitch.pdf",
    },
    media: {
      kind: "image",
      src: "/archive/rezolve-cover.webp",
      alt: "Cover of the Rezolve Ai brand guidelines.",
      width: 850,
      height: 479,
      fit: "contain",
      rounded: true,
    },
  },
];

export const experience = [
  {
    category: "Experience",
    entries: [
      { title: "Rezolve Ai", detail: "Senior Designer · 2025–2026" },
      { title: "Biglight", detail: "UX/UI Digital Designer · 2022–2025" },
      { title: "Not On The High Street", detail: "Digital Designer" },
    ],
  },
  {
    category: "Selected freelance",
    entries: [
      { title: "Lab378 · Livia Match", detail: "Motion Designer · 2026" },
    ],
  },
];
