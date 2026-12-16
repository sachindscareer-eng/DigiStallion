// The three ways of working from the brief (section 6). No pricing until approved.

import type { IconName } from "@/components/Icon";

export type EngagementModel = {
  slug: string;
  icon: IconName;
  title: string;
  summary: string;
  suits: string;
  description: string;
  examples: string[];
  steps: { title: string; text: string }[];
};

export const models: EngagementModel[] = [
  {
    slug: "projects",
    icon: "flag",
    title: "Projects",
    summary: "A defined piece of work with an agreed scope and timeline.",
    suits: "Businesses that need a specific task, fix, audit, set-up or improvement.",
    description:
      "Projects suit a clear need with a clear finish: a tracking set-up, a batch of product uploads or an audit. We agree the scope in writing before work starts, so you know exactly what will be delivered.",
    examples: [
      "Conversion tracking setup",
      "Merchant Center troubleshooting",
      "Product image editing",
      "Product uploads",
      "Website fixes",
      "SEO audits",
      "Landing page development",
    ],
    steps: [
      { title: "Brief", text: "You tell us what you need." },
      { title: "Scope", text: "We confirm the work, timeline and cost in writing." },
      { title: "Deliver", text: "We complete the work and keep you updated." },
      { title: "Hand over", text: "You receive the results and any notes or access." },
    ],
  },
  {
    slug: "managed-services",
    icon: "cycle",
    title: "Managed Services",
    summary: "Ongoing monthly support where we run a channel or function for you.",
    suits: "Businesses that need consistent marketing, technical or ecommerce management.",
    description:
      "With a managed service we take responsibility for an area of your business month after month. You get a named contact, a regular plan and a report on what was done and what changed.",
    examples: [
      "Google Ads management",
      "Ecommerce SEO",
      "Website management",
      "Creative support",
      "Email marketing",
      "Catalogue management",
    ],
    steps: [
      { title: "Onboard", text: "Access, review and a plan for the first three months." },
      { title: "Run", text: "We manage the work week to week." },
      { title: "Report", text: "A monthly report in plain English." },
      { title: "Review", text: "Regular calls to agree priorities for the next period." },
    ],
  },
  {
    slug: "dedicated-resources",
    icon: "users",
    title: "Dedicated Resources",
    summary: "Specialists who work as part of your team, directed day to day by you.",
    suits: "Businesses that need more internal capacity without hiring.",
    description:
      "Dedicated resources give you extra hands with ecommerce experience. They follow your priorities and use your tools, while we handle recruitment, training and cover.",
    examples: [
      "Ecommerce assistants",
      "Catalogue specialists",
      "Designers",
      "Digital marketing resources",
      "Technical support resources",
    ],
    steps: [
      { title: "Define", text: "Agree the role, skills and hours you need." },
      { title: "Match", text: "We assign a trained specialist." },
      { title: "Integrate", text: "They join your tools, channels and routines." },
      { title: "Support", text: "We stay involved for quality, training and cover." },
    ],
  },
];

export function getModel(slug: string) {
  return models.find((m) => m.slug === slug);
}
