import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  tone = "paper",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "white" | "sand" | "navy";
  labelledBy?: string;
}) {
  const tones = {
    paper: "bg-paper",
    white: "bg-white",
    sand: "bg-sand",
    navy: "bg-navy text-white",
  };
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-20 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "light" }) {
  return (
    <p
      className={`font-mono text-xs font-medium uppercase tracking-[0.14em] ${
        tone === "light" ? "text-orange" : "text-teal-700"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow tone={light ? "light" : "teal"}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-slate"}`}>{intro}</p>}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-light";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition-colors duration-150 min-h-12";
  const variants = {
    primary: "bg-orange text-navy hover:bg-orange-600",
    secondary: "border border-navy/20 bg-white text-navy hover:border-navy/50",
    "ghost-light": "border border-white/30 text-white hover:border-white hover:bg-white/5",
  };
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener">
        {children}
        <Icon name="external" className="h-4 w-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold ${
        light ? "text-white" : "text-navy"
      } underline-offset-4 hover:underline`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              light ? "bg-teal text-white" : "bg-teal/15 text-teal-700"
            }`}
          >
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <span className={light ? "text-white/85" : "text-ink"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-navy hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
