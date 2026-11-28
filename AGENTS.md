<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Simulator stop summaries use recorded checkpoint values, preferring a level checkpoint when percentages group multiple values; this avoids rounding-derived estimates while brand cards retain individual values.
- Simulator brand segment pills render only supplied checkpoint segment data; this avoids inventing brand classifications.
- The Sustainability guide uses an immutable supplied rules module and a shared URL search contract under a guide layout; separate question and result leaves preserve shareable answers without duplicating law logic.
- Guide question visibility uses typed optional fields from the supplied questions and preserves hidden answers; this keeps France-only display rules separate from stored choices.
- Guide deadline cards only interpret complete day-month-year dates, while timelines preserve all supplied year-bearing text; this avoids inventing exact deadlines for fiscal years, plans or estimates.
- Community comments are public with one reply level; browser-token RPCs validate posts and serialize cooldown/reaction changes, while protected roles and RLS restrict deletion and creator/pinned markings to admins.
- Community social profiles store validated handles, never arbitrary URLs; links are constructed from approved platform origins to prevent unsafe destinations.
- Named reactions hash browser UUID capabilities server-side; public RPC reads expose only comment, reaction, name and timestamp, while local timestamp records mark “You”; deprecated count-based writes are disabled to prevent ownership bypass.
- Community admin reservations activate only on confirmed email ownership through an Auth lifecycle trigger; role rows remain private and visitors cannot self-assign access.
- Community has one public content route at /community; /discussion permanently redirects with its raw query string, and admin email callbacks use the canonical route to preserve old links without duplicate content.
- Community deletion physically removes authorized comments through the existing cascade foreign keys; inline confirmation precedes deletion and local query-cache pruning updates thread counts without waiting for refetch.
- Admin access uses a private admin_users allowlist in addition to roles; one root session provider drives both the global indicator and Community moderation, and a server function checks the allowlist before sending non-signup magic links.
- The home and /for-brands pages share one ForBrandsSection component; keeps both brand overviews in sync.
