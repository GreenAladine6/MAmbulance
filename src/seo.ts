import type { Locale } from "./site";

type LocaleStrings = {
  navLabel: string;
  languageLabel: string;
  call: string;
  openMenu: string;
  closeMenu: string;
  skip: string;
  nav: [string, string][];
  kicker: string;
  h1: string;
  intro: string;
  areaSummary: string;
  servicesTitle: string;
  servicesIntro: string;
  services: { title: string; text: string }[];
  whyTitle: string;
  whyText: string;
  benefits: string[];
  areasTitle: string;
  areasText: string;
  bardo: string;
  menzah: string;
  menzahUnit: string;
  coverageNote: string;
  faqTitle: string;
  faqs: [string, string][];
  contactTitle: string;
  contactText: string;
  emergencyNote: string;
  samuLabel: string;
  civilProtectionLabel: string;
};

export const localeContent = {
  fr: {
    navLabel: "Navigation principale",
    languageLabel: "Choisir la langue",
    call: "Appeler maintenant",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skip: "Aller au contenu",
    nav: [
      ["Accueil", "home"],
      ["Services", "services"],
      ["Galerie", "gallery"],
      ["À propos", "about"],
      ["Pourquoi nous choisir", "why"],
      ["Zones", "areas"],
      ["Contact", "contact"],
    ],
    kicker: "Transport sanitaire et médical privé · Tunis & Grand Tunis",
    h1: "Ambulance privée à Tunis et Grand Tunis – Transport sanitaire et médical",
    intro:
      "Besoin d’une ambulance privée ou d’un transport médical à Tunis et dans le Grand Tunis (Le Bardo, El Menzah, Ennasr, Ariana, La Soukra) ? Appelez notre équipe pour vérifier la disponibilité et le délai estimé pour un trajet urgent ou programmé (clinique, hôpital, dialyse, rééducation). Pour une urgence vitale, contactez directement le SAMU (190) ou la Protection civile (198).",
    areaSummary: "Tunis · Grand Tunis · Le Bardo · El Menzah · Ariana",
    servicesTitle: "Ambulance privée et transport médical à Tunis",
    servicesIntro:
      "Pour une demande urgente ou programmée de transport sanitaire à Tunis et dans le Grand Tunis, contactez-nous afin de vérifier la disponibilité d’une ambulance et les modalités de prise en charge.",
    services: [
      {
        title: "Transport sanitaire urgent ou programmé",
        text: "Pour une ambulance à Tunis et Grand Tunis, appelez afin de confirmer la disponibilité et le délai estimé, en position allongée (brancard) ou semi-assise.",
      },
      {
        title: "Hospitalisation et sortie d’hôpital ou clinique",
        text: "Organisation d’un transport médical entre le domicile, une clinique privée ou un hôpital à Tunis, sous réserve de disponibilité.",
      },
      {
        title: "Transfert inter-hospitalier et médical",
        text: "Contactez-nous pour organiser un transfert médicalisé ou sanitaire entre établissements de santé ou vers votre domicile.",
      },
      {
        title: "Dialyse, radiothérapie et rendez-vous médicaux",
        text: "Transport sanitaire régulier ou ponctuel pour séances de dialyse, radiothérapie, rééducation, examens et consultations médicales.",
      },
    ],
    whyTitle: "Un accompagnement attentif",
    whyText:
      "Chaque demande est différente. Contactez l’équipe pour expliquer les besoins du patient et vérifier les modalités du trajet.",
    benefits: [
      "Échange préalable sur le trajet",
      "Attention portée au confort du patient",
      "Organisation selon les besoins communiqués",
      "Disponibilité à confirmer par téléphone",
    ],
    areasTitle: "Ambulance au Bardo et à El Menzah, Tunis",
    areasText:
      "Le service dessert Tunis, Le Bardo et les secteurs d’El Menzah 1 à 9. Contactez-nous pour confirmer la prise en charge de votre adresse et les disponibilités.",
    bardo: "Le Bardo",
    menzah: "El Menzah",
    menzahUnit: "El Menzah",
    coverageNote: "La disponibilité et les modalités de transport se confirment par téléphone.",
    faqTitle: "Questions fréquentes",
    faqs: [
      [
        "Comment réserver une ambulance privée à Tunis ou dans le Grand Tunis ?",
        "Appelez Meher Ambulance pour décrire le trajet, l’état du patient (transport couché sur brancard ou semi-assis) et vérifier la disponibilité immédiate ou programmée.",
      ],
      [
        "Quelles zones du Grand Tunis desservez-vous (Le Bardo, El Menzah, Ariana) ?",
        "Le service mentionne Le Bardo et El Menzah 1 à 9, ainsi que des secteurs de référence à Ennasr, Ariana, La Soukra et Mnihla. Appelez pour confirmer votre adresse.",
      ],
      [
        "Puis-je organiser un transfert vers un hôpital ou une clinique privée à Tunis ?",
        "Oui, contactez l’équipe pour organiser une entrée ou sortie d’hospitalisation, ou un transfert médical entre cliniques et hôpitaux.",
      ],
      [
        "Proposez-vous le transport sanitaire pour dialyse, radiothérapie ou rééducation ?",
        "Appelez pour vérifier les possibilités de planification régulière ou ponctuelle pour vos séances de dialyse, radiothérapie, rééducation ou consultations.",
      ],
      [
        "Proposez-vous un service d’ambulance en urgence à Tunis ?",
        "Pour une demande urgente de transport sanitaire, appelez afin de vérifier la disponibilité et le délai estimé. En cas d’urgence vitale, contactez le SAMU au 190 ou la Protection civile au 198.",
      ],
    ],
    contactTitle: "Contacter Meher Ambulance à Tunis",
    contactText: "Appelez pour décrire votre besoin et vérifier la disponibilité d’une ambulance privée ainsi que le délai estimé.",
    emergencyNote: "En cas d’urgence vitale, contactez directement les services publics de secours :",
    samuLabel: "SAMU",
    civilProtectionLabel: "Protection civile",
  },
  ar: {
    navLabel: "التنقل الرئيسي",
    languageLabel: "اختيار اللغة",
    call: "اتصل الآن",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    skip: "الانتقال إلى المحتوى",
    nav: [
      ["الرئيسية", "home"],
      ["الخدمات", "services"],
      ["المعرض", "gallery"],
      ["من نحن", "about"],
      ["لماذا نحن", "why"],
      ["المناطق", "areas"],
      ["اتصل بنا", "contact"],
    ],
    kicker: "نقل صحي وطبي خاص · تونس الكبرى",
    h1: "إسعاف خاص في تونس الكبرى – خدمات النقل الصحي والطبي",
    intro:
      "هل تحتاجون إلى سيارة إسعاف خاصة أو نقل طبي في تونس الكبرى (باردو، المنزه، النصر، أريانة، سكرة)؟ اتصلوا بفريقنا للتحقق من التوفر والمدة التقديرية للرحلات العاجلة أو المبرمجة (المستشفيات، المصحات، غسيل الكلى). في الحالات الطبية المهددة للحياة، اتصلوا مباشرة بالإسعاف الطبي (190) أو الحماية المدنية (198).",
    areaSummary: "تونس · تونس الكبرى · باردو · المنزه · أريانة",
    servicesTitle: "سيارة إسعاف خاصة ونقل طبي في تونس",
    servicesIntro: "للطلبات العاجلة أو المبرمجة للنقل الصحي في تونس الكبرى، اتصلوا للتحقق من توفر سيارة إسعاف وتفاصيل التكفل بالمريض.",
    services: [
      {
        title: "نقل صحي عاجل أو مبرمج",
        text: "لطلب سيارة إسعاف في تونس الكبرى، اتصلوا للتحقق من التوفر والمدة التقديرية، سواء للنقل مستلقياً على نقالة أو جالساً.",
      },
      {
        title: "الدخول والخروج من المصحة أو المستشفى",
        text: "تنظيم النقل الطبي بين المنزل والمصحة الخاصة أو المستشفى في تونس الكبرى، حسب التوفر.",
      },
      { title: "تحويل طبي بين المؤسسات الصحية", text: "اتصلوا بنا لمناقشة التحويل الطبي بين المستشفيات والمصحات أو إلى المنزل." },
      { title: "غسيل الكلى، العلاج الإشعاعي والمواعيد الطبية", text: "نقل صحي منتظم أو مبرمج لحصص غسيل الكلى، العلاج الإشعاعي، إعادة التأهيل والفحوصات." },
    ],
    whyTitle: "مرافقة تراعي احتياجاتكم",
    whyText: "لكل طلب خصوصيته. اتصلوا بالفريق لشرح احتياجات المريض والتحقق من تفاصيل الرحلة.",
    benefits: [
      "مناقشة الرحلة مسبقاً",
      "الاهتمام براحة المريض",
      "تنظيم النقل حسب الاحتياجات الموضحة",
      "تأكيد التوفر عبر الهاتف",
    ],
    areasTitle: "إسعاف خاص بالباردو والمنزه في تونس",
    areasText:
      "تشمل المناطق المذكورة تونس والباردو وأحياء المنزه من 1 إلى 9. اتصلوا لتأكيد إمكانية التكفل بعنوانكم والتوفر.",
    bardo: "الباردو",
    menzah: "المنزه",
    menzahUnit: "المنزه",
    coverageNote: "يتم تأكيد التوفر وظروف النقل عبر الهاتف.",
    faqTitle: "أسئلة شائعة",
    faqs: [
      [
        "كيف أطلب سيارة إسعاف خاصة في تونس؟",
        "اتصلوا بالخدمة واشرحوا مسار الرحلة واحتياجات المريض للتحقق من التوفر.",
      ],
      [
        "هل تشمل الخدمة الباردو والمنزه؟",
        "تذكر الصفحة الباردو وأحياء المنزه من 1 إلى 9. اتصلوا لتأكيد العنوان والتوفر.",
      ],
      [
        "هل يمكن النقل إلى مستشفى أو مصحة؟",
        "اتصلوا بالفريق لمناقشة النقل إلى المؤسسة الصحية المطلوبة.",
      ],
      ["هل يمكن حجز النقل مسبقاً؟", "اتصلوا للتحقق من إمكانية التخطيط المسبق."],
      ["هل توفرون سيارة إسعاف بشكل عاجل في تونس؟", "للطلبات العاجلة للنقل الصحي، اتصلوا للتحقق من التوفر والمدة التقديرية. في الحالات المهددة للحياة، اتصلوا بالإسعاف الطبي على 190 أو الحماية المدنية على 198."],
    ],
    contactTitle: "اتصلوا بمهر للإسعاف في تونس",
    contactText: "اتصلوا لشرح احتياجكم والتحقق من توفر سيارة إسعاف والمدة التقديرية.",
    emergencyNote: "في الحالات الطبية المهددة للحياة، اتصلوا مباشرة بخدمات النجدة العمومية:",
    samuLabel: "الإسعاف الطبي SAMU",
    civilProtectionLabel: "الحماية المدنية",
  },
  en: {
    navLabel: "Main navigation",
    languageLabel: "Choose language",
    call: "Call now",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    nav: [
      ["Home", "home"],
      ["Services", "services"],
      ["Gallery", "gallery"],
      ["About", "about"],
      ["Why choose us", "why"],
      ["Areas", "areas"],
      ["Contact", "contact"],
    ],
    kicker: "Private medical & patient transport · Tunis & Greater Tunis",
    h1: "Private Ambulance in Tunis & Greater Tunis – Medical & Patient Transport",
    intro:
      "Need a private ambulance or medical transport in Tunis and Greater Tunis (Le Bardo, El Menzah, Ennasr, Ariana, La Soukra)? Call our team to check availability and estimated response time for urgent or scheduled transfers (clinics, hospitals, dialysis, rehabilitation). For a life-threatening emergency, call SAMU (190) or Civil Protection (198) directly.",
    areaSummary: "Tunis · Greater Tunis · Le Bardo · El Menzah · Ariana",
    servicesTitle: "Private ambulance and medical transport in Tunis",
    servicesIntro:
      "For urgent or scheduled patient transport in Tunis and Greater Tunis, call to confirm private ambulance availability and transport arrangements.",
    services: [
      {
        title: "Urgent or scheduled patient transport",
        text: "For a private ambulance in Tunis and Greater Tunis, call to confirm availability and estimated wait for stretcher or seated medical transport.",
      },
      {
        title: "Hospital & clinic admission or discharge",
        text: "Arrange medical transport between home, a private clinic or a hospital in Tunis, subject to availability.",
      },
      {
        title: "Inter-hospital medical transfers",
        text: "Contact us to arrange a medical transfer between healthcare facilities or back home.",
      },
      {
        title: "Dialysis, radiotherapy & medical appointments",
        text: "Regular or one-off patient transport for dialysis sessions, radiotherapy, rehabilitation and scheduled consultations.",
      },
    ],
    whyTitle: "Attentive support",
    whyText:
      "Every request is different. Contact the team to explain the patient's needs and confirm journey arrangements.",
    benefits: [
      "Discuss the journey in advance",
      "Attention to patient comfort",
      "Planning around the stated needs",
      "Availability confirmed by phone",
    ],
    areasTitle: "Ambulance in Le Bardo and El Menzah, Tunis",
    areasText:
      "The listed areas are Tunis, Le Bardo and El Menzah districts 1 to 9. Contact us to confirm your address and availability.",
    bardo: "Le Bardo",
    menzah: "El Menzah",
    menzahUnit: "El Menzah",
    coverageNote: "Availability and transport arrangements are confirmed by phone.",
    faqTitle: "Frequently asked questions",
    faqs: [
      [
        "How can I book a private ambulance in Tunis?",
        "Call the service to describe the journey and patient needs and check availability.",
      ],
      [
        "Does the service cover Le Bardo and El Menzah?",
        "The listed areas include Le Bardo and El Menzah districts 1 to 9. Call to confirm your address and availability.",
      ],
      [
        "Can I arrange transport to a hospital or clinic?",
        "Contact the team to discuss transport to your chosen health facility.",
      ],
      ["Can I arrange transport in advance?", "Call to check scheduling options."],
      ["Can I request an ambulance urgently in Tunis?", "For urgent patient transport, call to check availability and the estimated wait. For a life-threatening emergency, call SAMU on 190 or Civil Protection on 198."],
    ],
    contactTitle: "Contact Meher Ambulance in Tunis",
    contactText: "Call to explain your needs and check private ambulance availability and the estimated wait.",
    emergencyNote: "For a life-threatening medical emergency, contact public emergency services directly:",
    samuLabel: "SAMU",
    civilProtectionLabel: "Civil Protection",
  },
} satisfies Record<Locale, LocaleStrings>;
