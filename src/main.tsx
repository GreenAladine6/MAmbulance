import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { startContentPageAnalytics } from "./analytics";
import { defaultLocale, localeMeta, locales } from "./site";
import "./index.css";

// Service and area pages are static HTML. Only the language home pages hydrate.
const isContentPage = document.documentElement.hasAttribute("data-content-page");
const container = document.getElementById("root")!;
const locale =
  locales.find((code) => localeMeta[code].lang === document.documentElement.lang) ?? defaultLocale;
const app = (
  <React.StrictMode>
    <App initialLocale={locale} />
  </React.StrictMode>
);

if (isContentPage) {
  startContentPageAnalytics();
} else if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
