import type { Locale } from "./site";

/**
 * Standalone service, area and information pages. Each one is prerendered to
 * /<locale>/<slug>/ and added to the sitemap by scripts/seo-pages.ts.
 *
 * Only publish facts the business has confirmed: no opening hours, prices,
 * response times, on-board staff or credentials are stated here on purpose.
 * When adding a page, also add its slug to the redirect in vercel.json.
 */
export type ContentPage = {
  /** Pages sharing a key are translations of each other (hreflang). */
  key: "transfer" | "dialysis" | "discharge" | "bardo" | "menzah" | "price" | "number";
  locale: Locale;
  slug: string;
  updated: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  image: { path: string; width: number; height: number; alt: string };
  sections: { heading: string; paragraphs?: string[]; items?: string[] }[];
  faqs: [string, string][];
};

const updated = "2026-12-24";
const image = (file: string, alt: string, width = 1254, height = 1254) => ({
  path: `/meher/${file}.webp`,
  width,
  height,
  alt,
});

export const contentPages: ContentPage[] = [
  {
    key: "transfer",
    locale: "fr",
    slug: "transfert-inter-hospitalier",
    updated,
    label: "Transfert entre hôpitaux et cliniques",
    title: "Transfert inter-hospitalier à Tunis en ambulance | Meher Ambulance",
    description:
      "Transfert d’un patient entre hôpital et clinique à Tunis : étapes, documents à préparer et informations à donner. Appelez Meher Ambulance au 94 000 009.",
    h1: "Transfert inter-hospitalier et entre cliniques à Tunis",
    intro:
      "Un patient hospitalisé doit rejoindre un autre établissement pour un examen, une opération ou un service spécialisé ? Meher Ambulance organise le trajet en ambulance privée à Tunis et dans le Grand Tunis, après échange avec la famille ou l’établissement.",
    image: image("ambulance-side", "Ambulance Meher pour le transfert de patients entre établissements à Tunis"),
    sections: [
      {
        heading: "Avant le transfert : les accords à obtenir",
        paragraphs: [
          "Un transfert se prépare d’abord entre les deux équipes médicales. L’ambulance n’intervient utilement que lorsque la place du patient est réservée à l’arrivée.",
        ],
        items: [
          "L’accord du médecin qui suit le patient dans l’établissement de départ.",
          "La confirmation d’une place et du nom du service dans l’établissement d’arrivée.",
          "L’avis du médecin sur la position du patient et la surveillance nécessaire pendant le trajet.",
          "L’heure de sortie prévue, pour éviter une attente inutile sur un brancard.",
        ],
      },
      {
        heading: "Les informations à nous donner au téléphone",
        items: [
          "Les deux adresses, avec le service, l’étage et l’accès par ascenseur ou escalier.",
          "L’état du patient : conscient ou non, allongé ou semi-assis, poids approximatif.",
          "Les besoins signalés par le médecin : oxygène, perfusion, surveillance ou accompagnement médical.",
          "Le nom et le numéro de la personne à contacter au départ et à l’arrivée.",
        ],
        paragraphs: [
          "Ces éléments permettent de vérifier que le véhicule disponible convient. Si l’état du patient exige une réanimation mobile, l’équipe médicale doit le préciser avant toute réservation.",
        ],
      },
      {
        heading: "Les documents à garder avec le patient",
        items: [
          "La lettre de liaison ou le compte rendu du médecin.",
          "Les derniers résultats d’analyses et d’imagerie (scanner, IRM, radio).",
          "L’ordonnance en cours et la liste des allergies.",
          "La pièce d’identité et la carte de soins ou la prise en charge.",
        ],
      },
    ],
    faqs: [
      [
        "Qui demande le transfert : la famille ou l’hôpital ?",
        "Les deux peuvent nous appeler. Dans tous les cas, l’accord du médecin et la confirmation de l’établissement d’arrivée sont nécessaires avant le départ.",
      ],
      [
        "Un proche peut-il accompagner le patient ?",
        "Posez la question lors de l’appel. La réponse dépend du véhicule, de l’état du patient et de la place disponible.",
      ],
      [
        "Peut-on organiser un transfert vers une autre ville ?",
        "Appelez avec les deux adresses et la date souhaitée : l’équipe vous dira si le trajet est possible et dans quelles conditions.",
      ],
    ],
  },
  {
    key: "dialysis",
    locale: "fr",
    slug: "transport-dialyse-tunis",
    updated,
    label: "Dialyse et rendez-vous médicaux",
    title: "Transport dialyse et rendez-vous médicaux à Tunis | Meher Ambulance",
    description:
      "Transport programmé pour dialyse, radiothérapie, rééducation ou consultation à Tunis. Comment planifier des trajets réguliers avec Meher Ambulance.",
    h1: "Transport pour dialyse, radiothérapie et rendez-vous médicaux à Tunis",
    intro:
      "Certains soins reviennent plusieurs fois par semaine et la voiture familiale ne suffit pas toujours. Vous pouvez nous appeler pour planifier un aller simple, un aller-retour ou une série de trajets depuis votre domicile.",
    image: image("interior-two", "Espace patient à l’intérieur de l’ambulance Meher"),
    sections: [
      {
        heading: "Pour quels soins demander un transport ?",
        items: [
          "Séances d’hémodialyse, avec des horaires fixes chaque semaine.",
          "Radiothérapie et chimiothérapie, sur plusieurs jours ou semaines.",
          "Rééducation après une opération, une fracture ou un AVC.",
          "Scanner, IRM, analyses ou consultation pour une personne alitée ou à mobilité réduite.",
        ],
      },
      {
        heading: "Planifier des trajets réguliers",
        paragraphs: [
          "Préparez le calendrier complet avant d’appeler. Il est plus simple de vérifier la disponibilité pour toute la série que séance par séance.",
        ],
        items: [
          "Les jours, l’heure d’arrivée demandée par le centre et la durée habituelle de la séance.",
          "L’adresse exacte du domicile et du centre de soins.",
          "La capacité du patient à marcher, à s’asseoir ou à monter des marches.",
          "Le besoin éventuel d’un fauteuil roulant ou d’un brancard.",
        ],
      },
      {
        heading: "Le retour après une séance",
        paragraphs: [
          "La fatigue et les baisses de tension sont fréquentes après une dialyse. Prévoyez une marge avant le retour, et signalez au personnel du centre tout malaise, saignement ou essoufflement avant de quitter les lieux.",
          "Certains patients viennent en position assise et repartent allongés. Dites-le lors de la réservation si cela arrive souvent.",
        ],
      },
      {
        heading: "Prise en charge par la CNAM",
        paragraphs: [
          "Le régime tunisien d’assurance maladie prévoit la prise en charge de frais de transport sanitaire lorsque l’état de santé le justifie. Les conditions dépendent de votre filière et de votre dossier : demandez à votre médecin une ordonnance et vérifiez les démarches auprès de votre centre CNAM avant le premier trajet.",
        ],
      },
    ],
    faqs: [
      [
        "Peut-on réserver le même horaire chaque semaine ?",
        "Appelez avec les jours et les heures de séance. L’équipe vérifie la disponibilité et vous confirme les trajets possibles.",
      ],
      [
        "Faut-il une ambulance si le patient peut s’asseoir ?",
        "Pas toujours. Si le patient voyage assis sans surveillance, un autre moyen de transport peut suffire. En cas de doute, demandez l’avis du médecin.",
      ],
      [
        "Combien de temps à l’avance faut-il appeler ?",
        "Dès que vous connaissez les dates. Un appel anticipé laisse plus de choix d’horaires, surtout tôt le matin.",
      ],
    ],
  },
  {
    key: "discharge",
    locale: "fr",
    slug: "sortie-hopital-retour-domicile",
    updated,
    label: "Sortie d’hôpital et retour à domicile",
    title: "Sortie d’hôpital : retour à domicile en ambulance à Tunis | Meher",
    description:
      "Ramener un proche chez lui après une hospitalisation à Tunis : préparation du logement, documents et accès. Meher Ambulance, 94 000 009.",
    h1: "Sortie d’hôpital et retour à domicile en ambulance à Tunis",
    intro:
      "Après une opération ou une longue hospitalisation, monter dans une voiture peut être douloureux ou impossible. Meher Ambulance organise le retour à domicile en position allongée ou semi-assise, depuis un hôpital ou une clinique de Tunis.",
    image: image("interior-one", "Équipement intérieur de l’ambulance Meher"),
    sections: [
      {
        heading: "Quand choisir l’ambulance plutôt que la voiture ?",
        items: [
          "Le patient doit rester allongé, par exemple après une chirurgie de la hanche ou du dos.",
          "Il ne peut pas marcher ni se transférer seul d’un lit à un siège.",
          "Le logement est à l’étage et le portage est nécessaire.",
          "Le médecin demande une surveillance pendant le trajet.",
        ],
      },
      {
        heading: "Préparer le logement avant le départ",
        items: [
          "Dégager le passage entre la porte d’entrée et le lit.",
          "Mesurer les virages de l’escalier et vérifier que l’ascenseur fonctionne.",
          "Installer le lit, les oreillers et, si besoin, le matériel médical avant l’arrivée.",
          "Prévoir une personne sur place pour ouvrir et recevoir les consignes.",
        ],
        paragraphs: [
          "Signalez-nous l’étage et l’absence d’ascenseur dès l’appel : cela change le nombre de personnes nécessaires pour porter le patient.",
        ],
      },
      {
        heading: "Ce qu’il faut récupérer avant de quitter l’établissement",
        items: [
          "Le compte rendu d’hospitalisation et l’ordonnance de sortie.",
          "Les dates des pansements, des contrôles et du retrait des fils.",
          "Les signes qui doivent vous faire rappeler le médecin.",
          "Les médicaments à prendre le jour même, pour éviter une rupture le soir ou le week-end.",
        ],
      },
      {
        heading: "Choisir la bonne heure",
        paragraphs: [
          "Les formalités de sortie prennent souvent plus de temps que prévu. Attendez que la facturation et les papiers soient prêts avant de fixer l’heure de départ, puis appelez-nous pour confirmer la disponibilité.",
        ],
      },
    ],
    faqs: [
      [
        "Pouvez-vous monter le patient à l’étage ?",
        "Indiquez l’étage, la largeur de l’escalier et le poids approximatif du patient lors de l’appel. L’équipe vous dira ce qui est possible.",
      ],
      [
        "Organisez-vous aussi l’entrée à l’hôpital ?",
        "Oui, le trajet peut se faire dans les deux sens : du domicile vers l’établissement pour une admission prévue, ou le retour après la sortie.",
      ],
      [
        "Que faire si l’état du patient s’aggrave à la maison ?",
        "En cas de perte de connaissance, de difficulté à respirer, de douleur dans la poitrine ou de saignement important, appelez le SAMU au 190.",
      ],
    ],
  },
  {
    key: "bardo",
    locale: "fr",
    slug: "ambulance-le-bardo",
    updated,
    label: "Ambulance au Bardo",
    title: "Ambulance privée Le Bardo – Ksar Saïd, Khaznadar | Meher Ambulance",
    description:
      "Ambulance privée au Bardo, Ksar Saïd, Khaznadar et Bouchoucha : transport vers La Rabta, Bab Saadoun ou une clinique de Tunis. Appelez le 94 000 009.",
    h1: "Ambulance privée au Bardo",
    intro:
      "Meher Ambulance dessert Le Bardo et ses quartiers pour les transports urgents non vitaux et les trajets programmés vers les hôpitaux et cliniques de Tunis. Donnez-nous votre adresse par téléphone pour confirmer la disponibilité et le délai estimé.",
    image: image("ambulance-front", "Ambulance Meher vue de face, transport sanitaire au Bardo"),
    sections: [
      {
        heading: "Les quartiers du Bardo",
        paragraphs: [
          "Le Bardo Nord, Le Bardo Sud, Ksar Saïd, Ksar Saïd II, Khaznadar, Bouchoucha, El Hadika, Bonne Résidence, El Fath, El Bassatine, Es-Saâda, Ksar El Bortal et Ibn Sina.",
          "Pour gagner du temps, indiquez un repère connu : station de métro, école, mosquée, pharmacie ou musée du Bardo. Envoyer la position par WhatsApp aide aussi beaucoup dans les petites rues.",
        ],
      },
      {
        heading: "Établissements de santé proches",
        items: [
          "Hôpital La Rabta, à l’est du Bardo.",
          "Hôpital d’enfants Béchir Hamza, à Bab Saadoun.",
          "Hôpital Charles Nicolle, boulevard du 9 Avril.",
          "Institut Salah Azaïez, à Bab Saadoun, pour la cancérologie et la radiothérapie.",
          "Institut Mohamed Kassab, à Ksar Saïd, pour l’orthopédie et la rééducation.",
        ],
        paragraphs: [
          "Ces noms sont donnés comme repères. Meher Ambulance est un service privé, indépendant de ces établissements.",
        ],
      },
      {
        heading: "Trajets souvent demandés",
        items: [
          "Domicile vers un service hospitalier pour une admission prévue.",
          "Retour à la maison après une opération.",
          "Aller-retour pour une séance de dialyse, de radiothérapie ou de rééducation.",
          "Transfert d’un hôpital vers une clinique privée.",
        ],
      },
    ],
    faqs: [
      [
        "En combien de temps l’ambulance arrive-t-elle au Bardo ?",
        "Le délai dépend du véhicule disponible, de votre adresse et de la circulation. L’équipe vous donne une estimation pendant l’appel.",
      ],
      [
        "Intervenez-vous à Ksar Saïd et Khaznadar ?",
        "Oui, ces secteurs font partie de la zone du Bardo. Confirmez votre adresse exacte par téléphone.",
      ],
      [
        "Qui appeler pour une urgence vitale au Bardo ?",
        "Le SAMU au 190 ou la Protection civile au 198. N’attendez pas une ambulance privée si la vie du patient est en danger.",
      ],
    ],
  },
  {
    key: "menzah",
    locale: "fr",
    slug: "ambulance-el-menzah",
    updated,
    label: "Ambulance à El Menzah",
    title: "Ambulance privée El Menzah 1 à 9 – Tunis | Meher Ambulance",
    description:
      "Ambulance privée à El Menzah 1 à 9 : consultation, hospitalisation, sortie de clinique ou transfert. Vérifiez la disponibilité au 94 000 009.",
    h1: "Ambulance privée à El Menzah",
    intro:
      "Meher Ambulance organise des transports sanitaires depuis El Menzah 1 à El Menzah 9 : consultation, hospitalisation, sortie de clinique ou transfert. Appelez avec votre adresse pour vérifier la disponibilité.",
    image: image("ambulance-other-side", "Véhicule Meher Ambulance pour El Menzah, Tunis"),
    sections: [
      {
        heading: "Bien préciser votre adresse à El Menzah",
        paragraphs: [
          "Les neuf quartiers d’El Menzah sont partagés entre deux gouvernorats : El Menzah 1, 2, 3, 4 et 9 du côté de Tunis, El Menzah 5, 6, 7 et 8 du côté de l’Ariana. Donnez toujours le numéro du quartier avec le nom de la rue, car des rues proches peuvent se trouver dans deux quartiers différents.",
        ],
        items: [
          "Le nom de la résidence, le bloc, l’étage et le code d’entrée.",
          "La présence d’un ascenseur, et s’il est assez profond pour un brancard.",
          "L’endroit où le véhicule peut s’arrêter sans bloquer la rue.",
        ],
      },
      {
        heading: "Établissements de santé proches",
        items: [
          "Hôpital Abderrahmane Mami, à l’Ariana.",
          "Hôpital Mahmoud El Matri, à l’Ariana.",
          "Cliniques privées du Centre Urbain Nord et des quartiers voisins.",
          "Hôpitaux La Rabta et Charles Nicolle, vers le centre de Tunis.",
        ],
        paragraphs: [
          "Ces noms sont donnés comme repères. Meher Ambulance est un service privé, indépendant de ces établissements.",
        ],
      },
      {
        heading: "Pour les personnes âgées vivant seules ou à l’étage",
        paragraphs: [
          "Beaucoup d’appels concernent un parent âgé qui ne peut plus descendre les escaliers pour une consultation. Prévenez-nous de l’étage et de sa mobilité, gardez son dossier médical près de la porte et prévoyez un proche pour l’accompagner sur place.",
          "Si vous organisez le trajet depuis l’étranger, transmettez le numéro d’une personne présente à El Menzah.",
        ],
      },
    ],
    faqs: [
      [
        "Desservez-vous tous les quartiers, d’El Menzah 1 à El Menzah 9 ?",
        "Oui, ces neuf quartiers figurent dans notre zone. La disponibilité se confirme par téléphone selon l’heure et l’adresse.",
      ],
      [
        "Intervenez-vous aussi à Ennasr et à l’Ariana ?",
        "Appelez avec votre adresse. L’équipe vérifie au cas par cas la couverture d’Ennasr, de l’Ariana, de La Soukra et de Mnihla.",
      ],
      [
        "Puis-je réserver pour un parent alors que je suis à l’étranger ?",
        "Oui, contactez-nous par téléphone ou WhatsApp, avec l’adresse et le numéro d’une personne présente auprès du patient.",
      ],
    ],
  },
  {
    key: "price",
    locale: "fr",
    slug: "prix-ambulance-tunis",
    updated,
    label: "Prix d’une ambulance à Tunis",
    title: "Prix d’une ambulance privée à Tunis : ce qui fait le tarif | Meher",
    description:
      "Distance, horaire, étage, oxygène, attente : ce qui fait varier le prix d’une ambulance privée à Tunis et les questions à poser avant de réserver.",
    h1: "Prix d’une ambulance privée à Tunis",
    intro:
      "Le tarif d’une ambulance privée dépend du trajet et des besoins du patient. Décrivez votre situation au 94 000 009 et demandez le prix avant de confirmer. Voici ce qui le fait varier et comment comparer deux offres.",
    image: image("ambulance-rear", "Arrière de l’ambulance Meher avec accès brancard"),
    sections: [
      {
        heading: "Les éléments qui font varier le prix",
        items: [
          "La distance entre le départ et l’arrivée, et le retour éventuel du véhicule.",
          "Un aller simple, un aller-retour, ou une attente pendant la consultation.",
          "Le jour et l’heure : nuit, week-end et jours fériés.",
          "Le portage dans les escaliers et le nombre de personnes nécessaires.",
          "L’oxygène, le matériel de surveillance ou la présence d’un soignant demandés par le médecin.",
        ],
      },
      {
        heading: "Les questions à poser avant de réserver",
        items: [
          "Le prix annoncé est-il le prix total, pour l’aller et le retour ?",
          "Combien coûte l’attente si la consultation prend du retard ?",
          "Qui sera à bord et quel équipement est prévu ?",
          "Quels moyens de paiement acceptez-vous, et puis-je avoir une facture ?",
        ],
        paragraphs: [
          "Notez le prix, l’heure et le nom de votre interlocuteur, ou demandez une confirmation par WhatsApp. Cela évite les mauvaises surprises à l’arrivée.",
        ],
      },
      {
        heading: "Remboursement : CNAM et assurances",
        paragraphs: [
          "L’assurance maladie tunisienne prévoit la prise en charge de frais de transport sanitaire lorsque l’état de santé le justifie. Le remboursement dépend de votre filière et des justificatifs : renseignez-vous auprès de votre centre CNAM avant le trajet si celui-ci est programmé.",
          "Gardez l’ordonnance du médecin et la facture. Si vous avez une mutuelle, une assurance de groupe ou une assurance voyage, demandez-lui si le transport est couvert et si un accord préalable est nécessaire.",
        ],
      },
      {
        heading: "Comment payer moins cher ?",
        paragraphs: [
          "Réservez à l’avance quand le rendez-vous est connu, regroupez les examens le même jour et demandez au médecin si le patient peut voyager assis. Une ambulance n’est utile que si la position allongée, le portage ou une surveillance sont nécessaires.",
        ],
      },
    ],
    faqs: [
      [
        "Pourquoi n’affichez-vous pas un prix fixe ?",
        "Deux trajets de même distance peuvent demander des moyens différents. Un appel de quelques minutes permet d’annoncer un prix adapté à votre cas.",
      ],
      [
        "Le SAMU est-il l’alternative si je ne peux pas payer ?",
        "Pour une urgence vitale, appelez toujours le SAMU au 190, quelle que soit votre situation. Pour un trajet non urgent, demandez conseil au service social de l’hôpital.",
      ],
    ],
  },
  {
    key: "number",
    locale: "fr",
    slug: "numero-ambulance-tunis",
    updated,
    label: "Numéros d’ambulance à Tunis",
    title: "Numéro ambulance Tunis : SAMU 190, Protection civile 198, privé",
    description:
      "Quel numéro appeler à Tunis ? SAMU 190 et Protection civile 198 pour une urgence vitale, ambulance privée pour un transport : 94 000 009.",
    h1: "Quel numéro appeler pour une ambulance à Tunis ?",
    intro:
      "Danger immédiat : SAMU 190 ou Protection civile 198. Transport d’un patient stable vers un hôpital, une clinique ou son domicile : ambulance privée, Meher Ambulance au 94 000 009 ou au 50 820 829.",
    image: image("ambulance-front", "Ambulance Meher à Tunis"),
    sections: [
      {
        heading: "Appelez le 190 ou le 198 sans attendre si…",
        items: [
          "La personne est inconsciente ou ne respire pas normalement.",
          "Elle ressent une douleur forte ou une pression dans la poitrine.",
          "Son visage se déforme, un bras faiblit ou elle parle mal : signes possibles d’AVC.",
          "Elle saigne beaucoup, convulse ou a subi un accident grave.",
        ],
        paragraphs: [
          "Le SAMU (190) prend en charge les urgences médicales. La Protection civile (198) intervient aussi pour les accidents, les incendies et les secours à personne.",
        ],
      },
      {
        heading: "Appelez une ambulance privée si…",
        items: [
          "Le patient est stable mais doit voyager allongé.",
          "Il sort de l’hôpital et ne peut pas prendre une voiture.",
          "Il change d’établissement avec l’accord des médecins.",
          "Il a une séance de dialyse, de radiothérapie ou un examen programmé.",
        ],
      },
      {
        heading: "Ce qu’il faut dire au téléphone",
        items: [
          "L’adresse exacte, l’étage et un repère visible.",
          "Votre numéro, et celui d’une personne près du patient.",
          "L’âge du patient, ce qui s’est passé et son état actuel.",
          "Les maladies connues et les traitements en cours.",
        ],
        paragraphs: [
          "Pour une urgence, ne raccrochez pas avant que votre interlocuteur vous le demande. Envoyez quelqu’un attendre le véhicule dans la rue et, la nuit, allumez les lumières de l’entrée.",
        ],
      },
    ],
    faqs: [
      [
        "Quel est le numéro du SAMU en Tunisie ?",
        "Le 190. Vous pouvez aussi joindre la Protection civile au 198.",
      ],
      [
        "Quel est le numéro de Meher Ambulance ?",
        "Le +216 94 000 009 ou le +216 50 820 829. Les deux numéros sont aussi joignables sur WhatsApp.",
      ],
      [
        "Une ambulance privée remplace-t-elle le SAMU ?",
        "Non. Elle sert au transport de patients. Quand la vie est en danger, le SAMU ou la Protection civile doivent être appelés en premier.",
      ],
    ],
  },
  {
    key: "number",
    locale: "ar",
    slug: "raqm-isaaf-tunis",
    updated,
    label: "أرقام الإسعاف في تونس",
    title: "رقم الإسعاف في تونس: 190 و198 وإسعاف خاص | مهر للإسعاف",
    description:
      "بأي رقم تتصلون في تونس؟ الإسعاف الطبي 190 والحماية المدنية 198 للحالات الخطيرة، وإسعاف خاص لنقل المرضى على الرقم 94000009.",
    h1: "ما هو رقم الإسعاف في تونس؟",
    intro:
      "عند وجود خطر على الحياة: اتصلوا بالإسعاف الطبي 190 أو الحماية المدنية 198. لنقل مريض حالته مستقرة إلى مستشفى أو مصحة أو إلى المنزل: مهر للإسعاف على الرقم 94000009 أو 50820829.",
    image: image("ambulance-front", "سيارة إسعاف تابعة لمهر للإسعاف في تونس"),
    sections: [
      {
        heading: "اتصلوا فوراً بـ 190 أو 198 إذا كان المريض",
        items: [
          "فاقداً للوعي أو لا يتنفس بشكل طبيعي.",
          "يشعر بألم شديد أو ضغط في الصدر.",
          "يعاني من اعوجاج في الوجه أو ضعف في الذراع أو صعوبة في الكلام، وهي علامات محتملة لجلطة دماغية.",
          "ينزف بشدة أو يعاني من تشنجات أو تعرض لحادث خطير.",
        ],
      },
      {
        heading: "اتصلوا بإسعاف خاص إذا كان المريض",
        items: [
          "في حالة مستقرة لكنه يحتاج إلى السفر مستلقياً.",
          "يغادر المستشفى ولا يستطيع ركوب سيارة عادية.",
          "ينتقل بين مستشفى ومصحة بموافقة الأطباء.",
          "لديه حصة غسيل كلى أو علاج إشعاعي أو فحص مبرمج.",
        ],
      },
      {
        heading: "ماذا تقولون عند الاتصال؟",
        items: [
          "العنوان الدقيق والطابق ومعلم واضح قريب.",
          "رقم هاتفكم ورقم شخص موجود بجانب المريض.",
          "عمر المريض وما حدث له وحالته الآن.",
          "الأمراض المعروفة والأدوية التي يتناولها.",
        ],
        paragraphs: ["في الحالات العاجلة لا تقطعوا المكالمة قبل أن يطلب منكم ذلك، وأرسلوا شخصاً لانتظار السيارة في الشارع."],
      },
    ],
    faqs: [
      ["ما هو رقم الإسعاف الطبي SAMU في تونس؟", "الرقم هو 190. يمكنكم أيضاً الاتصال بالحماية المدنية على 198."],
      ["هل يعوض الإسعاف الخاص رقم 190؟", "لا. الإسعاف الخاص مخصص لنقل المرضى. عند وجود خطر على الحياة اتصلوا أولاً بـ 190 أو 198."],
    ],
  },
  {
    key: "price",
    locale: "ar",
    slug: "siir-isaaf-khas-tunis",
    updated,
    label: "سعر الإسعاف الخاص في تونس",
    title: "سعر سيارة إسعاف خاصة في تونس: العوامل والأسئلة | مهر للإسعاف",
    description:
      "المسافة والتوقيت والطابق والأكسجين والانتظار: ما الذي يحدد سعر سيارة إسعاف خاصة في تونس وما الأسئلة التي تطرحونها قبل الحجز.",
    h1: "سعر سيارة إسعاف خاصة في تونس",
    intro:
      "يختلف السعر حسب الرحلة واحتياجات المريض. اتصلوا على الرقم 94000009 واشرحوا الحالة واطلبوا السعر قبل تأكيد الحجز.",
    image: image("ambulance-rear", "الجهة الخلفية لسيارة مهر للإسعاف"),
    sections: [
      {
        heading: "ما الذي يحدد السعر؟",
        items: [
          "المسافة بين نقطة الانطلاق والوصول.",
          "رحلة ذهاب فقط، أو ذهاب وعودة، أو انتظار أثناء الموعد الطبي.",
          "اليوم والتوقيت: الليل ونهاية الأسبوع والعطل.",
          "حمل المريض عبر الدرج وعدد الأشخاص المطلوبين.",
          "الأكسجين أو أجهزة المراقبة أو مرافقة صحية يطلبها الطبيب.",
        ],
      },
      {
        heading: "أسئلة تطرحونها قبل الحجز",
        items: [
          "هل السعر المعلن هو السعر النهائي ذهاباً وإياباً؟",
          "كم تكلفة الانتظار إذا تأخر الموعد؟",
          "من سيرافق المريض وما هي التجهيزات المتوفرة؟",
          "ما هي طرق الدفع وهل يمكن الحصول على فاتورة؟",
        ],
      },
      {
        heading: "الصندوق الوطني للتأمين على المرض CNAM",
        paragraphs: [
          "ينص نظام التأمين على المرض في تونس على التكفل بمصاريف النقل الصحي عندما تستوجبها الحالة الصحية. تختلف الشروط حسب المنظومة والملف، لذلك احتفظوا بوصفة الطبيب والفاتورة واسألوا مركز CNAM قبل الرحلة المبرمجة.",
        ],
      },
    ],
    faqs: [
      ["لماذا لا يوجد سعر ثابت؟", "قد تحتاج رحلتان بنفس المسافة إلى إمكانيات مختلفة. مكالمة قصيرة تكفي لتحديد سعر يناسب حالتكم."],
      ["هل يمكن الحجز من خارج تونس لأحد أفراد العائلة؟", "نعم، اتصلوا عبر الهاتف أو واتساب مع عنوان المريض ورقم شخص موجود معه."],
    ],
  },
  {
    key: "transfer",
    locale: "ar",
    slug: "naql-bayna-almustashfayat",
    updated,
    label: "نقل المرضى بين المستشفيات والمصحات",
    title: "نقل المرضى بين المستشفيات والمصحات في تونس | مهر للإسعاف",
    description:
      "تحويل مريض بين مستشفى ومصحة في تونس: الموافقات والوثائق والمعلومات المطلوبة. اتصلوا بمهر للإسعاف على الرقم 94000009.",
    h1: "نقل المرضى بين المستشفيات والمصحات في تونس",
    intro:
      "هل يحتاج المريض إلى الانتقال إلى مؤسسة صحية أخرى لإجراء فحص أو عملية أو لمتابعة العلاج؟ تنظم مهر للإسعاف الرحلة في تونس الكبرى بعد التنسيق مع العائلة أو المؤسسة.",
    image: image("ambulance-side", "سيارة مهر لنقل المرضى بين المستشفيات في تونس"),
    sections: [
      {
        heading: "قبل النقل",
        items: [
          "موافقة الطبيب المتابع للمريض.",
          "تأكيد وجود مكان واسم القسم في المؤسسة المستقبلة.",
          "رأي الطبيب حول وضعية المريض والمراقبة اللازمة أثناء الطريق.",
          "تحديد ساعة الخروج لتجنب انتظار المريض على النقالة.",
        ],
      },
      {
        heading: "المعلومات المطلوبة عند الاتصال",
        items: [
          "عنوان الانطلاق والوصول مع القسم والطابق.",
          "حالة المريض ووضعيته ووزنه التقريبي.",
          "الحاجة إلى الأكسجين أو المراقبة أو مرافقة طبية حسب تعليمات الطبيب.",
          "رقم هاتف شخص في كل مؤسسة.",
        ],
      },
      {
        heading: "الوثائق التي ترافق المريض",
        items: [
          "رسالة الطبيب أو التقرير الطبي.",
          "آخر نتائج التحاليل والصور الطبية.",
          "وصفة الأدوية وقائمة الحساسية.",
          "بطاقة التعريف وبطاقة العلاج.",
        ],
      },
    ],
    faqs: [
      ["من يطلب النقل: العائلة أم المستشفى؟", "يمكن للطرفين الاتصال بنا، لكن موافقة الطبيب وتأكيد المؤسسة المستقبلة ضروريان قبل الانطلاق."],
      ["هل يمكن لأحد الأقارب مرافقة المريض؟", "اسألوا عند الاتصال. يعتمد ذلك على السيارة وحالة المريض والمكان المتوفر."],
    ],
  },
];

export const pagePath = (page: ContentPage) => `/${page.locale}/${page.slug}/`;
export const pagesFor = (locale: Locale) => contentPages.filter((page) => page.locale === locale);
export const pageByKey = (locale: Locale, key: ContentPage["key"]) =>
  contentPages.find((page) => page.locale === locale && page.key === key);
export const translationsOf = (page: ContentPage) =>
  contentPages.filter((other) => other.key === page.key);
export const pageForPath = (pathname: string) =>
  contentPages.find((page) => pagePath(page) === pathname);
