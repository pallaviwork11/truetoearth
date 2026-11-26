import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/community")({
  beforeLoad: () => { throw redirect({ to: "/discussion", statusCode: 301 }); },
  head: () => ({ meta: [
    { title: "Community | True to Earth" },
    { name: "description", content: "Join Common Ground, True to Earth's open community for sustainability and everyday life." },
    { property: "og:title", content: "Community | True to Earth" },
    { property: "og:description", content: "Join Common Ground to share thoughts on sustainability." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
});