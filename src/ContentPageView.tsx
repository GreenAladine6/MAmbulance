import { business as BUSINESS, businessPhoneNumbers } from "./business";
import { pagePath, pagesFor, translationsOf, type ContentPage } from "./pages";
import { localeContent } from "./seo";
import { localeMeta, localePath, type Locale } from "./site";

const copy: Record<Locale, { faq: string; related: string; contact: string; whatsapp: string }> = {
  fr: {
    faq: "Questions fréquentes",
    related: "À lire aussi",
    contact: "Décrivez votre trajet par téléphone pour connaître la disponibilité et le délai estimé.",
    whatsapp: "Écrire sur WhatsApp",
  },
  ar: {
    faq: "أسئلة شائعة",
    related: "اقرؤوا أيضاً",
    contact: "اتصلوا واشرحوا الرحلة لمعرفة التوفر والمدة التقديرية.",
    whatsapp: "تواصلوا عبر واتساب",
  },
  en: {
    faq: "Frequently asked questions",
    related: "Related pages",
    contact: "Call to describe the journey and check availability and the estimated wait.",
    whatsapp: "Message on WhatsApp",
  },
};

const display = (number: string) =>
  number.replace(/^\+216(\d{2})(\d{3})(\d{3})$/, "+216 $1 $2 $3");

/** Fully static page: rendered to HTML at build time and never hydrated. */
export default function ContentPageView({ page }: { page: ContentPage }) {
  const { locale } = page;
  const c = localeContent[locale];
  const text = copy[locale];
  const phones = businessPhoneNumbers(import.meta.env.VITE_PHONE_NUMBER);
  const home = localePath(locale);
  const languages = translationsOf(page).filter((other) => other.locale !== locale);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background pb-24 text-foreground sm:pb-0" dir={localeMeta[locale].dir}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:p-3">
        {c.skip}
      </a>
      <header className="sticky top-0 z-50 border-b border-foreground/5 bg-background/95">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
          <a href={home} className="shrink-0" aria-label={`${BUSINESS.name} — ${c.nav[0][0]}`}>
            <img src="/meher/logo.webp" alt={BUSINESS.name} width="640" height="164" className="h-11 w-auto md:h-14" />
          </a>
          <div className="flex items-center gap-3">
            {languages.map((other) => (
              <a key={other.locale} href={pagePath(other)} hrefLang={other.locale} lang={other.locale} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-muted-foreground hover:text-primary">
                {other.locale === "ar" ? "العربية" : other.locale === "fr" ? "Français" : "English"}
              </a>
            ))}
            <a href={`tel:${phones[0]}`} data-cta="header_call" className="hidden min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:inline-flex">
              <bdi dir="ltr">{display(phones[0])}</bdi>
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-12">
        <nav aria-label={c.navLabel} className="text-sm text-muted-foreground">
          <a href={home} className="underline underline-offset-4 hover:text-primary">{c.nav[0][0]}</a>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page">{page.label}</span>
        </nav>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{page.h1}</h1>
            <p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">{page.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {phones.map((number, index) => (
                <a key={number} href={`tel:${number}`} data-cta="page_call" className={`inline-flex min-h-12 items-center rounded-lg px-5 font-semibold ${index === 0 ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-primary text-primary hover:bg-primary-muted"}`}>
                  <bdi dir="ltr">{display(number)}</bdi>
                </a>
              ))}
            </div>
          </div>
          <img src={page.image.path} alt={page.image.alt} width={page.image.width} height={page.image.height} fetchPriority="high" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>

        <div className="mt-12 max-w-3xl space-y-12">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{section.heading}</h2>
              {section.items && (
                <ul className="mt-5 list-disc space-y-3 ps-6 leading-7 marker:text-primary">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-pretty leading-7">{paragraph}</p>
              ))}
            </section>
          ))}

          <section id="faq">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{text.faq}</h2>
            <dl className="mt-2 divide-y divide-border">
              {page.faqs.map(([question, answer]) => (
                <div key={question} className="py-5">
                  <dt className="font-semibold">{question}</dt>
                  <dd className="mt-2 leading-7 text-muted-foreground">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section id="contact" className="mt-12 rounded-2xl bg-zinc-900 p-6 text-zinc-50 sm:p-9">
          <h2 className="text-2xl font-semibold">{c.contactTitle}</h2>
          <p className="mt-3 leading-7 text-zinc-300">{text.contact}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${phones[0]}`} data-cta="contact_call" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold sm:px-5 sm:text-base text-primary-foreground hover:bg-primary/90">
              {c.call} <bdi dir="ltr" className="whitespace-nowrap">{display(phones[0])}</bdi>
            </a>
            <a href={`https://wa.me/${phones[0].replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-5 font-semibold hover:bg-white/10">
              {text.whatsapp}
            </a>
          </div>
          <p className="mt-6 text-sm leading-6 text-zinc-300">
            {c.emergencyNote}{" "}
            <a href="tel:190" className="font-semibold text-white underline">{c.samuLabel} <bdi dir="ltr">190</bdi></a>
            {" · "}
            <a href="tel:198" className="font-semibold text-white underline">{c.civilProtectionLabel} <bdi dir="ltr">198</bdi></a>
          </p>
        </section>

        <nav aria-label={text.related} className="mt-12">
          <h2 className="text-xl font-semibold">{text.related}</h2>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {pagesFor(locale).filter((other) => other !== page).map((other) => (
              <li key={other.slug} className="border-b border-border">
                <a href={pagePath(other)} className="flex min-h-12 items-center font-medium text-primary hover:underline">{other.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="border-t border-foreground/10 px-5 py-8 text-center text-xs text-muted-foreground">
        <p>© 2026 {BUSINESS.name}. {c.areaSummary}</p>
        {BUSINESS.email && (
          <a href={`mailto:${BUSINESS.email}`} className="mt-2 inline-block hover:text-foreground">{BUSINESS.email}</a>
        )}
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white p-3 sm:hidden">
        <a href={`tel:${phones[0]}`} data-cta="sticky_call" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground">
          {c.call} <bdi dir="ltr" className="whitespace-nowrap">{display(phones[0])}</bdi>
        </a>
      </div>
    </div>
  );
}
