# AnalyticsVS content guide

Read this before adding or editing `/learn/` or `/compare/` pages. Future agents should follow it instead of rediscovering the repo.

Site: [https://www.analyticsvs.com](https://www.analyticsvs.com). Stack: Astro 7 content collections (JSON), Tailwind, Vercel static output (`vercel.json`: `buildCommand` `npm run build`, `outputDirectory` `dist`).

## Blog checklist (every Learn article)

Mirror Jake Ward’s “Anatomy of the Perfect Blog Post”:

1. **Keyword-focused H1 and metadata.** `title` is the H1. `seoTitle` (max 70 chars) is the document `<title>` when set. `description` is the meta description (aim ~140–160 chars). Put the target query in the H1 and in the first sentence of the description.
2. **Published and updated dates.** Set `publishedOn` (`YYYY-MM-DD` in frontmatter only). Rendered bylines use `formatDate` in `src/lib/site.ts`: **November 30th, 2026** (US month, ordinal day, comma, year). Do not put ISO `2026-11-30` or British `30 November 2026` in user-visible copy. Keep ISO in data fields and JSON-LD. Do not hide dates.
3. **Author byline.** Keep it generic: `Written by AnalyticsVS` (`SITE.author` in `src/lib/site.ts`). Do **not** add a human author, reviewer, co-founder, or “Personally tested” badge — Learn posts are often agent-written and no named person should be credited unless a human actually wrote the article.
4. **One summary, then the article.** Do **not** stack four boxes (hook + quick answer + key takeaways + solution card). Pattern:
   - **Hook** under the H1 (`answerUnderTitle`: one or two plain sentences that tell the reader what the page helps them do). Not a second verdict. `description` stays keyword-tight for the meta description.
   - **One `#quick-answer` box** (`quickAnswer`): write 2–3 full sentences at final length. Do **not** teaser-cut it. Add `keyTakeaways` as 3–5 short bullets of facts **not** already in those sentences. Speakable schema still uses `#quick-answer`.
   - **Pick card** (`heroCta`: `toolId`, `headline` as the one-line reason, `label`). Dense row (logo, name, reason, button) with `AffiliateDisclosure` under it. Optional `afterSection` places the card after that section id (used when the pick is conditional, e.g. Hotjar below the snapshot table). A compact copy stays in the desktop sidebar.
   - Comparison snapshots belong **right after** the summary and a short How to choose — not buried mid-article.
5. **On this page.** Desktop rail is ~17rem. List only real sections (about 6–8): skip Quick answer, Key takeaways, Solution, Related*, Sources. Use short H2s (tool names; put qualifiers in the first sentence). Set `sections[].inToc` to `false` to hide extra H2s. Below `lg`, a non-sticky collapsed “On this page” disclosure sits under the hook. The TOC and compact CTA share one `lg:sticky lg:top-28` column (`max-h-[calc(100vh-8rem)]`); the TOC scrolls if needed. Below `lg` (1024px) sidebars stay in normal flow. The Learn sidebar remains `hidden lg:block`.
6. **H1–H3 structure.** One H1 (`title`). Each `sections[]` item is an H2 — keep titles short (a name, not a slogan). Use `###` inside `content` markdown for H3s (`renderReviewMarkdown` supports that).
7. **Plain English.** Write as if an expert friend is making a recommendation. Full sentences a non-expert understands. No fragment bullets, no em-dash chains, no unexplained jargon (if you write “overlay,” say “heatmap and recording script” first). Distill: each tool section leads with **who it is best for**, then **price**, then the **main limitation**. Decision guides (“If you only need…, use…”) beat slogan H2s. Cut redundancy. Keep every sourced fact.
8. **Short paragraphs.** Split on blank lines. Avoid walls of text.
9. **Contextual internal links.** Link to existing `/compare/`, `/learn/`, `/tools/`, `/calculators/pricing/`, and `/benchmarks/` pages in the body — not only in a related-links dump.
10. **FAQ + schema.** If the page answers distinct questions, add `faq[]`. `LearnPostArticle` outputs FAQPage JSON-LD via `buildFaqSchema`.
11. **Closing CTA.** `toolShortlist` + `toolShortlistHeading` (defaults to “Tools to consider”). Affiliate visit buttons already use `rel="sponsored"` and `AffiliateDisclosure`.
12. **Original visual.** Add `featuredImage` under `public/learn/` (prefer ~1600px-wide 16:9 WebP or JPG under ~300KB) and set `featuredImageAlt` to a real description — never a blank alt on a unique illustration. Tables in markdown are supported.
13. **Evidence.** Every pricing or feature claim must be sourced. If you cannot verify it, leave it out. Body text states the price in a full sentence (“The Starter plan is $9/month for up to 10,000 events, with a 14-day free trial and no card required.”). Put the source in a `{{cite:…}}` tooltip. Do not hedge published prices with “last we checked”, “about”, “around”, or “roughly” — the tooltip carries the source and date. Exception: unpublished rumors (GA 360 ~$50k) keep the plain body phrase with “about”.

Quick-answer box: `quickAnswer` (also used as speakable schema). Write it to final length; `QuickAnswerCallout` does not trim it. Optional `answerUnderTitle` is the hook under the H1 (one or two plain sentences) so the meta description can stay keyword-tight. Do not bring back a Key takeaways box or an in-body Solution card above the fold.

### Writing rules (Learn copy)

- Expert-friend voice. Recommend; do not paste research notes.
- Full sentences. A non-expert should understand the first sentence of every section without the rest of the article.
- Decision-oriented summaries: “If you only need free heatmaps and recordings, use Microsoft Clarity.”
- Say why each tool is on the page. “If GA4 feels like overkill, these are the two paid alternatives we’d look at first.” Then: “X is best when you want A and B. Use Y instead if you need Z.”
- No em-dash chains. No fragment bullets in How to choose.
- Do not trail a sentence with `Profile:`, `Compare:`, `Detail:`, or similar plus a link. Fold the link into the sentence (“see our GA4 vs Fathom comparison”).
- Do not use jargon like “overlay,” “SKU,” or “VoC” unless you immediately define it in plain words.
- Tool sections: best-for, then price, then the main limitation. Source dates belong in `{{cite:…}}` tooltips, not the sentence.
- Citation tooltips are one short line: `Based on [Fathom](https://usefathom.com/pricing)'s website as of November 30th, 2026.` Optionally link the vendor name. Google docs: `Based on [Google](url)'s documentation as of November 30th, 2026.` If the figure came from our directory snapshot, still use that sentence with the snapshot date. Never mention widgets, static HTML, JSON-LD, directory snapshots, or “confirm before you buy” in the tooltip.
- Do not hedge published prices with “last we checked”, “about”, “around”, or “roughly”. State the number; the tooltip carries the source and date. Rumors: keep “about” in the body (GA 360 “about $50,000 a year”) and tooltip `Based on partner blog estimates; Google does not publish a price.`
- Visible dates always use `formatDate` / the same written form: November 30th, 2026. Do not show ISO or day-month-year in the UI.
- Bold sparingly: at most one or two key facts per section (the decision-relevant number or verdict). Do not bold in bullet lists unless the lead term. Never bold “not”.
- Keep every fact, price, date, and source link. Do not invent.

Markdown source chips: `{{cite:Based on [Fathom](https://usefathom.com/pricing)'s website as of November 30th, 2026.}}` renders `SourceCite` (button, `aria-describedby`, `title`, hover and tap). Use `<SourceCite note="…" />` on non-markdown pages.

## `/learn/` articles

Two collections render on `/learn/[slug]/` (`src/pages/learn/[slug].astro`):

| Kind | Files | Layout |
|---|---|---|
| Learn posts | `src/content/learn/*.json` | `src/components/learn/LearnPostArticle.astro` |
| Guides | `src/content/guides/*.json` | `src/components/learn/GuideLearnArticle.astro` (same URL prefix; old `/guides/` URLs 301) |

Schema: `src/content.config.ts` (`learn` and `guides`).

### Learn post fields that matter

- `title`, `slug`, `description`, `seoTitle?`, `answerUnderTitle?` (one or two plain sentences under the H1)
- `publishedOn`, `category` (`primers` / `how-to` / `concepts` / `performance` — labels in `src/lib/site.ts`)
- `status`: `published` or `draft` (drafts are omitted from `getPublishedLearnPosts` and the sitemap)
- `featuredImage?`, `quickAnswer?` (2–3 full sentences in `#quick-answer`), `faq[]`, `keyTakeaways[]` (3–5 bullets inside that same box), `heroCta?` (`afterSection?` to move the pick card)
- `sections[]`: `{ id, title, content, inToc? }` — `id` is the heading slug; `inToc: false` omits it from On this page
- `relatedComparisons` (comparison **ids** / filenames), `relatedGuides` (guide slugs), `relatedTools` (tool ids)
- `relatedLinks[]` `{ href, label }`, `relatedBenchmarks[]` (optional recorded matrix)
- `toolShortlist[]` `{ toolId, bestFor }`, `toolShortlistHeading?`

Markdown in `content` supports paragraphs, `**bold**`, `` `code` ``, links, unordered/ordered lists, tables, and `###` H3s. Affiliate outbound URLs matching Fathom / DataFast / Hotjar patterns get `rel="sponsored"`.

### Wiring a new Learn article (sitemap, nav, index)

You usually **do not** edit nav or the sitemap plugin.

1. Add `src/content/learn/<slug>.json` with `status: "published"` and `publishedOn` ≤ today (America/New_York).
2. Add `public/learn/<slug>.jpg` if you set `featuredImage`.
3. `/learn/` index (`src/pages/learn/index.astro`) lists every published post + every guide via `getLearnFeedItems()`.
4. Header nav already has **Learn** → `/learn/` (`src/components/SiteHeader.astro`). Do not add per-article nav items.
5. Sitemap: `@astrojs/sitemap` in `astro.config.ts` plus lastmod from `src/lib/sitemapLastmod.ts` (walks `src/content/learn`). New published slugs appear after `npm run build`.
6. Cross-link from 1–3 existing related pages (`relatedLinks` or a sentence in a section) so the article is not an orphan.

Guides use the same URL space and the same writing rules as Learn posts (`answerUnderTitle`, `quickAnswer`, `keyTakeaways`, `faq`, `heroCta`, `sections[].inToc`). Prefer a **Learn post** for new primers and how-tos; prefer a **guide** only when you are extending that older evaluation-framework format.

## `/compare/` pages

- Files: `src/content/comparisons/<id>.json` (id is the URL slug).
- Layout: `src/pages/compare/[slug].astro` → `src/components/comparisons/ComparisonReviewPage.astro`.
- Required: exactly two `tools` ids that exist in `src/content/tools/`, plus `verdict`, `quickAnswer`, `bottomLine`, `faq`, etc. (see `content.config.ts`).
- Index: `/compare/` auto-lists every comparison. Header nav already includes Comparisons.
- Sitemap lastmod uses the comparison file plus its tool + review JSON.
- Do not duplicate an existing pair (check `src/content/comparisons/` and `todo-comparisons.md`).
- **Lead with first-party evidence.** After the quick answer (and before Who should pick which / How to choose), render `WhatWeMeasured` from recorded rows in `src/content/benchmarks/` only. Alternatives pages and best-of guides use the same component. Tool profiles show it when that tool has a recorded bench. Never invent or estimate script weight, load time, cookies, or request counts. If a mentioned tool has no recorded bench, omit the row and say so in the PR, not in invented copy. Takeaway copy is one expert-friend sentence from the measured bytes/ms. Cite: `Based on [our own benchmark](/benchmarks/) as of Month Dayth, Year.`

Tool profiles: `src/content/tools/*.json` + optional `src/content/tool-reviews/*.json` → `/tools/[slug]/`.

## Internal linking rules

- Link to **on-site** canonical paths with trailing slashes: `/learn/cookieless-analytics/`, `/compare/posthog-vs-hotjar/`, `/tools/hotjar/`.
- Do not invent tools, comparisons, prices, or benchmark numbers. If a benchmark is not `status: "recorded"`, say it is pending.
- Prefer one in-body contextual link the first time a related page is mentioned; add the same URL to `relatedLinks` for the footer list.
- Do not link `/guides/...` (they 301 to `/learn/...`).
- Outbound vendor links: official docs/pricing for sources; affiliate visit CTAs only as below.

## Affiliate rules

Programs **currently enabled** in `src/content/tools/*.json`:

| Tool | `affiliate.url` (use this, never invent) |
|---|---|
| Fathom | `https://usefathom.com/ref/U4V5UE` |
| DataFast | `https://datafa.st/?via=analyticsvs` |
| Hotjar | `https://invite.contentsquare.com/analyticsvs` |

Rules:

- Set `affiliate.enabled` + `url` only in the tool JSON. Resolve URLs with `getToolVisitUrl` / `isAffiliateTool` (`src/lib/affiliate.ts`). Optional env override: `AFFILIATE_URL_<TOOL_ID>`.
- **Never** paste a guessed referral code. If `enabled` is false, link the vendor `website` without `sponsored`.
- Markdown in Learn/compare bodies may use those three URLs; `src/lib/markdown.ts` stamps `rel="noopener noreferrer sponsored"`.
- **Disclosure is required** on any page that includes an affiliate link. Reuse `src/components/AffiliateDisclosure.astro` (links to `/disclosure/`). It already appears on:
  - `VisitCTA` (inline, when `affiliate` is true)
  - `ToolShortlist`, `TryTheseToolsSection`, `AlsoConsiderBox`
  - Comparison `afterVerdict` when the markdown contains an affiliate URL
  - Learn posts with `heroCta` / shortlist / markdown affiliate URLs (`LearnPostArticle`)
  - Tools index, site footer
- Site-wide policy copy lives at `/disclosure/` (`src/pages/disclosure/index.astro`). Do not duplicate a second disclosure component.

## PostHog: `tool_outbound_click`

Clicks that leave analyticsvs.com for a **directory tool vendor** (affiliate CTAs and plain vendor/homepage/pricing/docs links) fire `posthog.capture('tool_outbound_click', { ... })`. Implementation: hostname map from `src/content/tools/` plus `data-tool` / `data-placement` on shared CTAs, with a single capture-phase document listener (`src/scripts/tool-outbound-click.client.ts`). Do not add extra capture calls on individual links. Classification helper: `src/lib/toolOutbound.ts` (`npm test`).

Event properties:

| Property | Notes |
|---|---|
| `tool` | Tool slug (`fathom`, `datafast`, `hotjar`, …) from `data-tool` or destination host |
| `affiliate` | `true` if `rel` contains `sponsored` or the href matches `AFFILIATE_HREF_PATTERN` |
| `destination_url` | The link `href` |
| `destination_host` | Hostname without `www.` |
| `placement` | `data-placement` on the `<a>`, else `inline`. Shared values: `tool_page_cta`, `article_cta`, `tool_shortlist`, `try_these_tools`, `also_consider`, `tool_card`, `tool_variants`, `tool_sources`, `compare_sources`, `calculator`, `inline_article` |
| `page_type` | From the path: `tool` / `compare` / `learn` / `guide` / `calculator` / `other` |

Internal links, `mailto:`, and non-tool externals (social, GitHub, Better Launch, etc.) are ignored. Do not change `rel="sponsored"`, disclosure copy, or affiliate URLs when adding components — set `data-tool` and `data-placement` on vendor `<a>` tags.

## Source-checking (prices and features)

- Feature presence (`heatmaps`, `cookieless`, …) must match `src/content/tools/<id>.json` **or** a vendor page you opened **today**. If they disagree, say so, follow the vendor page for the article, and flag the JSON snapshot as stale — do not silently pick the more convenient number.
- Prices: keep `checkedOn` as an ISO day in data. In Learn prose, the sentence states the dollar amount with no “last we checked” / “about” hedge, and the tooltip uses “Based on Vendor's website as of Month Dayth, Year.” Never invent a tier.
- Tool reviews already have `sources[]` `{ label, url, checkedOn }`. When you change a price/feature, update `checkedOn` to today.
- Benchmarks: only published recorded metrics from `src/content/benchmarks/`. Comparison, alternatives, and best-of pages must surface those numbers in **What we measured** (`src/components/WhatWeMeasured.astro`) before How to choose. Do not fill cookie, request, or Lighthouse columns the fixture does not record.

## Build, preview, link-check, IndexNow

```bash
npm install          # Node >= 22.12
npm run dev          # or: astro dev --background
npm run build        # fixtures + astro build; postbuild may call IndexNow
npm run check:links  # scan dist HTML for broken internal hrefs (run after build)
npm run preview
```

`check:links` fails the process if an internal `/path` does not exist under `dist/` (ignores `/bench/` fixtures and `/_astro/`).

### IndexNow

- Public key file: `public/10e9597eea9841d0ba00e598be768556.txt` → `https://www.analyticsvs.com/10e9597eea9841d0ba00e598be768556.txt` (public by design; do not add other secrets).
- Submit script: `scripts/indexnow.mjs`. npm scripts: `postbuild` (after `npm run build`) and `indexnow`.
- **Automatic:** Vercel **production** builds only (`VERCEL_ENV=production`). Preview deploys skip.
- **Manual:** `INDEXNOW_SUBMIT=true npm run indexnow` after a build that wrote `dist/sitemap*.xml`.
- Disable: `INDEXNOW_SUBMIT=false`. Failures log a warning and **do not** fail the Vercel build.
- Payload: `host` `www.analyticsvs.com`, `keyLocation` the public txt, `urlList` from the built sitemap. Endpoint: `https://api.indexnow.org/indexnow`.

## Suggested next article ideas

Already shipped (do not rewrite as “new”): cookieless analytics, analytics cookie consent, script performance, events primers + per-tool setup, pageviews vs events, web vs product analytics, privacy-first tools, GA4 GDPR alternatives, SaaS startup chooser, website heatmaps, Hotjar alternatives, Hotjar pricing, Matomo pricing, Fathom pricing, DataFast pricing, Stripe revenue attribution, best analytics for a blog, Google Analytics cost, web analytics pricing, self-hosted web analytics (also covers open-source web analytics intent), Fathom plus Hotjar (`/learn/fathom-and-hotjar/`, cookieless traffic beside heatmaps), Ahrefs Web Analytics vs GA4 (`/compare/google-analytics-vs-ahrefs/`), and the comparison pairs under `src/content/comparisons/`.

Ranked by likely value; none of these have a dedicated page yet.

1. **Umami vs Matomo** — `umami vs matomo` (missing comparison pair).
2. **Server-side tagging** — `server side tagging` (only if we can source claims without inventing GTM setup).
3. **Consent Mode v2 setup with a CMP** — `google consent mode v2` (only with sourced vendor/CMP docs, no invented GTM recipes).
