import Link from "next/link";
import { models } from "@/content/models";
import { site } from "@/content/site";
import { Icon } from "./Icon";
import { Button, CheckList, Container, Eyebrow, Section, SectionHeading, TextLink } from "./ui";

/** Final call to action band, used at the bottom of most pages. */
export function CtaBand({
  title = "Let's find what's holding your sales back",
  text = "Tell us about your store and we'll send a clear, practical review of where the quickest gains are.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-paper pb-20 sm:pb-24">
      <Container>
        <div className="rounded-[26px] bg-navy px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-bold !text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/free-audit/">Request a free audit</Button>
            <Button href="/book-a-consultation/" variant="ghost-light">
              Book a consultation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Sister-company band (brief, homepage section 9). */
export function TradeStallionBand() {
  return (
    <section aria-labelledby="ts-title" className="bg-ts-navy py-16 text-white sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Eyebrow tone="light">Our sister company</Eyebrow>
          <h2 id="ts-title" className="mt-3 text-3xl font-bold !text-white sm:text-4xl">
            Selling on Amazon or eBay too?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            TradeStallion manages marketplace accounts: listings, advertising, stock and account health. Together we
            cover your own store and the marketplaces, so your brand grows in both places without the two clashing.
          </p>
          <div className="mt-8">
            <Button href={site.tradeStallionUrl} external>
              Visit TradeStallion
            </Button>
          </div>
        </div>
        <ul className="grid gap-3 text-[0.95rem]">
          {[
            ["DigiStallion", "Your own store, ads, SEO, email and operations"],
            ["TradeStallion", "Amazon, eBay and marketplace management"],
          ].map(([name, text]) => (
            <li key={name} className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="font-[family-name:var(--font-display)] text-lg font-bold">{name}</p>
              <p className="mt-1 text-white/75">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** The three engagement models (brief, homepage section 6). */
export function ModelsGrid({ headingId = "models-title" }: { headingId?: string }) {
  return (
    <Section tone="white" labelledBy={headingId}>
      <SectionHeading
        id={headingId}
        eyebrow="How we work"
        title="Work with us the way that suits you"
        intro="Start with a single project, hand over a channel, or add specialists to your team. You can change the mix as your business grows."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {models.map((m, i) => (
          <article key={m.slug} className="flex flex-col rounded-[var(--radius-card,14px)] border border-rule bg-paper p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white">
                <Icon name={m.icon} />
              </span>
              <span className="font-mono text-xs text-slate">0{i + 1}</span>
            </div>
            <h3 className="mt-6 text-2xl font-bold">{m.title}</h3>
            <p className="mt-2 text-ink">{m.summary}</p>
            <p className="mt-4 text-sm text-slate">
              <span className="font-semibold text-navy">Suits: </span>
              {m.suits}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {m.examples.slice(0, 4).map((e) => (
                <li key={e} className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-navy">
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <TextLink href={`/how-we-work/${m.slug}/`}>More about {m.title.toLowerCase()}</TextLink>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-slate">
        Pricing depends on scope. <Link href="/contact/" className="font-semibold text-navy underline underline-offset-4">Ask us about pricing</Link>.
      </p>
    </Section>
  );
}

/** Shown in place of case studies until genuine, client-approved ones exist (assignment doc, section 8). */
export function AuditPreview() {
  const items = [
    ["Tracking", "Are GA4, Google Ads and Meta recording sales correctly?"],
    ["Site speed", "How quickly do key pages load on mobile?"],
    ["Product pages", "Do images, copy and reviews answer buyer questions?"],
    ["Checkout", "Where do shoppers drop out before paying?"],
    ["Paid media", "Where is ad spend going, and what is it returning?"],
    ["Email flows", "Are basket, welcome and post-purchase emails in place?"],
  ];
  return (
    <Section tone="sand" labelledBy="audit-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div>
          <SectionHeading
            id="audit-title"
            eyebrow="Free ecommerce audit"
            title="What a free audit covers"
            intro="A written review of your store and marketing from an ecommerce specialist, with the changes we would make first. No obligation."
          />
          <div className="mt-8">
            <Button href="/free-audit/">Request a free audit</Button>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {items.map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-rule bg-white p-5">
              <p className="font-mono text-xs text-teal-700">0{i + 1}</p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-navy">{t}</p>
              <p className="mt-1 text-[0.95rem] text-slate">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Faqs({ faqs, title = "Common questions" }: { faqs: { q: string; a: string }[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <Section tone="paper" labelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading id="faq-title" eyebrow="FAQs" title={title} />
        <div className="divide-y divide-rule border-y border-rule">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-[family-name:var(--font-display)] text-lg font-bold text-navy">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rule text-xl leading-none transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Page header used on inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
}) {
  return (
    <section className="grid-texture border-b border-rule bg-paper pt-10 pb-16 sm:pt-14 sm:pb-20">
      <Container>
        {breadcrumbs}
        <div className={`max-w-3xl ${breadcrumbs ? "mt-8" : ""}`}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg text-slate sm:text-xl">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export { CheckList };
