// The six service verticals from the brief (section 5).
// `ready: false` hides a vertical from menus, the sitemap and the build
// until the team confirms it is ready for commercial delivery.

import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  ready: boolean;
  icon: IconName;
  title: string;
  short: string;
  metaDescription: string;
  headline: string;
  intro: string;
  problems: string[];
  includes: { title: string; text: string }[];
  outcomes: string[];
  models: { projects: string[]; managed: string[] };
  faqs: { q: string; a: string }[];
  relatedSolutions: string[];
};

export const services: Service[] = [
  {
    slug: "performance-marketing",
    ready: true,
    icon: "target",
    title: "Performance Marketing",
    short: "Google and Meta campaigns run for profitable sales, not just clicks.",
    metaDescription:
      "Google Ads, Google Shopping and Meta Ads management for ecommerce brands, with conversion tracking you can trust and reporting in plain English.",
    headline: "Paid advertising that pays its way",
    intro:
      "We plan, run and improve Google and Meta campaigns for online stores. Every decision is tied to orders and margin, and you see what we changed and why.",
    problems: [
      "Ad costs keep rising while sales stay flat.",
      "You are not sure the conversion figures in your ad accounts are right.",
      "Shopping campaigns spend on products that rarely sell.",
      "Nobody has time to test new audiences and creatives properly.",
    ],
    includes: [
      { title: "Google Ads", text: "Search and Performance Max campaigns structured around your best-selling categories." },
      { title: "Google Shopping", text: "Product-level bidding and feed improvements so spend follows the products that sell." },
      { title: "Meta Ads", text: "Prospecting and retargeting on Facebook and Instagram, with fresh creative tested regularly." },
      { title: "Remarketing", text: "Bring back visitors and past customers with relevant products and offers." },
      { title: "Paid advertising audits", text: "A written review of your accounts: wasted spend, missed opportunities and quick fixes." },
      { title: "Conversion tracking", text: "GA4, Google Ads and Meta tracking set up and checked, so the numbers can be trusted." },
      { title: "Campaign optimisation", text: "Weekly changes to bids, budgets, audiences and ads, recorded in a change log you can read." },
    ],
    outcomes: [
      "Spend directed at the products and audiences that make money",
      "Tracking you can rely on before any budget decision",
      "A monthly report that explains results in plain English",
    ],
    models: {
      projects: ["Paid advertising audit", "Conversion tracking setup", "Account restructure"],
      managed: ["Google Ads management", "Meta Ads management", "Shopping and feed management"],
    },
    faqs: [
      {
        q: "Do you need access to our ad accounts?",
        a: "Yes. We work inside your own Google Ads, Meta and Analytics accounts, so you keep ownership of every account, campaign and piece of data.",
      },
      {
        q: "How long before we see results?",
        a: "Tracking fixes and wasted-spend cuts often show within the first few weeks. New campaigns usually need one to three months of data before results settle.",
      },
      {
        q: "Is there a minimum ad budget?",
        a: "We will discuss this on a consultation call, as it depends on your products, margins and goals.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "improve-website-conversions"],
  },
  {
    slug: "ecommerce-websites",
    ready: true,
    icon: "store",
    title: "Ecommerce Websites",
    short: "Shopify and WooCommerce stores designed, built and looked after.",
    metaDescription:
      "Shopify and WooCommerce design, development and support for ecommerce brands, including landing pages, speed improvements and conversion rate optimisation.",
    headline: "An online store that is quick, clear and easy to buy from",
    intro:
      "We design, build and maintain Shopify and WooCommerce stores, and improve the ones you already have. The aim is simple: fewer obstacles between a visitor and an order.",
    problems: [
      "The store is slow, especially on mobile.",
      "Visitors browse but do not reach the checkout.",
      "Small fixes wait weeks because there is no developer to hand.",
      "Campaigns need landing pages the current theme cannot produce.",
    ],
    includes: [
      { title: "Shopify development and support", text: "Theme builds, app set-up and changes to your existing Shopify store." },
      { title: "WooCommerce development and support", text: "Builds, plugin set-up and ongoing fixes for WordPress stores." },
      { title: "Ecommerce website design", text: "Product, category and checkout pages designed around how people shop." },
      { title: "Landing page development", text: "Fast pages for campaigns, launches and seasonal offers." },
      { title: "Website maintenance", text: "Updates, backups, monitoring and a named person to send fixes to." },
      { title: "Website performance optimisation", text: "Faster pages through image, script and app clean-up." },
      { title: "Conversion rate optimisation", text: "Find where visitors drop off, then test changes that remove the friction." },
    ],
    outcomes: [
      "A store that loads quickly on mobile",
      "Clear product pages and a simpler path to checkout",
      "Fixes handled without waiting for a free developer",
    ],
    models: {
      projects: ["New store build", "Landing page development", "Website fixes", "Speed improvements"],
      managed: ["Website management", "Ongoing conversion rate optimisation"],
    },
    faqs: [
      {
        q: "Do you work on stores you did not build?",
        a: "Yes. Most of our website work starts with an existing Shopify or WooCommerce store. We review it first so you know what we will change and why.",
      },
      {
        q: "Shopify or WooCommerce: which should we choose?",
        a: "It depends on your catalogue, integrations and team. We will give you a straight recommendation after a short consultation.",
      },
    ],
    relatedSolutions: ["launch-your-online-store", "improve-website-conversions"],
  },
  {
    slug: "organic-growth-seo",
    ready: true,
    icon: "search",
    title: "Organic Growth & SEO",
    short: "Be found on Google for the products and categories you sell.",
    metaDescription:
      "Ecommerce SEO, technical SEO, product and category page optimisation, keyword research and content strategy for online stores.",
    headline: "More of the right shoppers from search",
    intro:
      "We help online stores rank for the searches that lead to sales. That means a healthy technical base, product and category pages written for buyers, and content that answers real questions.",
    problems: [
      "Category and product pages do not rank for the terms people actually search.",
      "Technical issues stop pages being crawled or indexed.",
      "Content is written without a keyword plan.",
      "Nobody is watching search performance month to month.",
    ],
    includes: [
      { title: "Ecommerce SEO", text: "A search plan built around your categories, products and margins." },
      { title: "Technical SEO", text: "Crawling, indexing, site structure, speed and structured data checked and fixed." },
      { title: "Product and category page optimisation", text: "Titles, descriptions and on-page copy written for shoppers and search engines." },
      { title: "Keyword research", text: "The searches your customers use, grouped by intent and value." },
      { title: "Content strategy", text: "Buying guides and articles that support your key category pages." },
      { title: "Search performance monitoring", text: "Monthly tracking of rankings, clicks and organic revenue." },
    ],
    outcomes: [
      "A store search engines can crawl and understand",
      "Category pages aimed at searches with buying intent",
      "A clear monthly view of organic traffic and sales",
    ],
    models: {
      projects: ["SEO audit", "Keyword research", "Technical fixes"],
      managed: ["Ecommerce SEO", "Content production", "Search performance monitoring"],
    },
    faqs: [
      {
        q: "How long does SEO take?",
        a: "Technical fixes can help within weeks. Ranking for competitive category terms usually takes several months of steady work.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "expand-beyond-amazon"],
  },
  {
    slug: "creative-content",
    ready: true,
    icon: "image",
    title: "Creative & Content",
    short: "Product images, ad creatives and copy that help people choose.",
    metaDescription:
      "Product image editing, ecommerce graphics, advertising creatives, website banners, product descriptions and social media creatives for online brands.",
    headline: "Creative that sells the product",
    intro:
      "Clear product images, consistent graphics and well-written descriptions make buying decisions easier. We produce them at the pace your store and campaigns need.",
    problems: [
      "Product images are inconsistent across the catalogue.",
      "Ads run with the same creative for months.",
      "Product descriptions are copied from suppliers.",
      "Banners and social posts are made in a rush before every promotion.",
    ],
    includes: [
      { title: "Product image editing", text: "Background removal, retouching, resizing and consistent framing." },
      { title: "Ecommerce graphics", text: "Infographics, size guides and feature callouts for product pages." },
      { title: "Advertising creatives", text: "Static and simple motion ads sized for Google and Meta placements." },
      { title: "Website banners", text: "Homepage, category and promotional banners in your brand style." },
      { title: "Product descriptions", text: "Original copy that answers buyer questions and supports SEO." },
      { title: "Social media creatives", text: "Posts and stories that match your campaigns." },
      { title: "Marketing content", text: "Emails, guides and landing page copy written in your brand voice." },
    ],
    outcomes: [
      "A consistent, professional catalogue",
      "Fresh creative ready for every campaign",
      "Original product copy written for your customers",
    ],
    models: {
      projects: ["Product image editing", "Catalogue copywriting", "Campaign creative packs"],
      managed: ["Monthly creative support", "Ongoing content production"],
    },
    faqs: [
      {
        q: "Do you photograph products?",
        a: "Our creative service starts from the images you have. Tell us what you need and we will confirm what we can provide.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "build-your-ecommerce-marketing-team"],
  },
  {
    slug: "retention-automation",
    ready: true,
    icon: "repeat",
    title: "Customer Retention & Automation",
    short: "Email, CRM and automated journeys that bring customers back.",
    metaDescription:
      "Ecommerce email marketing, abandoned basket recovery, customer retention campaigns, CRM integration and marketing automation for online stores.",
    headline: "Turn first orders into repeat customers",
    intro:
      "Winning a new customer costs more than keeping one. We set up the emails, automations and CRM connections that keep customers buying, without adding work for your team.",
    problems: [
      "Abandoned baskets are not followed up.",
      "Customers buy once and are never contacted again.",
      "Customer data sits in separate systems that do not talk to each other.",
      "Email campaigns go out irregularly, when someone has time.",
    ],
    includes: [
      { title: "Ecommerce email marketing", text: "Planned campaigns for launches, promotions and seasonal moments." },
      { title: "Abandoned basket recovery", text: "Timed reminders that bring shoppers back to complete their order." },
      { title: "Customer retention campaigns", text: "Post-purchase, replenishment and win-back sequences." },
      { title: "CRM integration", text: "Connect your store, forms and CRM so customer data stays in one place." },
      { title: "Marketing automation", text: "Welcome, browse and post-purchase flows that run in the background." },
      { title: "AI-powered workflows", text: "Practical AI steps, such as tagging enquiries or drafting replies, checked by a person." },
      { title: "Customer journey automation", text: "Map the journey from first visit to repeat order, then automate the key steps." },
    ],
    outcomes: [
      "Revenue from baskets that would otherwise be lost",
      "Regular contact with existing customers",
      "Customer data connected across your tools",
    ],
    models: {
      projects: ["Email flow set-up", "CRM integration", "Abandoned basket recovery set-up"],
      managed: ["Email marketing", "Automation management"],
    },
    faqs: [
      {
        q: "Which email and CRM platforms do you work with?",
        a: "Tell us what you use today. We will confirm on a call whether we can work with it or recommend a better fit.",
      },
    ],
    relatedSolutions: ["grow-ecommerce-sales", "outsource-your-ecommerce-operations"],
  },
  {
    slug: "ecommerce-operations",
    ready: true,
    icon: "boxes",
    title: "Ecommerce Operations & Support",
    short: "Product uploads, catalogues, feeds and reporting handled for you.",
    metaDescription:
      "Product uploads, catalogue management, product feed management, Google Merchant Center support, ecommerce reporting and dedicated ecommerce resources.",
    headline: "The day-to-day work of running a store, handled",
    intro:
      "Product listings, feeds and reports take hours every week. We take on that work so your team can focus on products, suppliers and customers.",
    problems: [
      "New products wait days or weeks to go live.",
      "Merchant Center errors keep products out of Shopping ads.",
      "Catalogue data is inconsistent between your store and your feeds.",
      "Nobody has a clear weekly view of sales and stock.",
    ],
    includes: [
      { title: "Product uploads", text: "New products added with complete titles, attributes, images and variants." },
      { title: "Catalogue management", text: "Prices, stock, collections and product data kept accurate." },
      { title: "Product feed management", text: "Clean, complete feeds for Google and other channels." },
      { title: "Google Merchant Center", text: "Account set-up, disapproval fixes and policy issues resolved." },
      { title: "Ecommerce reporting", text: "Regular reports on sales, products and channels." },
      { title: "Analytics and dashboards", text: "Dashboards that show the figures your team checks every week." },
      { title: "Dedicated ecommerce resources", text: "Trained assistants and specialists who work as part of your team." },
    ],
    outcomes: [
      "Products live faster and listed correctly",
      "Feeds and Merchant Center without errors",
      "A clear weekly view of how the store is doing",
    ],
    models: {
      projects: ["Product uploads", "Merchant Center troubleshooting", "Dashboard set-up"],
      managed: ["Catalogue management", "Feed management", "Ecommerce reporting"],
    },
    faqs: [
      {
        q: "Can you work inside our existing systems?",
        a: "Yes. We work in your store admin, Merchant Center and reporting tools with the access you give us.",
      },
    ],
    relatedSolutions: ["outsource-your-ecommerce-operations", "build-your-ecommerce-marketing-team"],
  },
];

export const liveServices = services.filter((s) => s.ready);

export function getService(slug: string) {
  return liveServices.find((s) => s.slug === slug);
}
