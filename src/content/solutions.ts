// Customer-focused solution pages from the brief (section 7).

export type Solution = {
  slug: string;
  title: string;
  problem: string; // the problem in the customer's words, used on the homepage cards
  metaDescription: string;
  intro: string;
  signs: string[];
  approach: { title: string; text: string }[];
  services: string[]; // service slugs
  tradeStallion?: boolean;
};

export const solutions: Solution[] = [
  {
    slug: "grow-ecommerce-sales",
    title: "Grow Your Ecommerce Sales",
    problem: "Our ad spend keeps rising and the returns don't.",
    metaDescription:
      "Grow online sales profitably with joined-up paid advertising, SEO, creative and retention, managed by an ecommerce specialist team.",
    intro:
      "When customer acquisition costs rise, more budget is rarely the answer. We look at where sales come from, cut what is not working and build on what is.",
    signs: [
      "Revenue is flat even though ad spend has gone up",
      "You rely on one channel for most of your sales",
      "Past customers rarely buy again",
    ],
    approach: [
      { title: "Check the numbers", text: "Confirm tracking is accurate so decisions rest on real figures." },
      { title: "Fix the leaks", text: "Cut wasted ad spend and remove friction on product and checkout pages." },
      { title: "Grow what works", text: "Scale the campaigns, products and channels that make a profit." },
      { title: "Keep customers", text: "Add email and retention flows so new customers buy again." },
    ],
    services: ["performance-marketing", "organic-growth-seo", "retention-automation"],
  },
  {
    slug: "launch-your-online-store",
    title: "Launch Your Online Store",
    problem: "We need a proper online store, and quickly.",
    metaDescription:
      "Launch a Shopify or WooCommerce store with products, tracking, payments and marketing ready from day one.",
    intro:
      "A launch is more than a theme. We set up the store, load the products, connect tracking and payments, and prepare the marketing so the first orders can arrive.",
    signs: [
      "You sell through marketplaces or wholesale and want your own store",
      "Your current site cannot take orders properly",
      "You have a launch date and no in-house developer",
    ],
    approach: [
      { title: "Plan", text: "Agree the platform, pages, catalogue structure and launch date." },
      { title: "Build", text: "Design and build the store, then load and check products." },
      { title: "Connect", text: "Set up payments, shipping, analytics, conversion tracking and email capture." },
      { title: "Launch", text: "Test everything, go live and support the first campaigns." },
    ],
    services: ["ecommerce-websites", "ecommerce-operations", "performance-marketing"],
  },
  {
    slug: "improve-website-conversions",
    title: "Improve Website Conversions",
    problem: "Traffic is coming in, but sales aren't.",
    metaDescription:
      "Find out why visitors leave without buying and fix it, with conversion rate optimisation for Shopify and WooCommerce stores.",
    intro:
      "If visitors arrive but do not buy, something on the site is in the way. We find out what it is with data and user behaviour, then fix it.",
    signs: [
      "Plenty of sessions but a low conversion rate",
      "High basket abandonment",
      "Slow pages on mobile",
    ],
    approach: [
      { title: "Measure", text: "Check analytics and tracking, then map where visitors drop off." },
      { title: "Diagnose", text: "Review speed, product pages, navigation and checkout." },
      { title: "Improve", text: "Make the highest-impact changes first, and test where possible." },
      { title: "Recover", text: "Add abandoned basket emails for shoppers who still leave." },
    ],
    services: ["ecommerce-websites", "retention-automation", "creative-content"],
  },
  {
    slug: "expand-beyond-amazon",
    title: "Expand Beyond Amazon",
    problem: "We rely on Amazon and want our own customers.",
    metaDescription:
      "Build a direct-to-consumer channel alongside Amazon, with your own store, customer list and marketing, plus marketplace support from TradeStallion.",
    intro:
      "Amazon brings volume but you do not own the customer. We help Amazon brands build their own store and customer base, while our sister company TradeStallion looks after the marketplaces.",
    signs: [
      "Most of your revenue comes from one marketplace",
      "You have no customer email list of your own",
      "Fee and policy changes hit your margins",
    ],
    approach: [
      { title: "Build your own store", text: "A Shopify or WooCommerce store using your existing product content." },
      { title: "Drive direct traffic", text: "Google, Meta and SEO aimed at your brand and best sellers." },
      { title: "Own the relationship", text: "Email capture and retention flows that build a customer list." },
      { title: "Keep marketplaces strong", text: "TradeStallion manages Amazon, eBay and other marketplaces alongside." },
    ],
    services: ["ecommerce-websites", "performance-marketing", "retention-automation"],
    tradeStallion: true,
  },
  {
    slug: "outsource-your-ecommerce-operations",
    title: "Outsource Your Ecommerce Operations",
    problem: "Product uploads, feeds and admin take all our time.",
    metaDescription:
      "Hand over product uploads, catalogue management, feeds, Merchant Center and reporting to an ecommerce operations team.",
    intro:
      "Your team should spend its time on products and customers, not spreadsheets. We take on the routine work that keeps a store running.",
    signs: [
      "New products take too long to go live",
      "Feeds and Merchant Center keep showing errors",
      "Reports are put together by hand every week",
    ],
    approach: [
      { title: "Review", text: "List the recurring tasks and agree what we take on." },
      { title: "Document", text: "Write simple processes so the work is consistent." },
      { title: "Run", text: "Handle the tasks on an agreed schedule." },
      { title: "Report", text: "Show what was done and flag issues early." },
    ],
    services: ["ecommerce-operations", "creative-content"],
  },
  {
    slug: "build-your-ecommerce-marketing-team",
    title: "Build Your Ecommerce Marketing Team",
    problem: "We need marketing people but can't hire a full team.",
    metaDescription:
      "Access specialist ecommerce marketers, designers and technical support without the cost of building a full in-house team.",
    intro:
      "Hiring a full marketing team is slow and expensive. We give you access to the specialists you need, for as much time as you need them.",
    signs: [
      "One person is covering marketing, the website and operations",
      "You need specialist skills only part of the time",
      "Recruitment is taking too long",
    ],
    approach: [
      { title: "Identify the gaps", text: "Agree which skills and how many hours you need." },
      { title: "Match the people", text: "Assign specialists from our team to your work." },
      { title: "Work as one team", text: "Shared channels, regular check-ins and clear priorities." },
      { title: "Adjust as you grow", text: "Add or change specialists as your needs change." },
    ],
    services: ["performance-marketing", "creative-content", "ecommerce-operations"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
