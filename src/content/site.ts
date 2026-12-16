// One place for site-wide settings. Fill the TODO values once the team confirms them.

export const site = {
  name: "DigiStallion",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://digistallion.uk",
  env: process.env.NEXT_PUBLIC_SITE_ENV ?? "staging",
  tagline: "Your Ecommerce Growth Partner",
  description:
    "DigiStallion is a UK-based ecommerce growth and digital marketing agency helping brands build, manage and grow their online businesses.",
  locale: "en_GB",
  tradeStallionUrl: "https://tradestallion.com",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  bookingUrl: process.env.NEXT_PUBLIC_GHL_BOOKING_URL ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",

  // TODO: company details for the footer and legal pages (brief, section 7 of the assignment).
  // Leave empty until confirmed: empty values are simply not shown.
  company: {
    legalName: "",
    companyNumber: "",
    vatNumber: "",
    address: "",
    email: "",
    phone: "",
  },

  // TODO: add real profile URLs. Empty entries are hidden.
  social: {
    linkedin: "",
  },
} as const;

export const isStaging = site.env !== "production";

export type NavItem = { label: string; href: string; children?: NavItem[] };

// Main menu, in the order from the brief (section 7).
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "How We Work", href: "/how-we-work/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Resources", href: "/resources/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Terms and Conditions", href: "/terms/" },
];
