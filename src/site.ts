export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale = "fr";
export const defaultSiteUrl = "https://www.ambulancemeher.tn";

export const localePath = (locale: Locale) => `/${locale}/`;

export const heroImage = {
  path: "/meher/ambulance-hero.webp",
  width: 1672,
  height: 941,
};

export const galleryImages = [
  {
    path: "/meher/ambulance-front.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Ambulance Meher vue avant",
      en: "Meher ambulance, front view",
      ar: "سيارة مهر للإسعاف من الأمام",
    },
  },
  {
    path: "/meher/ambulance-side.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Ambulance Meher vue latérale",
      en: "Meher ambulance, side view",
      ar: "سيارة مهر للإسعاف من الجانب",
    },
  },
  {
    path: "/meher/ambulance-rear.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Arrière de l’ambulance Meher",
      en: "Rear of the Meher ambulance",
      ar: "مؤخرة سيارة مهر للإسعاف",
    },
  },
  {
    path: "/meher/ambulance-other-side.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Véhicule sanitaire Meher",
      en: "Meher patient transport vehicle",
      ar: "سيارة مهر للنقل الصحي",
    },
  },
  {
    path: "/meher/interior.webp",
    width: 1448,
    height: 1086,
    alt: {
      fr: "Intérieur de l’ambulance Meher",
      en: "Interior of the Meher ambulance",
      ar: "داخل سيارة مهر للإسعاف",
    },
  },
  {
    path: "/meher/interior-one.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Équipement intérieur de l’ambulance",
      en: "Ambulance interior equipment",
      ar: "تجهيزات سيارة الإسعاف من الداخل",
    },
  },
  {
    path: "/meher/interior-two.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Espace de soins de l’ambulance Meher",
      en: "Care area inside the Meher ambulance",
      ar: "مساحة الرعاية داخل سيارة مهر",
    },
  },
  {
    path: "/meher/interior-three.webp",
    width: 1254,
    height: 1254,
    alt: {
      fr: "Aménagement intérieur du véhicule sanitaire",
      en: "Patient transport vehicle interior",
      ar: "التجهيز الداخلي لسيارة النقل الصحي",
    },
  },
] as const;

export const localeMeta = {
  fr: {
    lang: "fr-TN",
    dir: "ltr",
    title: "Meher Ambulance | Ambulance privée à Tunis – Transport sanitaire",
    description:
      "Meher Ambulance propose le transport sanitaire à Tunis, au Bardo et à El Menzah. Appelez pour décrire le trajet et confirmer la disponibilité.",
    service: "Transport sanitaire privé à Tunis",
    heroAlt: "Ambulance de Meher Ambulance",
  },
  ar: {
    lang: "ar-TN",
    dir: "rtl",
    title: "مهر للإسعاف | سيارة إسعاف خاصة في تونس والنقل الصحي",
    description:
      "توفر مهر للإسعاف خدمات النقل الصحي في تونس والباردو والمنزه. اتصلوا لشرح الرحلة والتحقق من التوفر.",
    service: "النقل الصحي الخاص في تونس",
    heroAlt: "سيارة إسعاف تابعة لمهر للإسعاف",
  },
  en: {
    lang: "en-TN",
    dir: "ltr",
    title: "Meher Ambulance | Private Ambulance and Patient Transport in Tunis",
    description:
      "Meher Ambulance provides patient transport in Tunis, Le Bardo and El Menzah. Call to discuss the journey and confirm availability.",
    service: "Private patient transport in Tunis",
    heroAlt: "Meher Ambulance vehicle",
  },
} as const;

export function localeForPath(pathname: string): Locale | undefined {
  return locales.find(
    (locale) =>
      pathname === localePath(locale) ||
      pathname === `/${locale}` ||
      pathname === `${localePath(locale)}index.html` ||
      pathname === `${localePath(locale)}index.html/`,
  );
}
