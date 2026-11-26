import { createFileRoute } from "@tanstack/react-router";
import { CommunityAdmin } from "@/components/CommunityAdmin";

export const Route = createFileRoute("/admin-login")({
  head: () => ({ meta: [
    { title: "Admin sign in | True to Earth" }, { name: "description", content: "Sign in to moderate The Thread community." },
    { property: "og:title", content: "Admin sign in | True to Earth" }, { property: "og:description", content: "Sign in to moderate The Thread community." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: CommunityAdmin,
});
