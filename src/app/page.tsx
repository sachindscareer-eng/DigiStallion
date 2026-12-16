import type { Metadata } from "next";
import Link from "next/link";
import { AuditPreview, CtaBand, ModelsGrid, TradeStallionBand } from "@/components/blocks";
import { Ecosystem } from "@/components/Ecosystem";
import { HeroMockup } from "@/components/HeroMockup";
import { Icon, type IconName } from "@/components/Icon";
import { Button, Container, Section, SectionHeading, TextLink } from "@/components/ui";
import { liveServices } from "@/content/services";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "DigiStallion | Your Ecommerce Growth Partner",
  description:
    "UK ecommerce growth and digital marketing agency for Shopify, WooCommerce and Amazon-led brands: performance marketing, websites, SEO, creative, retention and operations.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Problems />
      <Services />
      <EcosystemSection />
      <ModelsGrid />
      <WhyUs />
      <AuditPreview />
      <TradeStallionBand />
      <div className="pt-20 sm:pt-24">
        <CtaBand />
      </div>
    </>
  );
}

/* 1. Hero: who we are, who we help, what we achieve. */
function Hero() {
  return (
    <section className="grid-texture overflow-hidden border-b border-rule bg-paper">
      <Container className="grid grid-cols-1 items-center gap-16 pt-14 pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-24 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-teal-700">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            For Shopify, WooCommerce and Amazon-led brands
          </p>
          <h1 className="mt-6 text-[2.7rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
            Your Ecommerce <span className="text-teal-700">Growth</span> Partner
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate sm:text-xl">
            We help ambitious ecommerce brands build, manage and grow their online businesses through performance
            marketing, technology, creative services and specialist ecommerce support.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/book-a-consultation/">Book a free consultation</Button>
            <Button href="#services" variant="secondary">
              Explore our services
            </Button>
          </div>
          <p className="mt-6 text-sm text-slate">
            <Icon name="shield" className="mr-1.5 -mt-0.5 inline h-4 w-4 text-teal-700" />
            Prefer to start small? Ask for a{" "}
            <Link href="/free-audit/" className="font-semibold text-navy underline underline-offset-4">
              free ecommerce audit
            </Link>
            .
          </p>
        </div>
        <div className="px-4 py-8 sm:px-10">
          <HeroMockup />
        </div>
      </Container>
    </section>
  );
}

/* 2. Trust: genuine statements and the platforms we work with. No invented logos, ratings or figures. */
function Trust() {
  const points: { icon: IconName; title: string; text: string }[] = [
    { icon: "store", title: "Ecommerce only", text: "Stores, marketing and operations for online brands." },
    { icon: "pin", title: "UK-based", text: "Commercial support in your time zone, serving the UK and beyond." },
    { icon: "layers", title: "One partner", text: "Marketing, technical and ecommerce skills under one roof." },
    { icon: "chat", title: "Plain English", text: "Clear reporting on what we did and what changed." },
  ];
  const platforms = ["Shopify", "WooCommerce", "Google Ads", "Meta", "Amazon", "eBay"];
  return (
    <section aria-label="Why brands trust us" className="border-b border-rule bg-white">
      <Container className="py-12">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/12 text-teal-700">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-[family-name:var(--font-display)] font-bold text-navy">{p.title}</span>
                <span className="mt-0.5 block text-[0.95rem] text-slate">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-8 md:flex-row md:items-center">
          <p className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate">
            Platforms we work with
          </p>
          {/* Platform names as plain text: we do not show partner badges unless they are held and approved. */}
          <ul className="flex flex-wrap gap-x-8 gap-y-3 md:ml-8">
            {platforms.map((p) => (
              <li key={p} className="font-[family-name:var(--font-display)] text-lg font-bold text-navy/55">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* 3. Customer problems, each linked to the matching solution. */
function Problems() {
  const cards = solutions.map((s) => ({ text: s.problem, href: `/solutions/${s.slug}/`, label: s.title }));
  return (
    <Section labelledBy="problems-title">
      <SectionHeading
        id="problems-title"
        eyebrow="Sound familiar?"
        title="The problems we help ecommerce brands solve"
        intro="Rising acquisition costs, stores that don't convert and too few hands to do the work. Start from the problem, and we'll show you what fixes it."
      />
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.text}>
            <Link
              href={c.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-rule bg-white p-6 transition hover:-translate-y-0.5 hover:border-navy/40 hover:shadow-[0_12px_30px_rgb(11_37_69/0.08)]"
            >
              <p className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-navy">
                <span aria-hidden="true" className="text-orange">“</span>
                {c.text}
                <span aria-hidden="true" className="text-orange">”</span>
              </p>
              <span className="mt-6 flex items-center justify-between gap-3 border-t border-rule pt-4 text-sm font-semibold text-teal-700">
                {c.label}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 4. The six service verticals. */
function Services() {
  return (
    <Section tone="white" id="services" labelledBy="services-title" className="scroll-mt-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Everything your online store needs to grow"
          intro="Six specialist areas that can work on their own or together."
        />
        <TextLink href="/services/">All services</TextLink>
      </div>
      <ul className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
        {liveServices.map((s) => (
          <li key={s.slug} className="bg-white">
            <Link href={`/services/${s.slug}/`} className="group flex h-full flex-col p-7 transition-colors hover:bg-paper">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-white transition-colors group-hover:bg-teal">
                <Icon name={s.icon} />
              </span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-slate">{s.short}</p>
              <ul className="mt-5 space-y-1.5 text-sm text-ink/80">
                {s.includes.slice(0, 3).map((inc) => (
                  <li key={inc.title} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-orange" aria-hidden="true" />
                    {inc.title}
                  </li>
                ))}
              </ul>
              <span className="mt-auto flex items-center gap-1.5 pt-7 text-sm font-semibold text-navy">
                See the service
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 5. How the services join up across the customer journey. */
function EcosystemSection() {
  return (
    <Section labelledBy="eco-title">
      <SectionHeading
        id="eco-title"
        eyebrow="One joined-up system"
        title="Your ecommerce growth ecosystem"
        intro="Many brands buy these services from four or five suppliers who never speak to each other. We look after them together, so your store, ads, emails and operations work towards the same goals."
      />
      <div className="mt-12">
        <Ecosystem />
      </div>
    </Section>
  );
}

/* 7. Why DigiStallion. */
function WhyUs() {
  const reasons: { icon: IconName; title: string; text: string }[] = [
    { icon: "store", title: "Ecommerce-focused expertise", text: "Online stores are all we work on, so our processes and reporting are built around them." },
    { icon: "pin", title: "UK-based commercial support", text: "A UK point of contact who understands your market, your customers and your trading calendar." },
    { icon: "users", title: "Specialist delivery resources", text: "Access marketers, designers, developers and ecommerce assistants without hiring each one." },
    { icon: "cycle", title: "Flexible engagement", text: "Start with one project, move to monthly support, or add dedicated people as you grow." },
    { icon: "layers", title: "Marketing and ecommerce together", text: "Campaigns, store, content and operations planned as one, not in separate silos." },
    { icon: "boxes", title: "Marketplace expertise", text: "Amazon and eBay know-how through our sister company, TradeStallion." },
  ];
  return (
    <Section tone="navy" labelledBy="why-title">
      <SectionHeading
        id="why-title"
        light
        eyebrow="Why DigiStallion"
        title="A practical alternative to building a full in-house team"
        intro="Specialist skills when you need them, a partner who understands ecommerce, and one team accountable for the result."
      />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r) => (
          <li key={r.title} className="bg-navy p-7">
            <Icon name={r.icon} className="h-7 w-7 text-orange" />
            <h3 className="mt-5 text-lg font-bold !text-white">{r.title}</h3>
            <p className="mt-2 text-white/70">{r.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
