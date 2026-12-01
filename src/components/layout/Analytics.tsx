import Script from "next/script";

/**
 * Privacy-conscious analytics.
 * Supports:
 * - Google Analytics 4 when NEXT_PUBLIC_GA_MEASUREMENT_ID is set (with anonymize_ip).
 * - Plausible (cookieless) when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set.
 * Neither loads unless configured via environment variables.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              if (navigator.doNotTrack !== "1") {
                gtag('js', new Date());
                gtag('config', '${gaId}', { anonymize_ip: true });
              }
            `}
          </Script>
        </>
      )}
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          data-respect-dnt="true"
          src={plausibleSrc}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
