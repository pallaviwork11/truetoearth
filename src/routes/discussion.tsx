import { createFileRoute, redirect } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { communityRedirect } from "@/lib/community-routing";
import { canonical } from "@/lib/seo";

export const Route = createFileRoute("/discussion")({
  server: {
    handlers: {
      GET: ({ request }) => new Response(null, {
        status: 301,
        headers: { Location: communityRedirect(new URL(request.url).search) },
      }),
    },
  },
  beforeLoad: ({ location }) => {
    throw redirect({ href: communityRedirect(location.searchStr), statusCode: 301 });
  },
  head: () => ({ meta: [
    { title: "Community moved | True to Earth" },
    { name: "description", content: "The Thread community is now at /community." },
    { property: "og:title", content: "Community moved | True to Earth" },
    { property: "og:description", content: "Visit The Thread at its new Community address." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ], links: [{ rel: "canonical", href: canonical("/community") }] }),
});
