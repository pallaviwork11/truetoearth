/**
 * Google Analytics 4 (gtag.js) helpers.
 *
 * The Measurement ID is read from the VITE_GA_TRACKING_ID environment
 * variable (format: G-XXXXXXXXXX). If it is not set, every function here
 * silently does nothing.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_TRACKING_ID: string | undefined =
  (import.meta.env.VITE_GA_TRACKING_ID as string | undefined) || undefined;

const isBrowser = () => typeof window !== "undefined";

/** True when we have an ID and gtag.js has finished loading. */
export function isAnalyticsReady(): boolean {
  return Boolean(GA_TRACKING_ID && isBrowser() && typeof window.gtag === "function");
}

let initialised = false;

/** Injects gtag.js once, with the SPA-safe config (no automatic page_view). */
export function initAnalytics(): void {
  if (initialised || !GA_TRACKING_ID || !isBrowser()) return;
  initialised = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_TRACKING_ID, {
    // SPA: we fire page_view manually on every route change.
    send_page_view: false,
  });
}

/** Fires a manual page_view for the current route. */
export function trackPageView(path: string): void {
  if (!isAnalyticsReady()) return;
  window.gtag!("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    send_to: GA_TRACKING_ID,
  });
}

/** Fires an arbitrary GA4 event. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (!isAnalyticsReady()) return;
  window.gtag!("event", name, params);
}
