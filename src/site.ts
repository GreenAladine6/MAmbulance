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
    title: "Meher Ambulance | Ambulance privée Tunis & Grand Tunis – Transport médical",
    description:
      "Ambulance privée et transport sanitaire à Tunis et Grand Tunis (Le Bardo, El Menzah, Ennasr, Ariana, La Soukra). Transfert clinique, hôpital, dialyse et rendez-vous médicaux.",
    service: "Ambulance privée et transport sanitaire à Tunis et Grand Tunis",
    heroAlt: "Ambulance de Meher Ambulance à Tunis",
  },
  ar: {
    lang: "ar-TN",
    dir: "rtl",
    title: "مهر للإسعاف | إسعاف خاص في تونس الكبرى – النقل الصحي والطبي",
    description:
      "سيارة إسعاف خاصة ونقل صحي وطبي في تونس الكبرى (باردو، المنزه، النصر، أريانة، سكرة). تحويل بين المصحات والمستشفيات، غسيل الكلى والمواعيد الطبية.",
    service: "إسعاف خاص ونقل صحي وطبي في تونس الكبرى",
    heroAlt: "سيارة إسعاف تابعة لمهر للإسعاف في تونس",
  },
  en: {
    lang: "en-TN",
    dir: "ltr",
    title: "Meher Ambulance | Private Ambulance Tunis & Greater Tunis – Medical Transport",
    description:
      "Private ambulance and medical patient transport in Tunis and Greater Tunis (Le Bardo, El Menzah, Ennasr, Ariana, La Soukra). Clinic, hospital transfers, dialysis and medical appointments.",
    service: "Private ambulance and medical transport in Tunis and Greater Tunis",
    heroAlt: "Meher Ambulance vehicle in Tunis",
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
