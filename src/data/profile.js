export const email = 'ppabocha03@gmail.com'
export const github = { label: 'github.com/Pabocha', href: 'https://github.com/Pabocha' }
// Le PDF se trouve dans public/ : il est servi tel quel à la racine du site.
export const resume = { href: '/CV-Pangou-Pabocha-Developpeur-Full-Stack.pdf', label: 'Télécharger mon CV (PDF)' }

export const facts = [
  ['Basé à', 'Dakar, Sénégal'],
  ['Web', "Plus de 2 ans d'expérience"],
  ['Mobile', "1 an d'expérience"],
  ['Disponible pour', 'Freelance, mission, CDI ou CDD'],
]

export const experiences = [
  {
    period: '2024 à présent',
    role: 'Développeur full-stack',
    company: 'Daveprocode, Dakar',
    summary: "Applications web et mobiles au sein d'une équipe de 4 développeurs.",
    points: [
      'EatSafe : restauration au Cameroun, paiements Orange et MTN, navigation Google Maps pour les livreurs.',
      'Gestion scolaire multi-tenant avec Django REST Framework et PostgreSQL (schémas partagés, base unique).',
      "Participation à une application immobilière avec recherche de logements et paiement en ligne.",
      "Participation au développement de l'application Bricolibe.",
      'TradeHub : marketplace e-commerce web avec paiement, gestion des stocks et tableau de bord admin.',
      "Solutions Épileptiques : site et collecte de dons en ligne pour une fondation médicale en RDC.",
    ],
    projects: ['eatsafe', 'gestion-scolaire', 'bricolibe', 'e-commerce-web', 'solutions-epileptiques'],
  },
  {
    period: 'Novembre 2026',
    role: 'Projet freelance',
    company: 'Groupe Abatrans, Dakar',
    summary: 'Deux sites WordPress sur mesure pour le groupe et son agence de voyages.',
    points: [
      'Site institutionnel du groupe, sur un thème bloc WordPress construit à partir de la maquette du client.',
      "Site de l'agence de voyages, avec une extension PHP sur mesure pour gérer les départs Omra, les places et les prix.",
    ],
    projects: ['groupe-abatrans', 'abatrans-voyages'],
  },
  {
    period: 'Novembre à décembre 2025',
    role: 'Projet freelance',
    company: "Am'net, Dakar",
    summary: 'Sites WordPress et WooCommerce pour des clients sénégalais.',
    points: [
      'Site e-commerce Katra, avec intégration du paiement en ligne.',
      "Site d'investissement.",
    ],
    projects: ['katra-lodging', 'katra-invest'],
  },
  {
    period: 'Février à mai 2023',
    role: 'Développeur front-end junior',
    company: 'BG-ITSMART, Dakar',
    summary: "Site e-commerce de l'entreprise et interventions techniques.",
    points: [
      'Site e-commerce WordPress avec paiement en ligne.',
      'Installation de Windows Server sur des serveurs.',
      'Installation de caméras et de systèmes de vidéosurveillance et de sécurité.',
    ],
    projects: [],
  },
]

// match : technologies de projet qui comptent pour cette compétence (par défaut, son propre nom).
export const skillGroups = [
  {
    title: 'Interfaces',
    skills: [
      { name: 'React' },
      { name: 'JavaScript', match: ['React'] },
      { name: 'TypeScript' },
      { name: 'HTML et CSS' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    title: 'Serveur et API',
    skills: [
      { name: 'Python', match: ['Django', 'Django REST'] },
      { name: 'Django', match: ['Django', 'Django REST'] },
      { name: 'Django REST' },
      { name: 'WebSockets' },
      { name: 'Redis' },
    ],
  },
  { title: 'Intelligence artificielle', skills: [{ name: 'AI SDK' }, { name: 'Ollama' }] },
  { title: 'Mobile', skills: [{ name: 'Flutter' }, { name: 'Firebase' }] },
  { title: 'Sites', skills: [{ name: 'WordPress' }, { name: 'Gutenberg' }, { name: 'Elementor' }] },
  {
    title: 'Données et outils',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'Elasticsearch' },
      { name: 'Docker' },
      { name: 'GitHub' },
    ],
  },
]

export const usesSkill = (project, skill) =>
  (skill.match || [skill.name]).some((name) => project.tech.includes(name))
