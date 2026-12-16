// An illustrative interface composition: a product page, an ad and an email flow, linked.
// Drawn in code (no stock photos, no figures presented as client results).

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      {/* Product page */}
      <div className="rounded-[18px] border border-rule bg-white p-4 shadow-[0_20px_50px_rgb(11_37_69/0.12)]">
        <div className="flex items-center gap-1.5 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-paper" />
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-4">
          <div className="grid aspect-square place-items-center rounded-xl bg-sand">
            <svg viewBox="0 0 120 120" className="h-3/4 w-3/4">
              <rect x="34" y="18" width="52" height="16" rx="4" fill="#0b2545" />
              <rect x="28" y="32" width="64" height="72" rx="12" fill="#2a9d8f" />
              <rect x="40" y="52" width="40" height="26" rx="4" fill="#f7f5f0" />
              <rect x="46" y="60" width="28" height="4" rx="2" fill="#0b2545" />
              <rect x="50" y="68" width="20" height="3" rx="1.5" fill="#56606d" />
            </svg>
          </div>
          <div className="flex flex-col py-1">
            <span className="h-2.5 w-16 rounded bg-teal/30" />
            <span className="mt-3 h-4 w-full rounded bg-navy" />
            <span className="mt-2 h-4 w-3/4 rounded bg-navy" />
            <span className="mt-4 h-2.5 w-full rounded bg-rule" />
            <span className="mt-2 h-2.5 w-5/6 rounded bg-rule" />
            <span className="mt-2 h-2.5 w-2/3 rounded bg-rule" />
            <div className="mt-auto flex gap-1.5 pt-4">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`h-7 flex-1 rounded-md border ${i === 1 ? "border-navy" : "border-rule"}`} />
              ))}
            </div>
            <span className="mt-3 grid h-9 place-items-center rounded-full bg-orange text-[11px] font-bold text-navy">
              Add to basket
            </span>
          </div>
        </div>
      </div>

      {/* Ad card */}
      <div className="absolute -top-6 -left-4 w-44 rounded-xl border border-rule bg-white p-3 shadow-[0_14px_30px_rgb(11_37_69/0.14)] sm:-left-10">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">Ad</span>
          <span className="h-2 w-16 rounded bg-rule" />
        </div>
        <div className="mt-2.5 h-14 rounded-lg bg-teal/15" />
        <span className="mt-2 block h-2 w-full rounded bg-rule" />
        <span className="mt-1.5 block h-2 w-2/3 rounded bg-rule" />
      </div>

      {/* Email flow */}
      <div className="absolute -right-3 -bottom-10 w-52 rounded-xl border border-rule bg-white p-3.5 shadow-[0_14px_30px_rgb(11_37_69/0.14)] sm:-right-8">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-700">Email flow</p>
        <ol className="mt-2.5 space-y-2">
          {["Basket reminder", "Product follow-up", "Thank you"].map((s, i) => (
            <li key={s} className="flex items-center gap-2 text-[11px] font-medium text-navy">
              <span
                className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${
                  i === 0 ? "bg-orange text-navy" : "bg-paper text-slate"
                }`}
              >
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
