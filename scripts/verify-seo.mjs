import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const output = path.resolve(process.argv[2] || "dist");
const origin = new URL(process.argv[3] || "https://www.ambulancemeher.tn").origin;
const read = (file) => readFileSync(path.join(output, file), "utf8");
const locales = ["fr", "ar", "en"];
const canonicalUrls = locales.map((locale) => `${origin}/${locale}/`);
const titles = new Set();
const descriptions = new Set();
const sitemap = read("sitemap.xml");

const listedUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
const contentUrls = listedUrls.slice(locales.length);
assert.deepEqual(listedUrls.slice(0, locales.length), canonicalUrls);
assert.ok(contentUrls.length > 0, "Sitemap has no content pages");
assert.equal(new Set(listedUrls).size, listedUrls.length);
assert.equal(read("robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
assert.equal(
  read("google72b43f58118e9d94.html").trim(),
  "google-site-verification: google72b43f58118e9d94.html",
);
assert.equal(read("index.html"), read("fr/index.html"));

for (const locale of locales) {
  const canonical = `${origin}/${locale}/`;
  const html = read(`${locale}/index.html`);
  const head = html.split("</head>")[0];
  const [, title] = head.match(/<title>([^<]+)<\/title>/);
  const [, description] = head.match(/<meta name="description" content="([^"]+)"/);
  assert.equal((head.match(/<title>/g) ?? []).length, 1);
  assert.equal((head.match(/<meta name="description"/g) ?? []).length, 1);
  assert.deepEqual(
    Array.from(head.matchAll(/rel="canonical" href="([^"]+)"/g), ([, url]) => url),
    [canonical],
  );
  assert.ok(head.includes(`<html lang="${locale}-TN" dir="${locale === "ar" ? "rtl" : "ltr"}">`));
  assert.ok(head.includes('<meta name="robots" content="index, follow"'));
  assert.ok(head.includes(`<meta property="og:url" content="${canonical}"`));
  assert.ok(head.includes(`<meta property="og:title" content="${title}"`));
  assert.ok(head.includes(`<meta name="twitter:description" content="${description}"`));
  for (const [language, url] of [
    ...locales.map((code) => [code, `${origin}/${code}/`]),
    ["x-default", canonicalUrls[0]],
  ]) {
    const alternate = `rel="alternate" hreflang="${language}" href="${url}"`;
    assert.ok(head.includes(alternate), `${locale} is missing its ${language} alternate`);
    assert.equal(sitemap.split(alternate).length - 1, locales.length);
  }

  const [, json] = head.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  const graph = JSON.parse(json)["@graph"];
  const { Organization, WebSite, WebPage, Service } = Object.fromEntries(
    graph.map((node) => [node["@type"], node]),
  );
  assert.equal(WebPage.url, canonical);
  assert.equal(WebPage.inLanguage, `${locale}-TN`);
  assert.equal(WebPage.isPartOf["@id"], WebSite["@id"]);
  assert.equal(WebPage.mainEntity["@id"], Service["@id"]);
  assert.equal(Service.provider["@id"], Organization["@id"]);
  if (Organization.email) assert.ok(html.includes(`href="mailto:${Organization.email}"`));
  else assert.ok(!html.includes("mailto:"));
  for (const phone of Organization.telephone) {
    assert.ok(html.includes(`href="tel:${phone.replace(/[^+\d]/g, "")}"`));
  }

  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((html.match(/<p id="faq-\d+"/g) ?? []).length, 5);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), `${locale} is missing the #${id} anchor`);
  }
  for (const [, asset] of html.matchAll(/(?:src|href)="\/(assets\/[^"]+|meher\/[^"]+)"/g)) {
    assert.ok(existsSync(path.join(output, asset)), `Missing asset ${asset}`);
  }
  titles.add(title);
  descriptions.add(description);
}

const redirects = readFileSync("vercel.json", "utf8");
const alternatesOf = (head) =>
  Array.from(head.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g), ([, , url]) => url);
for (const url of contentUrls) {
  const [, locale, slug] = new URL(url).pathname.split("/");
  const html = read(`${locale}/${slug}/index.html`);
  const head = html.split("</head>")[0];
  const [, title] = head.match(/<title>([^<]+)<\/title>/);
  const [, description] = head.match(/<meta name="description" content="([^"]+)"/);
  assert.ok(title.length <= 70, `${slug} title is too long (${title.length})`);
  assert.ok(description.length <= 165, `${slug} description is too long (${description.length})`);
  assert.ok(head.includes(`rel="canonical" href="${url}"`));
  assert.ok(head.includes('content="index, follow"'));
  assert.ok(head.includes(`<html lang="${locale}-TN"`));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  JSON.parse(head.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.ok(read(`${locale}/index.html`).includes(`href="/${locale}/${slug}/"`), `${slug} is not linked from home`);
  assert.ok(redirects.includes(slug), `${slug} is missing from vercel.json`);
  for (const alternate of new Set(alternatesOf(head))) {
    const other = read(`${new URL(alternate).pathname.slice(1)}index.html`).split("</head>")[0];
    assert.ok(alternatesOf(other).includes(url), `${alternate} does not link back to ${url}`);
  }
  for (const [, href] of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#?]*)"/g)) {
    const file = href.endsWith("/") ? `${href}index.html` : href;
    assert.ok(existsSync(path.join(output, file)), `${slug} links to missing ${href}`);
  }
  titles.add(title);
  descriptions.add(description);
}

assert.equal(titles.size, listedUrls.length);
assert.equal(descriptions.size, listedUrls.length);
console.log(`SEO output verified for ${listedUrls.length} pages`);
