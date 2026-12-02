// Toute image déposée dans src/assets/projects est disponible par son nom, sans extension.
const files = import.meta.glob('../assets/projects/*.webp', { eager: true, import: 'default' })
const images = (...names) => names.map((name) => files[`../assets/projects/${name}.webp`])

export const kinds = {
  web: 'Applications web',
  mobile: 'Applications mobiles',
  wordpress: 'Sites WordPress',
}

export const kindLabels = { web: 'Application web', mobile: 'Application mobile', wordpress: 'Site WordPress' }

// Le premier projet est mis en avant.
export const projects = [
  {
    slug: 'bricolibe',
    kind: 'web',
    title: "Bricolibe",
    summary: "Plateforme de mise en relation entre clients, entreprises et artisans au Sénégal.",
    details:
      "Bricolibe permet de trouver des artisans près de chez soi au Sénégal : recherche par métier et par quartier, demande d'intervention, suivi et avis clients. Un volet entreprises permet aussi aux sociétés de confier leurs pannes à des ouvriers partenaires, supervisés par un inspecteur.",
    highlights: [
      "Recherche par métier, ville et position sur la carte",
      "Espaces dédiés : client, artisan et entreprise",
      "Devis, abonnements et paiement en ligne",
      "Notifications push et SMS, application installable (PWA)",
    ],
    challenge:
      "Le défi était de créer un pont fiable entre les clients et les artisans, dans un marché où la confiance et la traçabilité sont essentielles, tout en ajoutant un circuit entreprises sans alourdir celui des particuliers.",
    tech: ['Django REST', 'PostgreSQL', 'React', 'Tailwind CSS', 'Firebase', 'Twilio', 'PayTech'],
    images: images('brico-accueil', 'brico-metiers', 'brico-partenaire', 'brico2', 'brico4'),
    demo: 'https://bricolibe.com/',
  },
  {
    slug: 'ozali',
    kind: 'web',
    title: "Ozali, CV assisté par l'IA",
    summary: "Créateur de CV et de lettres de motivation où l'IA réécrit les phrases, décrypte les offres et adapte le CV au poste.",
    details:
      "Ozali accompagne toute la recherche d'emploi : créer ou importer son CV, l'adapter à une offre, rédiger sa lettre et suivre ses candidatures. L'IA propose et l'utilisateur décide : chaque modification est acceptée ou refusée une par une. Le projet part du logiciel libre Reactive Resume (licence MIT), que j'ai repris et transformé : nouvelle identité, nouveaux modèles, fonctions d'IA, import et abonnements.",
    highlights: [
      "Réécriture d'une phrase par l'IA en trois versions : percutante, plus claire ou plus courte",
      "Décryptage d'une offre d'emploi : compétences implicites, mots-clés et priorités du recruteur",
      "Assistant IA qui adapte le CV à une offre et propose des modifications à valider",
      "Relecture du CV et brouillon de lettre de motivation générés par l'IA",
      "Plusieurs fournisseurs d'IA possibles, dont un modèle local avec Ollama",
      "Import des CV PDF et Word, qui fonctionne aussi sans IA",
      "Abonnements en francs CFA et paiement mobile money avec pawaPay",
    ],
    challenge:
      "Le défi était d'obtenir une IA utile qui n'invente rien. Un chiffre absent devient un champ à compléter, comme [X %], les citations qui ne figurent pas dans l'offre sont écartées et les coordonnées sont retirées avant l'envoi au modèle. Chaque appel est mesuré, et les crédits d'IA sont remboursés quand un appel échoue.",
    tech: ['React', 'TypeScript', 'AI SDK', 'Ollama', 'Hono', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'pawaPay'],
    images: images('ozali1', 'ozali2', 'ozali4', 'ozali3'),
    status: 'En développement',
  },
  {
    slug: 'eatsafe',
    kind: 'mobile',
    title: "EatSafe",
    summary: "Application de restauration au Cameroun avec paiements mobiles et navigation en temps réel pour les livreurs.",
    details:
      "EatSafe est une application mobile permettant aux employés d'entreprises enregistrées de commander des repas et de suivre leur livraison en temps réel. Le système intègre les paiements mobiles Orange Money et MTN MoMo, ainsi que la navigation Google Maps pour une livraison fluide.",
    highlights: [
      "Paiement sécurisé via Orange Money et MTN MoMo",
      "Navigation Google Maps en temps réel pour les livreurs",
      "Commande de repas simple et rapide",
      "Notifications en direct sur le statut de la livraison",
    ],
    challenge:
      "L'intégration des paiements mobiles (Orange Money et MTN MoMo) tout en offrant une navigation fluide aux livreurs via Google Maps, dans un contexte de connectivité variable au Cameroun.",
    tech: ['Flutter', 'Firebase', 'Orange Money', 'MTN MoMo', 'Google Maps API'],
    images: images('eatsafe'),
    demo: 'https://play.google.com/store/apps/details?id=com.foodindustry.eatsafe&pli=1',
  },
  {
    slug: 'groupe-abatrans',
    kind: 'wordpress',
    title: "Groupe Abatrans",
    summary: "Site institutionnel du Groupe Abatrans, spécialisé dans la logistique et les voyages à Dakar.",
    details:
      "Site vitrine qui présente le groupe et oriente les visiteurs vers ses filiales. Il repose sur un thème WordPress sur mesure, construit à partir d'une maquette HTML et conforme à la charte graphique du client.",
    highlights: [
      "Thème bloc WordPress sur mesure",
      "Pages modifiables par le client dans Gutenberg",
      "Formulaires, WhatsApp et appel direct",
      "Référencement de base : titres, descriptions et images de partage",
    ],
    challenge:
      "Le défi était de réunir deux métiers très différents sous une même identité, avec un site que le client peut modifier sans toucher au code.",
    tech: ['WordPress', 'Thème bloc', 'Gutenberg', 'PHP', 'Yoast SEO'],
    images: images('abagroupe1', 'abagroupe2', 'abagroupe3', 'abagroupe4'),
    demo: 'https://abatrans.sn/',
  },
  {
    slug: 'e-commerce-web',
    kind: 'web',
    title: "TradeHub, e-commerce web",
    summary: "Marketplace full-stack avec paiement intégré, gestion des stocks en temps réel et tableau de bord admin.",
    details:
      "Plateforme pensée pour vendre des produits avec une expérience fluide, de la fiche article jusqu'au paiement et au suivi des commandes.",
    highlights: [
      "Paiement sécurisé avec Stripe",
      "Gestion des commandes et des stocks",
      "Interface admin pour piloter le catalogue",
      "Navigation rapide côté client",
    ],
    challenge:
      "Le point fort du projet est la cohérence entre le front, le paiement et la logique de stock pour éviter les erreurs de commande.",
    tech: ['Django REST', 'WebSockets', 'React', 'Zustand', 'Elasticsearch', 'Redis', 'PostgreSQL'],
    images: images('ecom1', 'ecom2', 'ecom3', 'ecom4', 'ecom5'),
    repo: 'https://github.com/Pabocha/ecom_app_web',
    status: 'En développement',
  },
  {
    slug: 'e-commerce-mobile',
    kind: 'mobile',
    title: "NG Somba, e-commerce mobile",
    summary: "Application marketplace mobile permettant aux vendeurs de gérer leurs produits et aux clients de commander en quelques taps.",
    details:
      "Marketplace mobile multi-vendeurs avec catalogue enrichi, messagerie entre acheteurs et vendeurs, système de notation et paiement mobile money sécurisé. Chaque vendeur dispose d'un tableau de bord pour gérer ses produits, commandes et statistiques de vente.",
    highlights: [
      "Marketplace multi-vendeurs avec boutiques dédiées",
      "Messagerie et notifications en temps réel",
      "Paiement sécurisé via mobile money",
      "Tableau de bord vendeur avec suivi des ventes",
    ],
    challenge:
      "Créer une expérience marketplace fluide sur mobile, avec une gestion multi-vendeurs fiable même sur des connexions internet instables.",
    tech: ['Flutter', 'GetX', 'Django REST', 'Redis', 'WebSockets', 'Elasticsearch', 'PostgreSQL'],
    images: images('ng2', 'ng3', 'ng5', 'ng', 'ng9', 'ng6', 'ng4', 'ng7', 'ng8', 'ng10'),
    phoneScreens: true,
    repo: 'https://github.com/Pabocha/ecom_app',
    status: 'En développement',
  },
  {
    slug: 'bricolibe-back-office',
    kind: 'web',
    title: "Back-office Bricolibe",
    summary: "Tableau de bord interne pour piloter Bricolibe : direction, assistance client et inspecteurs.",
    details:
      "Application interne de Bricolibe, avec un espace par rôle. La direction suit l'activité et les commissions, l'assistance vérifie les artisans et traite les litiges, et les inspecteurs gèrent les demandes des entreprises. Les captures présentent des données fictives.",
    highlights: [
      "Accès et écrans différents selon le rôle",
      "Analyse de la demande par zone et par métier",
      "Portail Inspecteur : devis, planning et inspections",
      "Vérification des artisans et recrutement des ouvriers",
    ],
    challenge:
      "Le défi était de rassembler des métiers très différents dans un seul outil, en montrant à chacun ce qui demande une action immédiate.",
    tech: ['React', 'TanStack Query', 'Django REST', 'PostgreSQL', 'Firebase'],
    images: images('brico-ops1', 'brico-ops2', 'brico-ops3'),
    status: 'Application interne',
  },
  {
    slug: 'abatrans-voyages',
    kind: 'wordpress',
    title: "Abatrans Voyages",
    summary: "Site d'une agence de voyages à Dakar : billetterie, Omra, circuits et transfert d'argent.",
    details:
      "Site de neuf pages pour l'agence de voyages du Groupe Abatrans, avec une demande de devis par service. Une extension WordPress sur mesure permet à l'agence de gérer les départs Omra, les places et les prix depuis un seul écran.",
    highlights: [
      "Thème bloc WordPress sur mesure",
      "Extension PHP de gestion des départs Omra",
      "Formulaires de devis pour chaque service",
      "Images WebP et police locale pour alléger les pages",
    ],
    challenge:
      "Le défi était de rendre l'agence autonome : une date ou un prix modifié dans l'administration se met à jour dans les pages et les formulaires.",
    tech: ['WordPress', 'Thème bloc', 'Gutenberg', 'PHP', 'Contact Form 7'],
    images: images('abavoyage1', 'abavoyage2', 'abavoyage3'),
    demo: 'https://voyage.abatrans.sn/',
  },
  {
    slug: 'cooperative-cp',
    kind: 'web',
    title: "CoopérativeCP",
    summary: "Plateforme de coopérative immobilière offrant l'acquisition de logements via entraide et investissement au Sénégal.",
    details:
      "Coopérative Construisons Ensemble — une plateforme qui aide la population à acquérir un chez-soi grâce à un système d'entraide mutualisé (LIKILEMBA), des opportunités d'investissement immobilier et la vente de matériaux de construction à prix accessibles.",
    highlights: [
      "Système d'entraide LIKILEMBA entre membres",
      "Investissement immobilier avec dividendes",
      "Vente de matériaux de construction",
      "Inscription et gestion de compte en ligne",
    ],
    challenge:
      "Le défi principal était de concevoir un système d'entraide fiable et transparent tout en offrant une expérience utilisateur simple pour des membres de tous niveaux.",
    tech: ['Django', 'MySQL', 'Bootstrap', 'Celery', 'Redis'],
    images: images('immo1', 'immo2', 'immo3'),
    demo: 'https://pablogenius.pythonanywhere.com/',
  },
  {
    slug: 'katra-lodging',
    kind: 'wordpress',
    title: "Katra Lodging",
    summary: "Plateforme de location d'appartements avec recherche avancée, réservations en ligne et gestion des annonces.",
    details:
      "Site conçu pour faciliter la location d'appartements, avec une interface utilisateur intuitive et des fonctionnalités de recherche avancées pour trouver rapidement le logement idéal. Les utilisateurs peuvent réserver en ligne et les propriétaires peuvent gérer leurs annonces facilement.",
    highlights: [
      "Recherche avancée avec filtres multiples",
      "Réservations en ligne sécurisées",
      "Interface de gestion des annonces pour les propriétaires",
      "Design responsive pour une expérience optimale sur tous les appareils",
    ],
    challenge:
      "Le défi principal était de concevoir une interface intuitive tout en intégrant un système de réservation et de paiement fiable.",
    tech: ['WordPress', 'Elementor', 'QMFORT', 'Monetbil'],
    images: images('katra1', 'katra2', 'katra3', 'katra4', 'katra5', 'katra6'),
    demo: 'https://katralodging.net/ours-apartments/',
  },
  {
    slug: 'katra-invest',
    kind: 'wordpress',
    title: "Katra Invest",
    summary: "Site présentant ce que fait la société, avec une section de blog pour partager des analyses et des insights sur les tendances du marché.",
    details:
      "Le site a pour objectif de présenter aux investisseurs les opportunités d'investissement en République centrafricaine, ainsi que l'accompagnement proposé par la société pour les aider à s'implanter dans le pays.",
    highlights: [
      "Site vitrine clair et professionnel",
      "Section blog pour partager des insights",
      "Design responsive pour une expérience optimale sur tous les appareils",
      "Mise en avant des opportunités d'investissement et de l'accompagnement offert",
    ],
    challenge:
      "Le défi principal était de créer un site qui inspire confiance aux investisseurs potentiels tout en mettant en avant les opportunités d'investissement et l'accompagnement offert par la société.",
    tech: ['WordPress', 'Astra', 'Gutenberg'],
    images: images('invest1', 'invest2', 'invest3', 'invest4'),
    demo: 'https://katrainvest.com',
  },
  {
    slug: 'solutions-epileptiques',
    kind: 'wordpress',
    title: "Solutions Épileptiques",
    summary: "Site vitrine et collecte de fonds pour une fondation médicale luttant contre l'épilepsie sur l'île d'Idjwi.",
    details:
      "Fondation créée par le Dr. Mukendi en 2022, dédiée à lutter contre l'exclusion des patients épileptiques sur l'île d'Idjwi (RDC) par le soin médical et la réintégration sociale. Le site inclut un système de dons en ligne, un blog d'actualités et des comptes donateurs.",
    highlights: [
      "Système de collecte de fonds en ligne",
      "Blog d'actualités et rapports d'impact",
      "Comptes donateurs avec suivi",
      "Créé pour Dave Procode",
    ],
    challenge:
      "Le défi principal était de concevoir un site qui inspire confiance et transparence pour les donateurs tout en mettant en avant l'impact concret de la fondation sur le terrain.",
    tech: ['WordPress', 'Astra', 'Gutenberg'],
    images: images('og1', 'og2'),
    demo: 'https://solutionsepileptiques.org/',
  },
  {
    slug: 'gestion-scolaire',
    kind: 'web',
    title: "Gestion scolaire multi-tenant",
    summary: "Application de gestion scolaire multi-tenant avec Django REST Framework, schémas partagés et base PostgreSQL unique.",
    details:
      "Plateforme de gestion scolaire permettant à plusieurs écoles de partager une même base de données PostgreSQL grâce à une architecture multi-tenant avec des schémas partagés. Chaque école dispose de son propre espace avec une API RESTful construite avec Django REST Framework.",
    highlights: [
      "Architecture multi-tenant avec schémas partagés PostgreSQL",
      "API RESTful avec Django REST Framework",
      "Base de données unique pour toutes les écoles",
      "Interface d'administration par école",
    ],
    challenge:
      "Concevoir une architecture multi-tenant fiable avec des schémas partagés dans une seule base de données PostgreSQL, tout en garantissant l'isolation des données entre écoles et des performances optimales.",
    tech: ['Django REST', 'PostgreSQL', 'React', 'Docker'],
    images: images(),
    status: 'En développement',
  },
]

export const findProject = (slug) => projects.find((project) => project.slug === slug)
