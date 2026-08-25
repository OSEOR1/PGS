export const nav = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Nos Énergies", to: "/nos-energies" },
  { label: "Bon Plan", to: "/bon-plan" },
  { label: "Carrière", to: "/carriere" },
  { label: "Contact", to: "/contact" },
] as const;

export const stats = [
  { value: 9600, suffix: " m³", label: "Capacité de stockage propane" },
  { value: 16, suffix: "", label: "Réservoirs de 600 m³" },
  { value: 10000, suffix: " kg/h", label: "Débit du vapo-détendeur" },
  { value: 50, suffix: " bars", label: "Pression de distribution" },
] as const;

export const services = [
  {
    slug: "propane-butane",
    title: "Propane & Butane",
    icon: "Flame",
    tagline: "Notre cœur de métier",
    description:
      "Importation, stockage sécurisé et distribution de gaz de pétrole liquéfié (GPL) et de butane, depuis notre terminal connecté à la centrale KEKELI.",
    stats: [
      { label: "Stockage total", value: "9 600 m³" },
      { label: "Réservoirs principaux", value: "16 × 600 m³" },
      { label: "Cuves tampon", value: "2 × 1 200 m³" },
      { label: "Débit", value: "10 000 kg/h" },
      { label: "Pression", value: "50 bars" },
      { label: "Température", value: "150 °C" },
    ],
  },
  {
    slug: "solaire",
    title: "Énergie Solaire",
    icon: "Sun",
    tagline: "En développement",
    description:
      "Développement de projets photovoltaïques pour accompagner la transition énergétique de l'Afrique de l'Ouest et diversifier notre mix énergétique.",
    stats: [],
  },
  {
    slug: "hydroelectrique",
    title: "Énergie Hydroélectrique",
    icon: "Droplets",
    tagline: "En développement",
    description:
      "Participation à des projets de production hydraulique, en cohérence avec notre ambition de devenir un opérateur multiénergie intégré.",
    stats: [],
  },
] as const;

export const process = [
  { step: "01", title: "Importation", desc: "Réception maritime et terrestre du propane et du butane au terminal portuaire de Lomé.", icon: "Ship" },
  { step: "02", title: "Stockage", desc: "Conservation sous surveillance permanente dans nos 16 réservoirs de 600 m³ et cuves tampon.", icon: "Warehouse" },
  { step: "03", title: "Transfert", desc: "Acheminement par canalisations dédiées, notamment vers la centrale électrique KEKELI.", icon: "GitBranch" },
  { step: "04", title: "Distribution", desc: "Livraison fiable et compétitive à nos clients industriels, commerciaux et institutionnels.", icon: "Truck" },
] as const;

export const values = [
  { title: "Sécurité", icon: "ShieldCheck", desc: "La protection des personnes, des installations et de l'environnement guide chacune de nos décisions." },
  { title: "Excellence opérationnelle", icon: "Gauge", desc: "Des standards rigoureux à chaque étape, de l'importation à la distribution." },
  { title: "Respect de l'environnement", icon: "Leaf", desc: "Une croissance responsable, alignée avec la transition énergétique régionale." },
  { title: "Intégrité", icon: "Handshake", desc: "Une conduite transparente et honnête envers nos clients, partenaires et collaborateurs." },
  { title: "Engagement envers nos partenaires", icon: "Users", desc: "Des relations durables construites sur la confiance et la performance." },
] as const;

export const leadership = [
  { role: "Directeur Général", icon: "UserRound" },
  { role: "Directeur Technique", icon: "Wrench" },
  { role: "Directeur Commercial", icon: "BriefcaseBusiness" },
  { role: "Responsable HSE", icon: "ShieldCheck" },
] as const;

export const timeline = [
  { year: "Fondation", title: "Création de PGS", desc: "Naissance de Power & Gas Storage SA pour répondre aux besoins énergétiques croissants de l'Afrique de l'Ouest." },
  { year: "Infrastructure", title: "Construction du terminal", desc: "Mise en service d'un dépôt de 9 600 m³ et de 16 réservoirs de 600 m³ à Lomé." },
  { year: "Partenariat", title: "Connexion à KEKELI", desc: "Déploiement de canalisations dédiées vers la centrale électrique KEKELI." },
  { year: "Aujourd'hui", title: "Diversification énergétique", desc: "Développement de projets solaires et hydroélectriques pour devenir un opérateur multiénergie intégré." },
] as const;

export const zenCardOffers = [
  { title: "Offre Spéciale", image: "https://kapiconsult.tg/storage/kapi/zencard_pub2.jpg" },
  { title: "Promotion Exclusive", image: "https://kapiconsult.tg/storage/kapi/zencard_pub3.jpg" },
  { title: "Bon Plan #5", image: "https://kapiconsult.tg/storage/kapi/zencard_pub5.jpg" },
  { title: "Bon Plan #6", image: "https://kapiconsult.tg/storage/kapi/zencard_pub6.jpg" },
  { title: "Bon Plan #7", image: "https://kapiconsult.tg/storage/kapi/zencard_pub7.jpg" },
  { title: "Édition Spéciale", image: "https://kapiconsult.tg/storage/kapi/zencard_pub5b.jpg" },
  { title: "Offre Limitée", image: "https://kapiconsult.tg/storage/kapi/zencard_pub6b.jpg" },
  { title: "Le Produit", image: "https://kapiconsult.tg/storage/kapi/zencard_product.jpg" },
] as const;

export const featuredOffer = {
  badge: "Bon Plan",
  title: "Formation Gratuite : Maîtrisez Excel pour les RH",
  author: "Béatrice Konan",
  date: "09 mars 2026",
  category: "Bon Plan",
  intro:
    "Nous vous offrons un accès gratuit à une formation en ligne « Excel pour les professionnels RH » pour tout nouvel abonné à notre newsletter.",
  modules: [
    "Tableaux croisés dynamiques pour l'analyse RH",
    "Tableaux de bord et indicateurs clés",
    "Automatisation des rapports",
    "Gestion des plannings et des congés",
  ],
  access: "Accessible en ligne, à votre rythme, pendant 30 jours.",
  condition: "Abonnement à la newsletter obligatoire. Inscription via le formulaire de contact.",
} as const;

export const news = [
  { date: "Juin 2026", title: "Inauguration du dépôt de 9 600 m³", desc: "PGS met en service son nouveau terminal de stockage propane à Lomé, une étape clé de son développement." },
  { date: "Mai 2026", title: "Le marché régional du GPL en mouvement", desc: "Analyse du marché du GPL en Afrique de l'Ouest et positionnement stratégique de PGS." },
  { date: "Avril 2026", title: "Partenariat PGS × KEKELI", desc: "Mise en service des lignes de transfert dédiées entre le dépôt PGS et la centrale électrique KEKELI." },
] as const;

export const contactSubjects = [
  "Demande d'approvisionnement propane",
  "Partenariat énergétique",
  "Projet solaire / hydroélectrique",
  "Information générale",
  "Investisseurs & institutions",
] as const;

export const benefits = [
  { title: "Impact régional", icon: "Globe2", desc: "Contribuer directement à la sécurité énergétique de l'Afrique de l'Ouest." },
  { title: "Sécurité avant tout", icon: "ShieldCheck", desc: "Formations HSE continues et équipements aux standards internationaux." },
  { title: "Évolution de carrière", icon: "TrendingUp", desc: "Des parcours techniques et managériaux au sein d'un groupe en pleine croissance." },
  { title: "Esprit d'équipe", icon: "Users", desc: "Une culture d'entraide, d'excellence opérationnelle et de respect mutuel." },
] as const;

export const contact = {
  email: "contact@pgs-togo.com",
  tendersEmail: "appelsoffres@pgs-togo.com",
  city: "Lomé, Togo",
  hours: "Lun – Ven : 8h – 18h",
  responseTime: "Réponse sous 48 heures",
};
