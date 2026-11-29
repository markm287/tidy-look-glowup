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

- Keep `public/ai/*.html` synchronized by running `python3 scripts/generate-readable-pages.py` after editing `public/radiance.html`; each URL displays the matching full-site section in an iframe and retains crawlable section copy so search visitors see the real website without losing assistant-readable content.
- Resolve transitive security updates through the text `bun.lock` without package.json overrides; this preserves upstream compatibility constraints and makes unresolved pins visible to the dependency scanner.
- Render the homepage's readable skincare list from the generated pricing catalog so assistants fetching only the main address receive the same products, sizes, and prices as the site.
- Generate readable-page footer disclaimers from the shared static-site footer so every section stays synchronized.
- Keep readable pricing-page search metadata and its local introduction in the readable-page generator; regenerate rather than hand-edit the output so future menu updates preserve them.
- Build pricing-page local business JSON-LD through the Python generator helper using menu/contact content; keep date-limited first-Saturday hours and opening dates explicit to avoid advertising unavailable services.
- Resolve menu PDF server fetches against the fixed canonical site origin and reject upstream redirects; caller-controlled hosts must never select an outbound destination.
- Keep native scrolling on the inner scroll surface; reveal unnested content blocks just inside that viewport with gentle opacity/transform transitions, without text blur or timer staggering, so entrances are visible without scroll-time repainting.
- Allow native vertical elasticity only on the inner scroll surface with `overscroll-behavior-y: contain`; keep the document and readable iframe wrappers ink-colored and non-scrolling so edge bounces cannot expose white or chain to the outer page.
- Serve the unlisted /vippolicy patient handout from src/routes/vippolicy.ts with noindex headers and no site links; update it whenever VIP tiers or terms in public/radiance.html change.
