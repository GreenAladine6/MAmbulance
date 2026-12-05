import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { defaultLocale, localeMeta, locales } from "./site";
import "./index.css";

const container = document.getElementById("root")!;
const locale =
  locales.find((code) => localeMeta[code].lang === document.documentElement.lang) ?? defaultLocale;
const app = (
  <React.StrictMode>
    <App initialLocale={locale} />
  </React.StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
