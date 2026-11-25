import { createFileRoute, Outlet } from "@tanstack/react-router";
import { validateGuideSearch } from "@/lib/guide";
export const Route = createFileRoute("/guide")({ validateSearch: validateGuideSearch, component: GuideLayout });
function GuideLayout() { return <div className="guide-scope"><Outlet /></div>; }
