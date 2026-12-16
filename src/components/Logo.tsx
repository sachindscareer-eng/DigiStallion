import Link from "next/link";

// TODO: replace with the official DigiStallion logo (SVG) once the team shares it.
// Until then a plain wordmark is used so no brand mark is invented.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-baseline font-[family-name:var(--font-display)] text-[1.35rem] font-extrabold tracking-tight ${
        light ? "text-white" : "text-navy"
      }`}
      aria-label="DigiStallion home"
    >
      Digi<span className={light ? "text-white" : "text-navy"}>Stallion</span>
      <span className="ml-0.5 text-orange" aria-hidden="true">
        .
      </span>
    </Link>
  );
}
