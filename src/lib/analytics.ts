/** Privacy-conscious event tracking helper for GA4 and Plausible. */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  if (navigator.doNotTrack === "1") return;

  const w = window as Window & {
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", name, params ?? {});
  }
  if (typeof w.plausible === "function") {
    w.plausible(name, { props: params });
  }
}
