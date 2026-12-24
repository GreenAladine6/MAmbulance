import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer, type Plugin, type ResolvedConfig } from "vite";
import { business, businessPhoneNumbers } from "../src/business.ts";
import { coverageGroups } from "../src/coverage.ts";
import { contentPages, pageForPath, pagePath, translationsOf, type ContentPage } from "../src/pages.ts";
import { localeContent } from "../src/seo.ts";
import {
  defaultLocale,
  defaultSiteUrl,
  galleryImages,
  heroImage,
  localeForPath,
  localeMeta,
  localePath,
  locales,
  type Locale,
} from "../src/site.ts";

const metadataSlot = "<!-- site:metadata -->";
const appRoot = '<div id="root"></div>';

function markup(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function siteOrigin(value?: string) {
  const url = new URL(value?.trim() || defaultSiteUrl);
  if (
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error("VITE_SITE_URL must be an HTTPS origin, such as " + defaultSiteUrl);
  }
  return url.origin;
}

function alternateLinks(origin: string) {
  return [
    ...locales.map((code) => [code, origin + localePath(code)]),
    ["x-default", origin + localePath(defaultLocale)],
  ];
}

function pageHtml(
  template: string,
  locale: Locale,
  origin: string,
  phoneNumbers: readonly string[],
  indexable: boolean,
) {
  const meta = localeMeta[locale];
  const canonical = origin + localePath(locale);
  const organizationId = origin + "/#organization";
  const medicalBusinessId = origin + "/#medical-business";
  const websiteId = origin + "/#website";
  const serviceId = origin + "/#patient-transport";
  const faqId = canonical + "#faq";
  const image = origin + heroImage.path;
  const ogLocale = (code: Locale) => localeMeta[code].lang.replace("-", "_");
  const areaNames = [
    "Tunis",
    "Grand Tunis",
    ...coverageGroups.filter((group) => group.enabled).map((group) => group.name[locale]),
  ];
  const areaServed = areaNames.map((name) => ({ "@type": "AdministrativeArea", name }));
  const address = {
    "@type": "PostalAddress",
    addressLocality: "Le Bardo",
    addressRegion: "Tunis",
    addressCountry: "TN",
  };
  const faqEntities = localeContent[locale].faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  }));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: business.name,
        url: origin + "/",
        logo: origin + business.logo,
        telephone: phoneNumbers,
        ...(business.email ? { email: business.email } : {}),
        address,
        areaServed,
        contactPoint: phoneNumbers.map((telephone) => ({
          "@type": "ContactPoint",
          telephone,
          contactType: "customer service",
          areaServed: "TN",
          availableLanguage: ["French", "Arabic", "English"],
        })),
      },
      {
        "@type": "MedicalBusiness",
        "@id": medicalBusinessId,
        additionalType: "https://schema.org/EmergencyService",
        name: business.name,
        url: canonical,
        image,
        logo: origin + business.logo,
        telephone: phoneNumbers,
        ...(business.email ? { email: business.email } : {}),
        address,
        areaServed,
        knowsAbout: [
          "Ambulance privée Tunis",
          "Transport sanitaire Grand Tunis",
          "Transport médicalisé et non médicalisé",
          "Transfert inter-hospitalier et clinique",
          "Transport sanitaire pour dialyse, radiothérapie et rééducation",
        ],
        parentOrganization: { "@id": organizationId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: business.name,
        url: origin + "/",
        inLanguage: locales.map((code) => localeMeta[code].lang),
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": canonical + "#webpage",
        url: canonical,
        name: meta.title,
        description: meta.description,
        inLanguage: meta.lang,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": serviceId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        url: canonical,
        name: meta.service,
        serviceType: meta.service,
        provider: { "@id": organizationId },
        areaServed,
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: canonical,
        inLanguage: meta.lang,
        mainEntity: faqEntities,
      },
    ],
  };
  const metadata = [
    `<title>${markup(meta.title)}</title>`,
    `<meta name="description" content="${markup(meta.description)}" />`,
    `<meta name="robots" content="${indexable ? "index, follow" : "noindex, nofollow"}" />`,
    `<link rel="canonical" href="${markup(canonical)}" />`,
    ...alternateLinks(origin).map(
      ([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${markup(href)}" />`,
    ),
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${markup(business.name)}" />`,
    `<meta property="og:locale" content="${ogLocale(locale)}" />`,
    ...locales
      .filter((code) => code !== locale)
      .map((code) => `<meta property="og:locale:alternate" content="${ogLocale(code)}" />`),
    `<meta property="og:title" content="${markup(meta.title)}" />`,
    `<meta property="og:description" content="${markup(meta.description)}" />`,
    `<meta property="og:url" content="${markup(canonical)}" />`,
    `<meta property="og:image" content="${markup(image)}" />`,
    `<meta property="og:image:width" content="${heroImage.width}" />`,
    `<meta property="og:image:height" content="${heroImage.height}" />`,
    `<meta property="og:image:alt" content="${markup(meta.heroAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${markup(meta.title)}" />`,
    `<meta name="twitter:description" content="${markup(meta.description)}" />`,
    `<meta name="twitter:image" content="${markup(image)}" />`,
    `<meta name="twitter:image:alt" content="${markup(meta.heroAlt)}" />`,
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`,
  ];
  if (!template.includes(metadataSlot)) throw new Error("Missing SEO metadata slot in index.html");
  return template
    .replace(/<html lang="[^"]+">/, `<html lang="${meta.lang}" dir="${meta.dir}">`)
    .replace(metadataSlot, () => metadata.join("\n    "));
}

function contentAlternates(page: ContentPage, origin: string) {
  const versions = translationsOf(page);
  if (versions.length < 2) return [];
  const fallback = versions.find((version) => version.locale === defaultLocale) ?? versions[0];
  return [
    ...versions.map((version) => [version.locale, origin + pagePath(version)]),
    ["x-default", origin + pagePath(fallback)],
  ];
}

function contentPageHtml(template: string, page: ContentPage, origin: string, indexable: boolean) {
  const { lang, dir } = localeMeta[page.locale];
  const canonical = origin + pagePath(page);
  const image = origin + page.image.path;
  const isService = page.key !== "price" && page.key !== "number";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": canonical + "#webpage",
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: lang,
        dateModified: page.updated,
        primaryImageOfPage: image,
        isPartOf: { "@id": origin + "/#website" },
        publisher: { "@id": origin + "/#organization" },
        breadcrumb: { "@id": canonical + "#breadcrumb" },
        ...(isService ? { mainEntity: { "@id": canonical + "#service" } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": canonical + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: business.name, item: origin + localePath(page.locale) },
          { "@type": "ListItem", position: 2, name: page.label, item: canonical },
        ],
      },
      ...(isService
        ? [
            {
              "@type": "Service",
              "@id": canonical + "#service",
              name: page.h1,
              serviceType: page.label,
              url: canonical,
              areaServed:
                page.key === "bardo" ? "Le Bardo" : page.key === "menzah" ? "El Menzah" : "Tunis",
              provider: { "@id": origin + "/#organization" },
            },
          ]
        : []),
      {
        "@type": "Organization",
        "@id": origin + "/#organization",
        name: business.name,
        url: origin + "/",
        logo: origin + business.logo,
      },
    ],
  };
  const metadata = [
    `<title>${markup(page.title)}</title>`,
    `<meta name="description" content="${markup(page.description)}" />`,
    `<meta name="robots" content="${indexable ? "index, follow" : "noindex, nofollow"}" />`,
    `<link rel="canonical" href="${markup(canonical)}" />`,
    ...contentAlternates(page, origin).map(
      ([code, href]) => `<link rel="alternate" hreflang="${code}" href="${markup(href)}" />`,
    ),
    '<meta property="og:type" content="article" />',
    `<meta property="og:site_name" content="${markup(business.name)}" />`,
    `<meta property="og:locale" content="${lang.replace("-", "_")}" />`,
    `<meta property="og:title" content="${markup(page.title)}" />`,
    `<meta property="og:description" content="${markup(page.description)}" />`,
    `<meta property="og:url" content="${markup(canonical)}" />`,
    `<meta property="og:image" content="${markup(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`,
  ];
  return template
    .replace(/<html lang="[^"]+">/, `<html lang="${lang}" dir="${dir}" data-content-page>`)
    .replace(metadataSlot, () => metadata.join("\n    "));
}

function sitemap(origin: string) {
  const children = [
    ...alternateLinks(origin).map(
      ([lang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${markup(href)}" />`,
    ),
    ...[heroImage, ...galleryImages].map(
      ({ path }) =>
        `    <image:image><image:loc>${markup(origin + path)}</image:loc></image:image>`,
    ),
  ].join("\n");
  const pages = locales.map(
    (code) => `  <url>\n    <loc>${markup(origin + localePath(code))}</loc>\n${children}\n  </url>`,
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...pages,
    ...contentPages.map((page) =>
      [
        "  <url>",
        `    <loc>${markup(origin + pagePath(page))}</loc>`,
        `    <lastmod>${page.updated}</lastmod>`,
        ...contentAlternates(page, origin).map(
          ([code, href]) =>
            `    <xhtml:link rel="alternate" hreflang="${code}" href="${markup(href)}" />`,
        ),
        `    <image:image><image:loc>${markup(origin + page.image.path)}</image:loc></image:image>`,
        "  </url>",
      ].join("\n"),
    ),
    "</urlset>",
    "",
  ].join("\n");
}

function llmsTxt(origin: string, phoneNumbers: readonly string[]) {
  const enabledGroups = coverageGroups.filter((group) => group.enabled);
  const areas = enabledGroups
    .map((group) => {
      const places = group.neighborhoods
        .filter((place) => place.enabled !== false)
        .map((place) => `${place.name.fr} (${place.address})`)
        .join("; ");
      return `- **${group.name.fr}** (${group.availability === "listed" ? "listed" : "confirm coverage by phone"}): ${places}`;
    })
    .join("\n");
  const services = localeContent.fr.services
    .map((service) => `- **${service.title}**: ${service.text}`)
    .join("\n");

  return [
    `# ${business.name}`,
    "",
    "> Private ambulance and patient transport service (transport sanitaire privé) in Tunis and Greater Tunis, Tunisia.",
    "",
    "## Contact",
    `- Website: ${origin}/`,
    `- Languages: French (${origin}/fr/), Arabic (${origin}/ar/), English (${origin}/en/)`,
    `- Phone: ${phoneNumbers.join(", ")}`,
    ...(business.email ? [`- Email: ${business.email}`] : []),
    "",
    "## Services",
    services,
    "",
    "## Common Patient Transport Requests",
    "- Private ambulance in Tunis & Greater Tunis (ambulance privée Tunis / Grand Tunis)",
    "- Hospital & clinic admissions, discharges, and inter-hospital transfers (transfert clinique / hôpital)",
    "- Regular medical transport for dialysis, radiotherapy, rehabilitation, and consultations",
    "- Stretcher (transport couché / brancard) or seated patient transport (semi-assis)",
    "",
    "## Service Areas in Tunis & Greater Tunis",
    areas,
    "",
    "## Pages",
    ...contentPages.map((page) => `- [${page.label}](${origin}${pagePath(page)})`),
    "",
    "## Emergency Note",
    "- For life-threatening medical emergencies in Tunisia, contact SAMU (190) or Civil Protection (198) directly.",
    "",
  ].join("\n");
}

export function seoPages(indexable: boolean): Plugin {
  let config: ResolvedConfig;
  let origin: string;
  let phones: readonly string[];
  let robots: string;
  return {
    name: "meher-seo-pages",
    configResolved(resolved) {
      config = resolved;
      origin = siteOrigin(config.env.VITE_SITE_URL);
      phones = businessPhoneNumbers(config.env.VITE_PHONE_NUMBER);
      robots = indexable
        ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
        : "User-agent: *\nDisallow: /\n";
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split("?")[0];
        if (pathname === "/robots.txt") {
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          return res.end(robots);
        }
        if (pathname === "/sitemap.xml" && indexable) {
          res.setHeader("Content-Type", "application/xml; charset=utf-8");
          return res.end(sitemap(origin));
        }
        if (pathname === "/llms.txt" && indexable) {
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          return res.end(llmsTxt(origin, phones));
        }
        if (pathname && (localeForPath(pathname) || pageForPath(pathname))) {
          req.url = "/index.html";
        }
        next();
      });
    },
    transformIndexHtml(html, context) {
      if (!context.server || !html.includes(metadataSlot)) return html;
      const pathname = new URL(context.originalUrl ?? context.path, origin).pathname;
      const contentPage = pageForPath(pathname);
      if (contentPage) {
        // Unhydrated pages are rendered by the build only. Point at the preview in development.
        return contentPageHtml(html, contentPage, origin, indexable).replace(
          appRoot,
          '<div id="root"><p>Run "npm run build" then "npm run preview" to view this static page.</p></div>',
        );
      }
      return pageHtml(html, localeForPath(pathname) ?? defaultLocale, origin, phones, indexable);
    },
    writeBundle: {
      order: "post",
      async handler(options) {
        const output = path.resolve(config.root, options.dir ?? config.build.outDir);
        const indexFile = path.join(output, "index.html");
        const template = await readFile(indexFile, "utf8");
        if (!template.includes(appRoot)) throw new Error("Missing React root in built index.html");

        const server = await createServer({
          configFile: false,
          root: config.root,
          mode: config.mode,
          envDir: config.envDir,
          envPrefix: config.envPrefix,
          cacheDir: path.join(config.cacheDir, "prerender"),
          optimizeDeps: { noDiscovery: true, include: [] },
          appType: "custom",
          server: { middlewareMode: true, hmr: false, ws: false },
        });
        try {
          const { default: App } = (await server.ssrLoadModule("/src/App.tsx")) as {
            default: ComponentType<{ initialLocale: Locale }>;
          };
          for (const locale of locales) {
            const html = pageHtml(template, locale, origin, phones, indexable);
            const body = renderToString(createElement(App, { initialLocale: locale }));
            const rendered = html.replace(appRoot, () => `<div id="root">${body}</div>`);
            const directory = path.join(output, locale);
            await mkdir(directory, { recursive: true });
            await writeFile(path.join(directory, "index.html"), rendered);
            if (locale === defaultLocale) await writeFile(indexFile, rendered);
          }
          const { default: ContentPageView } = (await server.ssrLoadModule(
            "/src/ContentPageView.tsx",
          )) as { default: ComponentType<{ page: ContentPage }> };
          for (const page of contentPages) {
            const body = renderToStaticMarkup(createElement(ContentPageView, { page }));
            const html = contentPageHtml(template, page, origin, indexable);
            const directory = path.join(output, page.locale, page.slug);
            await mkdir(directory, { recursive: true });
            await writeFile(
              path.join(directory, "index.html"),
              html.replace(appRoot, () => `<div id="root">${body}</div>`),
            );
          }
        } finally {
          await server.close();
        }
        await writeFile(path.join(output, "robots.txt"), robots);
        const sitemapFile = path.join(output, "sitemap.xml");
        const llmsFile = path.join(output, "llms.txt");
        if (indexable) {
          await writeFile(sitemapFile, sitemap(origin));
          await writeFile(llmsFile, llmsTxt(origin, phones));
        } else {
          await rm(sitemapFile, { force: true });
          await rm(llmsFile, { force: true });
        }
      },
    },
  };
}
