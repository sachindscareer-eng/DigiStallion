"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";

// Cookie consent for UK GDPR / PECR.
// Google Tag Manager is NOT loaded until the visitor accepts analytics or marketing cookies,
// and Google Consent Mode v2 signals are sent so GA4 and ad tags respect the choice.

type Consent = { analytics: boolean; marketing: boolean; ts: number };
const KEY = "ds_consent_v1";
const OPEN_EVENT = "ds:open-cookie-settings";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

// gtag() must push the `arguments` object, not an array, or Google's tags ignore it.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

function applyConsent(c: Consent) {
  gtag("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  if ((c.analytics || c.marketing) && site.gtmId) loadGtm(site.gtmId);
}

let gtmLoaded = false;
function loadGtm(id: string) {
  if (gtmLoaded) return;
  gtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
    // localStorage only exists in the browser, so the saved choice is read after hydration.
    const saved = readConsent();
    /* eslint-disable react-hooks/set-state-in-effect */
    if (saved) {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
      applyConsent(saved);
    } else {
      setVisible(true);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    const open = () => {
      setCustom(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const save = useCallback((c: Omit<Consent, "ts">) => {
    const full = { ...c, ts: Date.now() };
    try {
      localStorage.setItem(KEY, JSON.stringify(full));
    } catch {
      /* storage blocked: choice applies to this page view only */
    }
    applyConsent(full);
    setVisible(false);
    setCustom(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-rule bg-white p-5 shadow-[0_12px_40px_rgb(11_37_69/0.18)] sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <h2 id="cookie-title" className="text-lg font-bold">
        Cookies on this site
      </h2>
      <p className="mt-2 text-[0.95rem] text-slate">
        We use essential cookies to make the site work. With your permission we would also like to use analytics
        cookies to understand how the site is used, and marketing cookies to measure our advertising.{" "}
        <Link href="/cookie-policy/" className="text-teal-700 underline underline-offset-2">
          Cookie Policy
        </Link>
      </p>

      {custom && (
        <fieldset className="mt-4 space-y-3 border-t border-rule pt-4">
          <legend className="sr-only">Cookie preferences</legend>
          <Toggle label="Essential" note="Always on" checked disabled />
          <Toggle label="Analytics" note="Google Analytics" checked={analytics} onChange={setAnalytics} />
          <Toggle label="Marketing" note="Advertising measurement" checked={marketing} onChange={setMarketing} />
        </fieldset>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => save({ analytics: true, marketing: true })}
          className="min-h-11 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => save({ analytics: false, marketing: false })}
          className="min-h-11 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Reject non-essential
        </button>
        {custom ? (
          <button
            type="button"
            onClick={() => save({ analytics, marketing })}
            className="min-h-11 rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy hover:border-navy"
          >
            Save choices
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCustom(true)}
            className="min-h-11 rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy hover:border-navy"
          >
            Manage settings
          </button>
        )}
      </div>
    </div>
  );
}

function Toggle({
  label,
  note,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  note: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 text-sm">
      <span>
        <span className="font-semibold text-navy">{label}</span>
        <span className="ml-2 text-slate">{note}</span>
      </span>
      <input
        type="checkbox"
        className="h-5 w-5 accent-teal"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </label>
  );
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="hover:text-white hover:underline"
    >
      Cookie settings
    </button>
  );
}

/** Push a conversion event for GTM (e.g. generate_lead). Safe to call before GTM loads. */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
