export type Metric = { label: string; value: string };

export type Project = {
  title: string;
  org: string;
  blurb: string;
  stack: string[];
  year: string;
  imageSeed: string;
  liveUrl: string;
  metrics: Metric[];
};

// Everything below comes from Mahdi Khorshidi's résumé.
export const projects: Project[] = [
  {
    title: "Headless Shopify B2B storefront",
    org: "Moe's Home Collection & Sundays",
    blurb:
      "A headless commerce front end on Hydrogen with server-side rendering: company approval, a sales-rep portal, net-terms checkout and PDF invoices generated in the browser.",
    stack: ["Hydrogen", "React 19", "TypeScript", "React Router 7", "SSR"],
    year: "Jun 2023 → now",
    imageSeed: "b2b-storefront",
    liveUrl: "https://dev.moeshome.com/",
    metrics: [
      { label: "lines of TS", value: "139k" },
      { label: "feature modules", value: "21" },
      { label: "routes", value: "~124" },
      { label: "tests", value: "340+" },
    ],
  },
  {
    title: "Negin Tabiat — store and admin CMS",
    org: "Founder, sole engineer",
    blurb:
      "My own e-commerce platform: a server-first, RTL storefront plus a role-based admin CMS with tag-based caching, an audit log and SMS login.",
    stack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Prisma",
      "PostgreSQL",
    ],
    year: "2024 → now",
    imageSeed: "negin-tabiat",
    liveUrl: "https://neginetabiat.com",
    metrics: [
      { label: "lines", value: "43k" },
      { label: "pages", value: "77" },
      { label: "data models", value: "38" },
      { label: "test files", value: "59" },
    ],
  },
  {
    title: "SAP ↔ Shopify integration layer",
    org: "Moe's Home Collection & Sundays",
    blurb:
      "HMAC-signed inventory webhooks and order sync with a per-minute retry queue, behind twelve embedded Shopify admin apps.",
    stack: ["Azure Functions", "Cosmos DB", "SAP HMC", "Shopify Admin Apps"],
    year: "2024 → now",
    imageSeed: "sap-sync",
    liveUrl: "https://dev.moeshome.com/",
    metrics: [
      { label: "admin apps", value: "12" },
      { label: "retry window", value: "1 min" },
      { label: "sources", value: "ERP + Azure" },
    ],
  },
  {
    title: "Headless Magento storefronts, US & Canada",
    org: "Moe's Home Collection & Sundays",
    blurb:
      "Core catalogue UX: a colour/size variant-swatch system on listing and product pages that maps every selection to the right SKU, then regionalised store switching, currency and checkout for warehouse pick-up.",
    stack: ["React", "GraphQL", "Apollo Client", "SCSS Modules"],
    year: "2023 → 2024",
    imageSeed: "magento-swatches",
    liveUrl: "https://dev.moeshome.com/",
    metrics: [
      { label: "regions", value: "2" },
      { label: "variant axes", value: "colour + size" },
      { label: "surfaces", value: "listing + PDP" },
    ],
  },
  {
    title: "Esalecar.ir web app",
    org: "Iran Fava Gostaresh",
    blurb:
      "Designed and built the public site and an internal company web app, both in React.",
    stack: ["React", "JavaScript", "REST APIs"],
    year: "Nov 2022 → Jul 2023",
    imageSeed: "esalecar",
    liveUrl: "https://esalecar.ir",
    metrics: [
      { label: "surfaces", value: "public + internal" },
      { label: "role", value: "design → ship" },
    ],
  },
  {
    title: "Product interfaces and design-system work",
    org: "Rayan Pardaz Kavosh",
    blurb:
      "React product interfaces built side by side with the design and backend teams, with a hard focus on UX and handoff.",
    stack: ["React", "SCSS", "Component systems"],
    year: "Jul 2023 → Jun 2024",
    imageSeed: "rayan-interfaces",
    liveUrl: "",
    metrics: [
      { label: "teams", value: "design + backend" },
      { label: "focus", value: "UX, handoff" },
    ],
  },
];

export const toolkit: { label: string; items: string[] }[] = [
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React 19",
      "Next.js (App Router, RSC)",
      "React Router 7 / Remix",
      "GraphQL",
      "Apollo Client",
      "Valtio",
      "react-hook-form",
    ],
  },
  {
    label: "Styling and UI",
    items: [
      "SCSS / CSS Modules",
      "Tailwind CSS",
      "BEM",
      "Component systems",
      "Responsive & accessible UI",
      "RTL layouts",
      "View Transitions",
      "Performance",
    ],
  },
  {
    label: "E-commerce",
    items: [
      "Shopify Hydrogen & Oxigen",
      "Checkout UI extensions",
      "Shopify admin apps",
      "Headless Magento",
      "Payment gateways",
      "ERP / SAP integrations",
    ],
  },
  {
    label: "Backend and ops",
    items: [
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Azure Functions",
      "Cosmos DB",
      "GitHub Actions CI/CD",
      "Vitest",
      "pnpm monorepos",
    ],
  },
];

export const timeline: {
  year: string;
  role: string;
  place: string;
  detail: string;
}[] = [
  {
    year: "Jun 2023 → now",
    role: "Senior Frontend Developer",
    place: "Moe's Home Collection & Sundays · Remote / Hybrid",
    detail:
      "Headless Shopify and Magento storefronts for a North American furniture brand: B2B commerce flows, SAP order sync, variant catalogue UX across US and Canada.",
  },
  {
    year: "2024 → now",
    role: "Founder & Sole Engineer",
    place: "Negin Tabiat · negintabiat.com",
    detail:
      "Built and run an e-commerce platform end to end: storefront, admin CMS, Torob price sync, Torob Pay installments, ZarinPal payments, JSON-LD SEO, encrypted nightly backups.",
  },
  {
    year: "Jul 2023 → Jun 2024",
    role: "Frontend Developer",
    place: "Rayan Pardaz Kavosh · Tehran",
    detail: "React product interfaces with a strong UX focus, working closely with design and backend teams.",
  },
  {
    year: "Nov 2022 → Jul 2023",
    role: "Frontend Developer",
    place: "Iran Fava Gostaresh · Tehran",
    detail: "Designed and developed Esalecar.ir and an internal company web app in React.",
  },
  {
    year: "2020",
    role: "B.Sc. Computer Engineering",
    place: "Semnan University · GPA 17/20",
    detail: "Formal CS grounding: algorithms, data structures, software engineering.",
  },
];

export const languages = ["English (professional)", "Persian"];

export const contact = {
  name: "Mahdi Khorshidi",
  initials: "MK",
  title: "Senior Frontend Engineer",
  focus: "React · TypeScript · Headless E-commerce",
  location: "Tehran, Iran",
  availability: "Open to remote and hybrid work",
  email: "mahdi.khorshidi.1998.ada@gmail.com",
  phone: "+98 910 067 6007",
  linkedin: "https://www.linkedin.com/in/mahdi-khorshidi",
  resumeUrl: "/resume.pdf",
};
