import Script from "next/script";

/**
 * Privacy-conscious analytics.
 * Loads Plausible (cookieless, no personal data) ONLY when
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. Nothing is loaded otherwise.
 * Visitors with Do-Not-Track enabled are skipped via data-respect-dnt.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  const src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";
  return <Script defer data-domain={domain} data-respect-dnt="true" src={src} strategy="afterInteractive" />;
}
