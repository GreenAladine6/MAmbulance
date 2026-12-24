# Production indexing checklist

## Deploy and smoke test

- [ ] Publish the successful production build to the existing Vercel project with the repository’s `vercel.json`. Verify that the project serves `dist/` and the preferred host is `https://www.ambulancemeher.tn`.
- [ ] Open and refresh `/fr/`, `/ar/` and `/en/` on the preferred host. Expect direct HTTP 200, localized initial HTML, a single self-canonical, reciprocal hreflang and no blocking robots header or meta directive.
- [ ] Verify permanent redirects from `/` and `/index.html` to `/fr/`. Test `/fr`, `/ar`, `/en` and the corresponding `/index.html` variants with and without a final slash. Expect a single 308 from those aliases on HTTPS www. Test `/ar?utm_source=seo_check` and confirm the parameter reaches `/ar/` while the page canonical excludes it.
- [ ] Check that HTTP and the apex host still converge on HTTPS www. Check `/en/nonexistent` and `/admin` for 404 responses.
- [ ] Confirm HTTP 200 for `/robots.txt`, `/sitemap.xml`, the linked JS/CSS and `/google72b43f58118e9d94.html`. Confirm the last file returns the exact Google verification text. Verify the sitemap lists `/fr/`, `/ar/`, `/en/` and every page in `src/pages.ts`.

## Search Console

- [ ] Open the existing HTTPS www property. Confirm its ownership method under **Settings → Ownership verification**. Keep the existing verification methods in place wherever they are in use.
- [ ] Under **Sitemaps**, submit `https://www.ambulancemeher.tn/sitemap.xml` if it is absent or the recorded sitemap URL is wrong. If the exact sitemap is already listed, check its status and last read date. Record its next successful read.
- [ ] Under **Indexing → Pages**, open **Discovered - currently not indexed** and **Alternate page with proper canonical tag** and export the example URLs. If the rows changed, record the current statuses and URL examples.
- [ ] In **URL Inspection**, inspect the discovered example and the three canonical language URLs. Record the last crawl, fetch result, referring page and user-declared and Google-selected canonicals when available. For an alternate, confirm Google chose the corresponding language canonical. Leave a correctly excluded duplicate or redirect alone.
- [ ] Run **Test live URL** on an important canonical with a stale or excluded Index status. Check the rendered screenshot and HTML, HTTP success, indexing eligibility and loaded resources. Use the indexed inspection report to verify Google’s selected canonical after recrawl. [Google URL Inspection help](https://support.google.com/webmasters/answer/9012289)
- [ ] Request indexing for an important canonical that was corrected, remains unindexed or has a materially updated page after its live test passes. Skip aliases, tracking variants, intentionally excluded URLs and repeated requests for the same version.
- [ ] After a successful sitemap read and again over the following weeks, review the three canonical URLs, exclusion examples, crawl dates, sitemap status and Search Performance by page. If a canonical still has no crawl date, check discovery and Crawl Stats. If Google crawled it and it remains excluded, compare Google’s selected canonical and rendered content, then review the page for distinct value and verified service details.
- [ ] Review the mobile and desktop **Core Web Vitals** reports when samples are available. Record field LCP, INP and CLS separately from lab results.
