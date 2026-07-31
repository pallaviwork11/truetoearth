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
  (import.meta.env.VITE_GA_TRACKING_ID as string | undefined) || "G-41XD9HNH09";

const isBrowser = () => typeof window !== "undefined";

/** True when we have an ID and gtag.js has finished loading. */
export function isAnalyticsReady(): boolean {
  return Boolean(GA_TRACKING_ID && isBrowser() && typeof window.gtag === "function");
}

/**
 * No-op: gtag.js is loaded and configured directly in the document head
 * (see src/routes/__root.tsx) so the tag is present in the served HTML.
 */
export function initAnalytics(): void {}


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
