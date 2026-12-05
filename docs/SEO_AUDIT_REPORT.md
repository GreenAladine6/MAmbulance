# Meher Ambulance technical SEO audit

**Audit date** · December 5, 2026  
**Production property** · `https://www.ambulancemeher.tn/`

## Executive summary

The valuable public pages are the French, Arabic and English versions of the Meher Ambulance landing page. All three returned HTTP 200 in production and exposed their localized headings, content, language links and self-canonicals in the initial HTML. The production sitemap listed all three. I found no current JavaScript, robots or HTTP blocker on those URLs.

I confirmed three actionable problems. Duplicate URL variants returned HTTP 200, a non-default Vite output directory silently omitted prerendered pages, and a Google ownership verification file in the repository was missing from the deployment. The fixes consolidate known aliases on Vercel, generate HTML and crawler files in the actual output directory and publish the verification file at its original public URL.

The Search Console export reports one discovered URL without indexing and gives no URL examples. Its identity and crawl history remain open. The code changes are verified locally and await production deployment.

## Search Console export

The four CSVs were supplied in the December 5 Page indexing export. `Metadata.csv` identifies the view as **All known pages**. It contains report settings and provides no page title, description or URL diagnostics.

| Export evidence | Count | Interpretation |
| --- | ---: | --- |
| `Chart.csv`, November 30 | 2 indexed, 2 excluded, 8 impressions | Latest day in the file. The first day, November 23, shows 0 indexed and 1 excluded. The chart has daily aggregate counts. |
| Alternate page with proper canonical tag | 1 | Legitimate exclusion when the alternate is a duplicate and Google indexes the intended canonical. Validation state was **Not Started**. |
| Discovered - currently not indexed | 1 | Google knew a URL and reported it as awaiting crawl and indexing. The export gives no evidence that a crawl failed, that content caused the exclusion or that a wait alone will resolve it. Validation state was **Not Started**. |
| Crawled - currently not indexed | 0 | No affected pages in this export. The validation state was **N/A**. |
| `Non-critical issues.csv` | 0 rows | Header only. There are no individual issue reports or other exclusions in the supplied CSVs. |

The exports contain no URL examples for either indexed or excluded pages. The live duplicates in the next section are observed HTTP findings. Mapping any one of those URLs or any language page to a Search Console row requires the issue example and URL Inspection. [Google Page indexing report](https://support.google.com/webmasters/answer/7440203)

## Architecture and route inventory

- **Application** · React 19, Vite 8 and Tailwind CSS 4. React mounts from `src/main.tsx`. There is no router library, backend application, runtime API, CMS, database or auth flow in the repository.
- **Content** · French, Arabic and English copy, coverage and business details are imported from source modules. The existing Vite build renders React to HTML once per language. React hydrates that same HTML for menus, gallery, coverage details, FAQ and analytics preferences. Language links trigger full document navigation. GTM and the optional GA4 integration load after consent.
- **Hosting** · The repo contains Figma Make scripts with the static adapter and a `dist/` publishing target. The public hostname responded with `server: Vercel`. The repository previously had no Vercel path rules. The build still produces static files for both hosts.
- **Indexable pages** · `https://www.ambulancemeher.tn/fr/`, `https://www.ambulancemeher.tn/ar/` and `https://www.ambulancemeher.tn/en/`. Services, gallery, coverage, FAQ and contact are sections on these pages. They have no separate URLs in the route inventory. The site has no dynamic public routes.
- **Supporting paths** · `/robots.txt`, `/sitemap.xml`, `/google72b43f58118e9d94.html`, built scripts and styles under `/assets/`, and public images under `/meher/` and at the site root. The Figma kit route exists only in the development server.

## Production findings before deployment

All paths in the table are on `https://www.ambulancemeher.tn` unless a full URL is shown.

| Checked URL or paths | Observed result |
| --- | --- |
| `/fr/`, `/ar/`, `/en/` | HTTP 200. One self-canonical on HTTPS www per page. Reciprocal `fr-TN`, `ar-TN`, `en-TN` and French `x-default`. Each document has one H1, a unique title and description, and the appropriate direction. Robots meta was `index, follow` with no `X-Robots-Tag` or HTTP canonical override. |
| `/`, `/index.html` | HTTP 200 with the French landing page and a canonical to `/fr/`. The homepage and French page returned byte-identical HTML. |
| `/fr`, `/ar`, `/en`, `/fr/index.html`, `/ar/index.html`, `/en/index.html`, `/ar/index.html/` | HTTP 200 duplicates of the corresponding language page. The sampled variants pointed to the preferred slash URL. |
| `/fr/?utm_source=seo_audit` | HTTP 200 with canonical `/fr/`. Query parameters do not select a different page. The build preserves query strings for attribution and leaves them out of canonicals and sitemap entries. |
| `http://www.ambulancemeher.tn/`, `https://ambulancemeher.tn/`, `https://ambulancemeher.tn/ar/` | HTTP 308 to HTTPS www, preserving the path. The sampled `http://ambulancemeher.tn/ar/` passes through HTTPS apex, then HTTPS www. Both observed hops are permanent. |
| `/robots.txt`, `/sitemap.xml` | HTTP 200. Crawling allowed. The XML parsed successfully and listed only the three self-canonical locales with reciprocal alternates and nine accessible image URLs per page. The referenced CSS and JavaScript also returned HTTP 200. |
| `/google72b43f58118e9d94.html` | HTTP 404. Vite copied `public/` and built the application entry, while the verification file lived at the repository root. The HTML verification tags were present. The status of individual Google ownership methods requires a Search Console account check. |
| `/audit-missing`, `/en/audit-missing`, `/fr/index`, `/EN/`, `/admin`, `/login`, `/api`, `/.figma/make/kit.html` | HTTP 404. No private, administrative or auth pages were found in the route inventory. |

## Priorities, root causes and corrections

| Priority | Root cause | Implemented correction |
| --- | --- | --- |
| P1 | Prerender always wrote to `dist/` even when Vite built elsewhere. The baseline build with `--outDir` had only an HTML shell in the requested output. When another dev server shared Vite’s dependency cache, building could also invalidate optimized client dependencies. | Prerender now runs against Vite’s resolved bundle output and build environment. Its temporary renderer uses an isolated cache and closes in a `finally` block. Local development and preview no longer serve the French app as a fallback for arbitrary URLs. |
| P1 | Vercel served duplicate file and directory URLs with HTTP 200. Canonical links were present, but there were no redirects to consolidate known path aliases. | Vercel rules permanently redirect the root and its index file to `/fr/` and the bare and index-file locale variants to their own slash URLs. Paths in the sitemap, locale anchors, canonical metadata and hreflang are already the destinations. The French HTML at the root remains a canonicalized fallback for static hosts that do not apply Vercel rules. [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) |
| P2 | Google’s verification file was outside the public directory. | Moved it into `public/` so Vite copies it unchanged. Preserved both existing HTML verification tags. |
| P2 | Locale metadata and crawler files were maintained in multiple places. The browser also rewrote part of the document head after hydration. Structured data did not link the localized page to the service. | One route and metadata source feeds initial HTML, language links, robots and sitemap. The head includes unique titles and descriptions, canonicals, hreflang, Open Graph and Twitter fields with localized image alt text. JSON-LD connects each `WebPage` to `WebSite`, `Organization` and `Service` with stable identifiers and known contact details. The site-wide indexing opt-out still emits a restrictive robots file and `noindex` and omits the sitemap. |
| P2 | Four of five existing FAQ answers were absent from the initial HTML. The FAQ had no contextual link, and services and contact repeated the same heading intent. The coverage intro could read as a claim of availability for candidate neighborhoods. | Included all FAQ answers in the static HTML while retaining the existing accordion. Linked coverage to the FAQ, clarified the gallery’s contact link, named language links for assistive technology and gave contact a distinct localized heading. Updated coverage wording to reflect the distinction already present in the underlying data. |
| P3 | The 303,166-byte logo PNG was loaded above the fold at a fraction of its native resolution. The favicon was rectangular, and gallery dimensions did not match source images. | The page logo uses a 46,794-byte WebP with explicit dimensions. The footer logo and below-fold photography use lazy loading. The existing favicon URL now serves a square 96 × 96 PNG, and the gallery declares actual dimensions while keeping its visual crops. The original logo URL still serves the full-size logo used in structured data. [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search) |

All three languages have real translations, distinct visible page text and server-rendered language links. They are independently useful. Their sections contain overlapping availability language, and the business should supply verified service details before publishing standalone service or location pages. The most useful additions would be confirmed hours, a precise coverage list, instructions for arranging transfers and business-verified transport options. Have the business review the existing medical transport criteria and VSL wording for local applicability. No reliable page-level modification dates are maintained, so the sitemap omits `lastmod`. The markup leaves out unverified hours, addresses, prices, ratings and credentials. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Files modified

| Files | Change |
| --- | --- |
| `vite.config.ts`, `scripts/seo-pages.ts`, `index.html`, `src/site.ts`, `src/main.tsx` | Static generation, crawl metadata, a shared locale and media list, and consistent hydration from document language. |
| `src/App.tsx`, `src/seo.ts`, `src/business.ts`, `src/coverage.ts` | Semantic copy, contextual links, FAQ HTML, image attributes and shared business details. |
| `public/robots.txt`, `public/sitemap.xml` | Removed duplicate source copies. Vite generates the published crawler files and serves them during development. |
| `vercel.json`, `public/google72b43f58118e9d94.html` | Vercel path alias redirects and an emitted Search Console verification file moved from the project root. |
| `public/meher/favicon.png`, `public/meher/logo.webp` | Optimized brand assets. |
| `package.json`, `scripts/verify-seo.mjs` | Dependency-free build-output regression check. |
| `SEO-DEPLOYMENT.md`, `docs/SEO_AUDIT_REPORT.md`, `docs/INDEXING_CHECKLIST.md` | Current audit evidence and production indexing steps. |

## Verification

**Local build.** `npm run build`, `npm run test:seo`, TypeScript `--noEmit` and `git diff --check` passed. The repo previously had no test suite. A fresh build with `--outDir` and a separate mode-specific environment file both produced valid prerendered pages, matching contact data and crawler files. Python parsed the sitemap XML and checked canonical hosts, alternate URLs and image files. The intentional noindex build emitted restrictive robots directives and omitted the sitemap. The new Vercel configuration passed validation against the provider’s JSON schema. The local Vite server does not apply Vercel routing rules.

**Chromium.** All three locale URLs loaded and refreshed in the live and locally built sites with JavaScript disabled. The local build exposed all five FAQ answers in the document and preserved the one-open accordion. Mobile Chrome exercised language switching, Arabic RTL, menus, FAQ, gallery, coverage details, contact URLs and opting out of analytics on both the live site and local build. The local Vite development server also loaded and refreshed each locale. Missing paths and the sampled administration paths returned real 404s in the built preview. [Vercel static routing configuration](https://vercel.com/docs/project-configuration/vercel-json#redirects)

**Performance.** One cold-cache Chromium mobile lab run per environment used a 390 × 844 viewport, 150 ms simulated latency, 200 KB/s download and 4× CPU throttling. The hero image was the LCP element. Live French LCP was 2.08 s and local preview LCP was 1.62 s. The environments have different server response times, so these measurements do not quantify a production LCP gain. Observed TTFB was 368 ms live and 151 ms locally. Both runs recorded 0 layout shift and a maximum sampled interaction duration of 32 ms across the consent and menu interactions. This is lab interaction timing. Field INP, mobile/desktop percentiles and the Core Web Vitals assessment require field data. The PageSpeed Insights API returned a quota error. The built JS and CSS measured approximately 87.1 kB and 7.3 kB gzipped. There are no dedicated external font downloads, and no analytics requests were observed in the decline flow.

## Remaining work

Deploy the static build and Vercel rules through the existing production workflow. Verify the actual 308 responses, query forwarding, 200 language pages and restored verification file on the custom hostname. The observed production checks in this report describe the original deployment. Google-selected canonicals, the discovered URL and subsequent indexing require the account checks in the [indexing checklist](INDEXING_CHECKLIST.md).
