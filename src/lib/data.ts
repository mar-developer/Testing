import type { LucideIcon } from "lucide-react";
import {
  Layers,
  Camera,
  Clapperboard,
  Workflow,
} from "lucide-react";

export type NavItem = { no: string; label: string; href: string };

export const navItems: NavItem[] = [
  { no: "01", label: "Work", href: "#work" },
  { no: "02", label: "Services", href: "#services" },
  { no: "03", label: "About", href: "#about" },
  { no: "—", label: "Packages", href: "#packages" },
  { no: "—", label: "Contact", href: "#contact" },
];

export type Stat = { value: number; suffix: string; label: string };

export const heroStats: Stat[] = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 30, suffix: "+", label: "Brands & clients" },
  { value: 5, suffix: "+", label: "Years creating" },
];

export const marqueeWords = [
  "Create",
  "Automate",
  "Deliver",
  "120+ Projects",
  "30+ Clients",
  "AI-native studio",
];

/* ---------------- WORK / project gallery ----------------
   NOTE: these are placeholder projects on the extracted source imagery.
   Swap titles/blurbs/tools (and drop in your own images) to make it yours. */
export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  blurb: string;
  tools: string[];
};

export const projects: Project[] = [
  {
    id: "streetwear-flatlay",
    title: "Streetwear Flatlay System",
    category: "Fashion",
    image: "/images/showcase.jpg",
    blurb:
      "A repeatable flat-lay pipeline for an e-commerce label — editorial product photography generated and retouched entirely with AI.",
    tools: ["Midjourney", "Photoshop", "n8n"],
  },
  {
    id: "loungewear-window",
    title: "Loungewear Window Series",
    category: "Portrait",
    image: "/images/portrait-window.jpg",
    blurb:
      "Hyper-real lifestyle portraits with locked model consistency and natural window light for a DTC loungewear launch.",
    tools: ["Flux", "Face-lock", "Lightroom"],
  },
  {
    id: "product-breakdown",
    title: "Product Breakdown Grid",
    category: "Product",
    image: "/images/outfit.jpg",
    blurb:
      "Two-panel catalogue breakdowns with detail insets — a seamless-background system built for fast SKU rollouts.",
    tools: ["Midjourney", "Figma", "Automation"],
  },
  {
    id: "studio-mannequin",
    title: "Studio Mannequin Line",
    category: "Fashion",
    image: "/images/mannequin.jpg",
    blurb:
      "Faceless mannequin studio renders with consistent lighting for a menswear knitwear collection.",
    tools: ["Flux", "ComfyUI"],
  },
  {
    id: "denim-editorial",
    title: "Denim Editorial Diptych",
    category: "Portrait",
    image: "/images/portrait-denim.jpg",
    blurb:
      "Full-body and crop diptychs on a marble podium — a fashion-week mood board turned into a shoppable campaign.",
    tools: ["Midjourney", "Runway"],
  },
  {
    id: "chinatown-street",
    title: "Chinatown Street Story",
    category: "Lifestyle",
    image: "/images/street.jpg",
    blurb:
      "Candid street narrative shot in Manila Chinatown — natural daylight and bokeh crowds for a lifestyle brand.",
    tools: ["Flux", "Photoshop"],
  },
];

export const projectCategories = [
  "All",
  "Fashion",
  "Portrait",
  "Product",
  "Lifestyle",
];

export type SortKey = "Newest" | "A–Z" | "Category";
export const sortKeys: SortKey[] = ["Newest", "A–Z", "Category"];

/* ---------------- SERVICES ---------------- */
export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  steps: string[];
};

export const services: Service[] = [
  {
    icon: Layers,
    title: "Brand Content Systems",
    desc: "Design a repeatable visual system so every post looks unmistakably yours.",
    steps: ["Moodboard", "Templates", "Rollout"],
  },
  {
    icon: Camera,
    title: "AI Photography & Lookbooks",
    desc: "Editorial outfits, product flatlays and lookbooks — no studio required.",
    steps: ["Concept", "Generate", "Retouch"],
  },
  {
    icon: Clapperboard,
    title: "Short-form Video",
    desc: "Turn stills into motion — walk cycles, b-roll and hooks that retain.",
    steps: ["Storyboard", "Animate", "Edit"],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Wire your tools together so content generates, captions and ships itself.",
    steps: ["Map", "Build", "Automate"],
  },
];

/* ---------------- CASE STUDIES (real client builds) ---------------- */
export type CaseStudy = {
  image: string;
  tag: string;
  title: string;
  sub: string;
};

export const caseStudies: CaseStudy[] = [
  {
    image: "/images/case-lipstick.jpg",
    tag: "Beauty",
    title: "PINKFLASH · lipstick campaign",
    sub: "Model + product shots across image & video nodes.",
  },
  {
    image: "/images/case-perfume.jpg",
    tag: "Fragrance",
    title: "Perfume bottle swap system",
    sub: "Locked templates for on-hand & tabletop renders.",
  },
  {
    image: "/images/case-skincare.jpg",
    tag: "Skincare",
    title: "Glad2Glow · UGC pipeline",
    sub: "Scene extractors feeding image + video output.",
  },
];

/* ---------------- ABOUT / capabilities ---------------- */
export type Capability = {
  no: string;
  title: string;
  desc: string;
  meta: string;
};

export const capabilities: Capability[] = [
  {
    no: "01",
    title: "Creative Direction",
    desc: "Turning a brand brief into a coherent, scroll-stopping visual identity.",
    meta: "40+ projects",
  },
  {
    no: "02",
    title: "AI Photography",
    desc: "Outfits, lookbooks and product flatlays that read as true editorial.",
    meta: "60+ shoots",
  },
  {
    no: "03",
    title: "Character Consistency",
    desc: "Locking a model across shots so every post is the same person.",
    meta: "Signature skill",
  },
  {
    no: "04",
    title: "Motion & Reels",
    desc: "Short-form video — walk cycles, b-roll and hooks built to retain.",
    meta: "300+ clips",
  },
  {
    no: "05",
    title: "Automation",
    desc: "n8n & Zapier pipelines that generate, caption and publish on autopilot.",
    meta: "12 systems",
  },
  {
    no: "06",
    title: "Studio Operations",
    desc: "Packaging, pricing and delivery as an AI-first creative studio.",
    meta: "End to end",
  },
];

/* ---------------- PACKAGES ---------------- */
export type Package = {
  name: string;
  price: string;
  cadence: string;
  popular?: boolean;
  accent?: "violet";
  features: string[];
  cta: string;
};

export const packages: Package[] = [
  {
    name: "Content Sprint",
    price: "$900",
    cadence: "One-time · single campaign",
    features: [
      "One styled campaign or lookbook",
      "Up to 20 finished assets",
      "2 revision rounds",
    ],
    cta: "Start a sprint",
  },
  {
    name: "Studio Retainer",
    price: "$2.4k",
    cadence: "Per month · ongoing",
    popular: true,
    features: [
      "Everything in Content Sprint",
      "Weekly content drops",
      "1 automation workflow built",
      "Priority turnaround",
    ],
    cta: "Book the studio",
  },
  {
    name: "Full Build",
    price: "Custom",
    cadence: "Project-based + 1:1 onboarding",
    accent: "violet",
    features: [
      "Everything in Studio Retainer",
      "Custom automation stack",
      "Team training & handover",
      "Ongoing support",
    ],
    cta: "Book a call",
  },
];

/* ---------------- TESTIMONIALS ---------------- */
export type Testimonial = {
  text: string;
  name: string;
  role: string;
  initials: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "Went from zero to a full AI lookbook in a weekend. The consistency work alone paid for itself.",
    name: "Jamie L.",
    role: "Fashion creator",
    initials: "JL",
    avatar: "#F2D14E",
  },
  {
    text: "The automations run my whole posting schedule now. I just approve and it ships.",
    name: "Marco R.",
    role: "Boutique owner",
    initials: "MR",
    avatar: "#C4B5FD",
  },
  {
    text: "Clear, no fluff, and the output actually works. Best money I've spent on AI content, hands down.",
    name: "Sana K.",
    role: "Content strategist",
    initials: "SK",
    avatar: "#8ED0C4",
  },
];
