import Link from "next/link";
import { site } from "@/content/site";
import { Icon, type IconName } from "./Icon";

// The ecommerce customer journey (brief, homepage section 5): how the verticals connect.
const steps: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "store", title: "Build the store", text: "A fast, clear Shopify or WooCommerce store.", href: "/services/ecommerce-websites/" },
  { icon: "boxes", title: "Manage products", text: "Accurate catalogue, feeds and Merchant Center.", href: "/services/ecommerce-operations/" },
  { icon: "target", title: "Acquire customers", text: "Google, Meta and search bringing the right visitors.", href: "/services/performance-marketing/" },
  { icon: "bolt", title: "Improve conversions", text: "Better pages, creative and a simpler checkout.", href: "/services/creative-content/" },
  { icon: "repeat", title: "Retain customers", text: "Email and automation that earn repeat orders.", href: "/services/retention-automation/" },
  { icon: "chart", title: "Scale operations", text: "Reporting and dedicated support as you grow.", href: "/how-we-work/dedicated-resources/" },
];

export function Ecosystem() {
  return (
    <div className="grid-texture rounded-[22px] border border-rule bg-white/70 p-5 sm:p-8">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.title} className="relative lg:px-2">
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-9 right-0 left-[calc(50%+28px)] hidden h-px bg-navy/25 lg:block"
              />
            )}
            <Link
              href={s.href}
              className="group flex h-full gap-4 rounded-xl bg-white p-4 ring-1 ring-rule transition hover:ring-navy/40 lg:flex-col lg:items-center lg:bg-transparent lg:p-2 lg:text-center lg:ring-0"
            >
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-white transition group-hover:bg-teal">
                <Icon name={s.icon} />
                <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-orange font-mono text-[11px] font-medium text-navy">
                  {i + 1}
                </span>
              </span>
              <span>
                <span className="block font-[family-name:var(--font-display)] font-bold text-navy">{s.title}</span>
                <span className="mt-1 block text-sm text-slate">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-dashed border-ts-navy/40 bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.95rem] text-ink">
          <span className="font-semibold text-navy">Plus marketplaces:</span> Amazon, eBay and other marketplaces are
          managed by our sister company, TradeStallion.
        </p>
        <a
          href={site.tradeStallionUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ts-navy underline underline-offset-4"
        >
          TradeStallion <Icon name="external" className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
