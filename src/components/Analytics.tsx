import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { GA_TRACKING_ID, initAnalytics, trackPageView } from "../lib/analytics";

/**
 * Invisible component: loads gtag.js once and fires a manual page_view
 * on every client-side route change. Renders nothing.
 */
export function Analytics() {
  const location = useRouterState({ select: (s) => s.location });
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!GA_TRACKING_ID) return;
    initAnalytics();
  }, []);

  useEffect(() => {
    if (!GA_TRACKING_ID) return;
    const path = `${location.pathname}${location.searchStr ?? ""}`;
    if (lastPath.current === path) return;
    lastPath.current = path;

    // Let the route's head() metadata (document.title) settle first.
    const id = window.setTimeout(() => trackPageView(path), 300);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.searchStr]);

  return null;
}
