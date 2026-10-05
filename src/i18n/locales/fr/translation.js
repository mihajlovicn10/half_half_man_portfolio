import { MINIVOD_ITEMS, PROJECT_DETAIL_EXTRAS, COMING_SOON } from '../minivodLocales.js';

const translation = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    techStack: 'Stack Technologique',
    projects: 'Projets',
    blog: 'Blog',
    contact: 'Contact',
    more: 'Plus',
    toggleMenu: 'Menu',
    dropdown: {
      faq: 'FAQ',
      privacy: 'Politique de confidentialité'
    },
    bookCall: "Réserver un appel"
  },
  hero: {
    title: 'Relier Technologie et Innovation',
    subtitle: 'Développeur Full-Stack & Spécialiste en Sécurité',
    cta: 'Voir les Projets'
  },
  techStack: {
    meta: {
      title: "Stack Technologique - Half Half Man",
      description: "Découvrez les technologies et outils que nous utilisons pour créer des applications hautes performances.",
      categoryDescription: "Découvrez les outils et technologies liés à {{category}}."
    },
    systemMap: {
      title: "Carte du système",
      subtitle: "Comment le stack se connecte entre frontend, backend, sécurité et ops.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        security: "Sécurité",
        ops: "Ops"
      },
      nodes: {
        reactTailwindVite: "React, Tailwind, Vite",
        webflow: "Webflow",
        djangoNode: "Django / Node",
        xano: "Xano",
        penTesting: "Test d'intrusion",
        secureCoding: "Code sécurisé",
        deployment: "Déploiement",
        monitoring: "Monitoring"
      }
    },
    bestForLabel: "Idéal pour :",
    bestFor: {
      mvp: "Lancement MVP",
      educational: "Plateforme éducative",
      internalTools: "Outils internes",
      marketingSite: "Site marketing",
      securityAudits: "Audits de sécurité",
      securityAutomation: "Automatisation sécurité",
      performance: "Amélioration des performances",
      stability: "Stabilité et disponibilité",
      securityHardening: "Renforcement de sécurité"
    },
    related: {
      projectsLabel: "Projets d'exemple",
      postsLabel: "Articles pertinents",
      seeAllPosts: "Voir tous les articles",
      noneYet: "Bientôt disponible."
    },
    title: "La stack derrière le travail",
    subtitle: "Des outils pertinents, une exécution précise, des systèmes faits pour durer — choisis selon vos objectifs, pas selon la mode.",
    seeFullStack: "Voir le Stack Complet",
    backToTechStack: "Retour au Stack Technologique",
    categoryNotFound: "Catégorie non trouvée.",
    categories: {
      code: {
        title: "Ingénierie du Code",
        description: "Un code conçu avec précision et une architecture réfléchie — bâtis pour grandir avec votre entreprise, pas contre elle."
      },
      nocode: {
        title: "Solutions No-Code/Low-Code",
        description: "Quand la vitesse compte, les bons outils no-code livrent votre idée rapidement — sans rogner sur la qualité."
      },
      security: {
        title: "Pratiques de Cybersécurité",
        description: "La sécurité n'est pas une couche ajoutée après coup — elle est intégrée à chaque ligne et protège vos données dès le premier jour."
      },
      optimization: {
        title: "Optimisation & Maintenance",
        description: "Performance et stabilité dès la conception — pour que votre produit reste rapide et en ligne bien après le lancement."
      }
    },
    tools: {
      python: {
        name: "Python",
        description: "Un langage de programmation puissant et polyvalent."
      },
      django: {
        name: "Django",
        description: "Un framework web Python de haut niveau pour un développement rapide."
      },
      restApi: {
        name: "API REST",
        description: "Un style architectural pour construire des services web évolutifs."
      },
      nodejs: {
        name: "Node.js",
        description: "Un environnement d'exécution JavaScript basé sur le moteur V8 de Chrome."
      },
      express: {
        name: "Express",
        description: "Un framework d'application web Node.js minimaliste et flexible."
      },
      postgresql: {
        name: "PostgreSQL",
        description: "Un système de base de données relationnelle-objet open source puissant."
      },
      react: {
        name: "React",
        description: "Une bibliothèque JavaScript pour créer des interfaces utilisateur."
      },
      nextjs: {
        name: "Next.js",
        description: "Un framework React avec rendu hybride statique et côté serveur."
      },
      tailwind: {
        name: "Tailwind CSS",
        description: "Un framework CSS utility-first pour le développement rapide d'interfaces utilisateur."
      },
      burpSuite: {
        name: "Burp Suite",
        description: "Un puissant toolkit pour les tests de sécurité des applications web."
      },
      metasploit: {
        name: "Metasploit",
        description: "Un framework de test d'intrusion pour l'exploitation des vulnérabilités."
      },
      nmap: {
        name: "Nmap",
        description: "Un scanner réseau utilisé pour la découverte de réseau et l'audit de sécurité."
      },
      docker: {
        name: "Docker",
        description: "Une plateforme pour développer, expédier et exécuter des applications dans des conteneurs."
      },
      kubernetes: {
        name: "Kubernetes",
        description: "Un système open source pour automatiser le déploiement et la gestion d'applications conteneurisées."
      },
      git: {
        name: "Git",
        description: "Un système de contrôle de version distribué pour suivre les modifications du code."
      }
    },
    backendSystems: {
      name: "Systèmes Backend",
      description: "Logique propre, performance rapide – l'épine dorsale des applications sécurisées et évolutives.\nTech: Python, Node.js, Express."
    },
    frontendEngineering: {
      name: "Ingénierie Frontend",
      description: "Développement d'interface utilisateur interactive et intuitive avec une architecture de composants évolutive.\nTech: JavaScript, React, Tailwind, Vite"
    },
    apiIntegration: {
      name: "API & Intégration",
      description: "Communication fiable entre les systèmes via des points de terminaison RESTful propres. \nTech: API REST, Axios, Postman"
    },
    databasesPersistence: {
      name: "Bases de Données & Persistance",
      description: "Données structurées, requêtes optimisées et stockage fiable pour les systèmes en croissance. \nTech: PostgreSQL, MySQL, SQLite, Django ORM"
    },
    deploymentArchitecture: {
      name: "Déploiement & Architecture",
      description: "Des builds locaux aux systèmes prêts pour le cloud – déployez, surveillez, évoluez.\nTech: Heroku, Netlify, Vercel, GitHub Actions"
    },
    architectureSystemsThinking: {
      name: "Architecture & Pensée Systémique",
      description: "De la structure fondamentale aux principes de code propre — les solutions sont conçues pour être évolutives, maintenables et construites avec la longévité à l'esprit."
    },
    webflowMastery: {
      name: "Maîtrise de Webflow",
      description: "Interfaces parfaites, design responsive et animations fluides — tout construit visuellement, prêt pour la production à l'échelle."
    },
    xanoBackend: {
      name: "Backend Xano",
      description: "Un puissant backend no-code qui s'intègre parfaitement avec Webflow. APIs sécurisées, authentification utilisateur et logique de base de données — sans écrire de code côté serveur."
    },
    wizedIntegrations: {
      name: "Intégrations Wized",
      description: "Connectez Webflow aux données dynamiques avec Wized. Construisez de vraies applications avec une logique conditionnelle, des flux utilisateur et une interactivité en direct — le tout sans framework frontend traditionnel."
    },
    penetrationTesting: {
      name: "Test d'Intrusion",
      description: "Simulation d'attaques avant qu'elles ne se produisent — identification des vulnérabilités que les scanners manquent, via des tests manuels et automatisés basés sur l'expérience."
    },
    securityConsulting: {
      name: "Conseil en Sécurité",
      description: "La sécurité n'est pas un produit — c'est un processus. De l'évaluation des risques à la conformité, vous obtiendrez une assistance pour prendre des décisions éclairées et résilientes."
    },
    secureCodingAudits: {
      name: "Code Sécurisé & Audits",
      description: "Chaque ligne de code est examinée à travers le prisme de la sécurité, en utilisant l'analyse statique, les meilleures pratiques et les audits pour éliminer les angles morts avant qu'ils ne deviennent des menaces."
    },
    performanceOptimization: {
      name: "Optimisation des Performances",
      description: "Du rendu frontend aux temps de réponse du serveur, chaque milliseconde est ajustée pour des expériences fluides et ininterrompues."
    },
    uptimeStability: {
      name: "Disponibilité & Stabilité",
      description: "Half-Half Man surveille, met à jour et maintient les systèmes pour que votre plateforme reste en ligne et résiliente — jour après jour."
    },
    technicalLongevity: {
      name: "Longévité Technique",
      description: "Avec une maintenance proactive et une architecture évolutive, votre solution évolue avec votre entreprise—sans se dégrader."
    }
  },
  slider: {
    ideas: {
      title: 'Half-Half Man conçoit le logiciel sécurisé dont votre entreprise dépend.',
      subtitle: 'Ingénierie, architecture et sécurité — livrées comme un seul système responsable.',
      button: 'Démarrez votre projet'
    },
    blog: {
      title: 'Découvrez comment Half-Half Man réfléchit.',
      subtitle: 'Des articles concrets sur la sécurité, l\'architecture et la livraison de vrais produits — sans esbroufe.',
      button: 'Lire le blog'
    },
    projects: {
      title: 'Des preuves, pas des promesses.',
      subtitle: 'Explorez de vrais produits que Half-Half Man a conçus, sécurisés et livrés.',
      button: 'Voir les réalisations'
    },
    stack: {
      title: 'Les bons outils, utilisés comme il faut.',
      subtitle: 'Découvrez la stack derrière les développements sécurisés et performants de Half-Half Man.',
      button: 'Explorer la stack technique'
    },
    services: {
      title: 'De l\'idée à un produit sécurisé et livré.',
      subtitle: 'Web, mobile, backend et sécurité — adaptés à ce dont votre entreprise a réellement besoin.',
      button: 'Voir les services'
    },
    about: {
      title: 'Qui est Half Half Man ?',
      subtitle: 'Un développeur. Un nageur. Créateur qui vit ce qu\'il code.',
      button: 'Lire mon histoire'
    }
  },
  testimonials: {
    title: 'De vrais clients. De vrais projets. De vrais résultats.',
    items: {
      giota: {
        name: 'dr.Giota Gatsi',
        company: "Enseignante @ École de Langue Grecque Moderne à l'Université Aristote de Thessalonique ; SEP @ Université Ouverte Hellénique",
        feedback: `J'ai eu le plaisir de collaborer avec Half Half Man sur la conception et le développement du site officiel de notre conférence — et le résultat a vraiment dépassé toutes les attentes.
Il a abordé le projet avec un professionnalisme exceptionnel, de la créativité et une compréhension approfondie des besoins spécifiques d'un événement académique. Le site a parfaitement capturé l'esprit et la portée de la conférence, offrant aux participants une expérience utilisateur fluide, intuitive et engageante.
De la publication du programme à la gestion des soumissions d'abstracts et des inscriptions, la plateforme était robuste, sécurisée et remarquablement conviviale.
J'apprécie sincèrement son dévouement, sa réactivité et son expertise technique, et je recommande vivement Half Half Man à toute institution ou organisation cherchant une présence numérique de premier ordre.`
      },
      rastko: {
        name: 'Rastko Vićić',
        company: 'Freelance Framer Developer & Digital Marketing Specialist',
        feedback: `J'ai pu constater personnellement la profondeur de l'expertise derrière Half Half Man — du développement full-stack et de la conception de systèmes à son souci méticuleux de la performance et de la sécurité. Sa capacité à traduire des exigences complexes en solutions simples et évolutives est rare. Il n'est pas seulement un développeur — c'est un ingénieur avec l'œil d'un designer et l'esprit d'un stratège.`
      }
    }
  },
  about: {
    title: "À propos de Half-Half Man",
    subtitle: "Plus qu'une marque — une façon disciplinée de construire sur laquelle votre entreprise peut compter.",
    blocks: {
      code: {
        title: "Un sens dans chaque ligne",
        description: "Half-Half Man écrit du code avec intention — des solutions conçues pour résoudre votre vrai problème, pas seulement passer une démo."
      },
      athlete: {
        title: "La discipline d'un athlète",
        description: "Des années de natation de compétition ont forgé la discipline derrière chaque projet : précision, constance et progrès régulier sur lesquels vous pouvez compter."
      },
      design: {
        title: "Le design d'abord fonctionnel",
        description: "Des interfaces claires et vraiment utilisables — pour que vos utilisateurs vivent une expérience qui fonctionne, pas seulement qui est belle."
      },
      security: {
        title: "La sécurité par défaut",
        description: "La sécurité est intégrée dès le premier commit, pas ajoutée avant le lancement — protégeant vos données et vos utilisateurs dès le premier jour."
      },
      communication: {
        title: "Une communication claire",
        description: "Vous savez toujours où en est votre projet — des mises à jour en langage clair, sans jargon, sans surprises."
      },
      brand: {
        title: "Deux moitiés, un seul système",
        description: "Profondeur d'ingénierie et discipline sportive ne faisant qu'un — l'équilibre qui transforme les bonnes intentions en logiciels livrés et fiables."
      }
    },
    meta: {
      title: "À propos - Half Half Man",
      description: "Découvrez l'approche de Half Half Man en matière de développement, de sécurité et d'innovation."
    },
    profileAlt: "Photo de profil de Half Half Man"
  },
  services: {
    title: 'Services',
    subtitle: 'Des solutions de bout en bout — conçues en toute sécurité, faites pour grandir avec votre entreprise.',
    webDev: {
      title: 'Développement Web & Mobile',
      description: 'Des applications web et mobiles rapides et sécurisées, conçues autour de vos objectifs — du site vitrine au produit multiplateforme complet.'
    },
    security: {
      title: 'Cybersécurité',
      description: 'Tests d\'intrusion et durcissement qui trouvent les failles avant les attaquants — pour protéger vos données et vos utilisateurs.'
    },
    tools: {
      title: 'Outillage & Automatisation',
      description: 'Des outils sur mesure qui éliminent les tâches répétitives, pour que votre équipe livre plus vite et perde moins de temps.'
    },
    maintenance: {
      title: 'Maintenance',
      description: 'Mises à jour et supervision continues qui gardent votre plateforme stable, à jour et en ligne.'
    },
    performance: {
      title: 'Optimisation des Performances',
      description: 'Audits et corrections qui accélèrent votre application — chargement plus rapide, expérience plus fluide, meilleures conversions.'
    },
    consulting: {
      title: 'Conseil Technique',
      description: 'Des conseils clairs sur l\'architecture, la stack et la sécurité — les bons choix tant qu\'ils coûtent encore peu.'
    },
    services: [
      "Nous proposons des solutions numériques complètes adaptées à vos besoins.",
      "Chaque service est soutenu par des années d'expérience et une expertise prouvée.",
      "Notre objectif est de créer des solutions sécurisées, évolutives et maintenables."
    ]
  },
  projects: {
    meta: {
      title: "Projets - Half Half Man",
      description: "Explorez notre portefeuille d'applications web innovantes et de solutions."
    },
    title: "La preuve, en production",
    subtitle: "De vrais projets qui montrent comment Half-Half Man conçoit, sécurise et livre.",
    featured: "Projet Mis en Avant",
    viewDetails: "Voir les Détails",
    backToProjects: "← Retour aux Projets",
    projectNotFound: "Projet non trouvé",
    list: {
      searchLabel: "Rechercher des projets",
      searchPlaceholder: "Rechercher des projets…",
      clearAll: "Tout effacer",
      filters: {
        technology: "Technologie",
        projectType: "Type de projet"
      },
      pagination: {
        pageOf: "Page {{page}} sur {{total}}"
      },
      noResults: "Aucun projet ne correspond à ces filtres."
    },
    detail: {
      technologiesUsed: "Technologies Utilisées",
      keyFeatures: "Fonctionnalités Clés",
      challenges: "Défis",
      solutions: "Solutions",
      projectGallery: "Galerie du Projet",
      viewImage: "Voir l'Image",
      visitGithub: "Voir le Dépôt Github",
      visitDemo: "Voir la Démo en Direct",
      ...PROJECT_DETAIL_EXTRAS.fr,
      closeImage: "Fermer l’image",
      previousImage: "Image précédente",
      nextImage: "Image suivante",
    },
    items: {
      ...MINIVOD_ITEMS.fr,
      portfolio: {
        title: "À l'Intérieur du Portfolio Half Half Man",
        summary: "Un site full-stack sécurisé en React, Tailwind et Sanity — la preuve d'une architecture propre, de la rapidité et d'une portée multilingue.",
        description: "Un site portfolio complet construit avec React et Tailwind CSS, avec des animations fluides, l'internationalisation et un assistant virtuel.",
        features: [
          "Design responsive avec UI/UX moderne",
          "Support de l'internationalisation (i18n)",
          "Animations interactives avec Framer Motion",
          "Intégration d'assistant virtuel",
          "Optimisation SEO",
          "Formulaire de contact avec Formspree",
          "Intégration Calendly pour la planification"
        ],
        challenges: [
          "Implémentation de transitions de page fluides",
          "Gestion des traductions multilingues",
          "Optimisation des performances pour différents appareils",
          "Intégration de multiples services tiers"
        ],
        solutions: [
          "Utilisation de Framer Motion pour des animations fluides",
          "Implémentation de i18next pour la gestion des traductions",
          "Optimisation des images et du fractionnement du code",
          "Création d'un système d'intégration de services modulaire"
        ]
      },
      welearngreek: {
        title: "Grammaire, Ingénierie",
        summary: "Une application web qui transforme la grammaire grecque complexe en outils intuitifs — comment Half-Half Man conçoit de vrais produits autour de vrais utilisateurs.",
        description: "Un outil d'apprentissage non formel construit pour soutenir les étudiants et les passionnés de langue dans l'acquisition naturelle de la grammaire grecque. La plateforme comprend des utilitaires comme un déclineur de noms, un conjugueur de verbes, un enregistrement intelligent du vocabulaire et un analyseur étymologique unique pour les mots d'origine grecque dans les langues étrangères. Actuellement en développement actif. Prévu pour évoluer en une application entièrement utilisable soutenant les étudiants et les éducateurs dans les études de grec et potentiellement d'autres langues.",
        features: [
          "Déclineur de Noms – génère les formes de noms basées sur les cas en grec.",
          "Conjugueur de Verbes – présente les conjugaisons basées sur le temps et la personne.",
          "Outil de Vocabulaire Personnalisé – enregistre les nouveaux mots grecs tels que prononcés, avec leur traduction dans la langue maternelle",
          "Moteur de Mots Transparents – affiche et explique les mots d'origine grecque à travers différentes langues.",
          "Axé sur l'application réelle – conçu pour soutenir l'apprentissage et la rétention réels à travers l'interaction utilisateur, pas seulement la lecture passive.",
        ],
        challenges: [
          "Conception d'un outil qui est pédagogiquement solide mais informel et convivial.",
          "Gestion des règles linguistiques complexes (déclinaisons, temps) à travers une interface dynamique.",
          "Assurance de l'adaptabilité multilingue (évolutive vers d'autres langues à l'avenir).",
          "Intégration du module Mots Transparents (sensibilité de la propriété intellectuelle)."
        ],
        solutions: [
          "Backend Django modulaire gérant chaque outil comme un service piloté par API séparé.",
          "Frontend React pour l'interaction responsive et le rendu dynamique de la grammaire.",
          "PostgreSQL pour la gestion du vocabulaire utilisateur et des ensembles de règles.",
          "Implémentation du stockage et de la récupération sécurisés des données",
          "Regex avancé et modèles de données pour la morphologie des verbes/noms.",
          "Patterns UX propres pour simplifier les interactions lourdes en grammaire."
        ]
      },
      secureaccess: {
        title: "Décodage du Flux OAuth",
        summary: "Une démo claire du flux OAuth 2.0 — une authentification sécurisée, conçue et expliquée comme il faut.",
        description: "Une simulation frontend complète des flux d'authentification modernes utilisant le protocole OAuth 2.0. Ce projet démontre comment l'accès sécurisé est accordé à travers l'échange de jetons, la redirection et l'autorisation utilisateur — sans dépendre de fournisseurs tiers. Il introduit le contrôle d'accès basé sur les rôles (RBAC) et montre comment la logique de permission est structurée et appliquée dans une application. Conçu pour la clarté et l'adaptabilité, cette démonstration sert de modèle pour construire des systèmes de connexion sécurisés et évolutifs qui privilégient la protection des données utilisateur et l'intégrité du système.",
        features: [
          "Authentification Google OAuth 2.0 sécurisée",
          "Client/secret stocké comme variables d'environnement",
          "Paramètres de développement et de production séparés",
          "Écran de succès de connexion propre et minimaliste",
          "Point de terminaison de production entièrement déployé et fonctionnel",
          "URIs de redirection entièrement autorisées et testées",
          "Utilise SECURE_SSL_REDIRECT, ALLOWED_HOSTS et protection CSRF appropriée"
        ],
        challenges: [
          "Erreurs OAuth 401 / 400 dues à : ID supprimé ou non correspondant, URIs de redirection incorrectes ou manquantes, dictionnaire entre guillemets dans .env, variables d'environnement désynchronisées entre .env et Railway",
          "Railway injectant automatiquement des guillemets dans les variables",
          "Traces d'erreur ne montrant pas le contexte complet en production",
          "Traceback AuthCanceled vague de social-auth"
        ],
        solutions: [
          "Correspondance soigneuse de GOOGLE_OAUTH2_CLIENT_ID et secret entre GCP et .env",
          "Correction de toutes les URIs de redirection dans Google Cloud Console",
          "Utilisation de json.loads() avec une chaîne JSON correctement formatée (guillemets doubles uniquement)",
          "Vérification manuelle des variables d'environnement Railway via l'éditeur brut",
          "Déclenchement d'un nouveau déploiement après les modifications au lieu de compter sur les mises à jour implicites",
          "Gardé Tailwind à l'écart pour la clarté et le contrôle (templating HTML/CSS classique)",
          "Journalisation et inspection de tous les chemins de réponse via les logs Railway pour le débogage final"
        ]
      },
      bughunters: {
        title: "Simulation de la Chasse",
        summary: "Un environnement contrôlé qui démontre la logique des tests d'intrusion et une pratique de sécurité éthique et responsable.",
        description: "Un environnement contrôlé qui reproduit des scénarios de sécurité réels—construit pour démontrer la logique de test d'intrusion, les flux de divulgation responsable et les pratiques éthiques de chasse aux bugs.",
        features: [
          "Simulation de Scan de Ports Nmap - Émule la sortie CLI de Nmap pour démontrer les fondamentaux de la reconnaissance réseau dans un environnement sécurisé et sandboxé.",
          "Inspecteur d'En-têtes HTTP - Récupère et affiche les en-têtes de réponse de sites web réels, offrant des insights sur le comportement et la configuration du serveur.",
          "Simulation de Force Brute - Démontre une attaque par dictionnaire sur une cible fictive avec des réponses d'identification simulées—uniquement à des fins éducatives.",
          "Rapports Exportables - Toutes les simulations peuvent être exportées en fichiers .txt pour documentation ou référence éducative.",
          "Avertissement Éthique Inclus - Des messages clairs tout au long de l'application soulignent sa nature éducative, avec des liens vers les meilleures pratiques de sécurité et les directives de piratage éthique.",
        ],
        challenges: [
          "La plateforme de déploiement (Nixpacks) n'a pas réussi à détecter automatiquement Django, nécessitant un provisionnement manuel utilisant Procfile personnalisé, requirements.txt et runtime.txt.",
          "Les contraintes Django ORM ont nécessité des configurations de base de données simulées, malgré l'application étant non persistante.",
          "Une attention particulière a été portée pour s'assurer que le projet ne pouvait pas être mal compris ou mal utilisé comme un outil d'attaque réel.",
        ],
        solutions: [
          "Pipeline de build personnalisé ajouté pour le déploiement Railway, incluant les exigences Django minimales.",
          "Les migrations ont été satisfaites en utilisant des schémas simulés pour répondre aux attentes de Django sans stocker de données réelles.",
          "Considérations éthiques implémentées via des avertissements statiques et des références aux meilleures pratiques—renforçant que la boîte à outils est une simulation contrôlée, pas une plateforme d'exploitation.",
        ]
      },
      webflow: {
        title: "De Webflow au Workflow",
        summary: "Un projet no-code Webflow refactorisé avec l'IA en code propre, sémantique et prêt pour la production — la rapidité alliée à la qualité.",
        description: "Un concept visuel construit dans Webflow, puis raffiné en code de qualité production. Utilisant la refactorisation IA via Cursor IDE, la mise en page exportée a été transformée en une base de code propre, évolutive et accessible—faisant le pont entre la vitesse no-code et la qualité full-code.",
        features: [
          "Refactorisation de code alimentée par l'IA - Transforme le HTML/CSS exporté de Webflow en code propre, sémantique et prêt pour la production en utilisant GPT dans Cursor IDE",
          "Structure HTML5 sémantique - Remplace la mise en page basée sur div générique par des balises sémantiques (section, main, article, etc.) pour l'accessibilité et le SEO.",
          "CSS nettoyé et optimisé - Feuilles de style refactorisées pour une meilleure lisibilité, maintenabilité et cohérence dans les tokens de design et l'espacement.",
          "Copie optimisée pour la conversion - Sections héro, CTAs et microcopie réécrits pour améliorer la clarté, le ton et l'engagement utilisateur",
          "Aperçu local alimenté par Python - Aperçu local alimenté par Python",
          "Contrôle de version via GitHub - Tous les changements de code suivis avec l'historique des commits, les branches et la configuration prête pour la collaboration.",
          "Déploiement rapide via Netlify - Build final hébergé sur Netlify avec déploiement instantané depuis GitHub, supportant les workflows CI."
        ],
        challenges: [
          "Webflow exporte du code avec un nesting <div> non sémantique et un encombrement de classes.",
          "Les assets statiques (images, polices) se désalignent parfois pendant les aperçus locaux",
          "Le manque de support d'import HTML direct dans Webflow limite le round-tripping",
        ],
        solutions: [
          "Structure HTML refactorisée en utilisant GPT pour appliquer des balises sémantiques (section, main, article)",
          "CSS nettoyé et groupé pour une meilleure maintenabilité et lisibilité",
          "En-têtes et CTAs réécrits pour un message plus persuasif, axé sur l'UX.",
          "Python utilisé pour servir les fichiers statiques localement et assurer le mapping correct des assets",
          "Tous les changements versionnés via GitHub pour la traçabilité, et déployés de manière transparente avec Netlify",
        ]
      }
    }
  },
  blog: {
    loading: 'Chargement des articles...',
    error: {
      title: 'Erreur lors du chargement des articles',
      fetchError: 'Impossible de charger les articles. Veuillez réessayer plus tard.',
      tryAgain: 'Réessayer'
    },
    featuredImageAlt: 'Image à la une pour',
    title: 'Insights & Réflexions',
    description: 'Des articles concrets sur l\'ingénierie, la sécurité et la livraison de vrais produits — une pensée claire, sans esbroufe.',
    readMore: 'Lire Plus',
    backToBlog: 'Retour au Blog',
    publishedOn: 'Publié le',
    by: 'par',
    comments: {
      title: 'Commentaires',
      leave: 'Laisser un Commentaire',
      name: 'Nom',
      message: 'Message',
      submit: 'Soumettre',
      success: 'Commentaire soumis avec succès',
      error: 'Erreur lors de la soumission du commentaire'
    },
    share: {
      title: 'Partager cet article',
      twitter: 'Partager sur X (Twitter)',
      facebook: 'Partager sur Facebook',
      linkedin: 'Partager sur LinkedIn',
      copyLink: 'Copier le Lien',
      copied: 'Lien copié !'
    },
    meta: {
      title: 'Insights & Réflexions',
      description: 'Des articles concrets sur l\'ingénierie, la sécurité et la livraison de vrais produits — une pensée claire, sans esbroufe.',
    },
    blog: [
      "Chaque ligne écrite a sa signification.",
      "Le Blog est l'endroit où Half Half Man partage ses pensées, ses leçons et ses histoires du parcours de construction et de création.",
      "Si vous voulez comprendre comment Half Half Man pense, c'est l'endroit idéal pour commencer.",
      "Plongez et découvrez des perspectives sur la technologie, la créativité et la croissance."
    ]
  },
  contact: {
    meta: {
      title: "Contact - Half Half Man",
      description: 'Réservez un appel ou envoyez un message à Half-Half Man — et commencez à construire votre projet comme il faut.'
    },
    title: 'Parlez à Half-Half Man de votre projet — réservez un appel ou envoyez un message, et vous aurez une réponse rapidement.',
    calendly: {
      title: "Planifier un Appel de 30 Minutes",
      beforeYouBook: 'Avant de réserver :',
      bullets: {
        whatHappensLabel: 'Ce qui se passe pendant l\'appel :',
        whatHappens: 'une brève présentation, vos objectifs, le périmètre et les prochaines étapes.',
        whoForLabel: 'Pour qui c\'est fait / pas fait :',
        whoFor: 'nouveaux projets, audits ou améliorations — pas de demandes urgentes « à régler en 5 minutes ».'
      },
      error: {
        title: 'Réserver un appel',
        description: 'Impossible de charger le widget de planification. Utilisez le formulaire de contact ci-dessous ou réservez directement.',
        button: 'Réserver sur Calendly'
      }
    },
    form: {
      title: "Envoyer un Message",
      name: {
        label: "Votre Nom",
        placeholder: "Entrez votre nom complet"
      },
      email: {
        label: "Adresse Email",
        placeholder: "vous@exemple.com"
      },
      subject: {
        label: "Sujet",
        placeholder: "Sujet ou question"
      },
      message: {
        label: "Message",
        placeholder: "Écrivez votre message ici..."
      },
      submit: "Envoyer le Message",
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès !",
      error: "Une erreur s'est produite. Veuillez réessayer.",
      back: "Retour",
      next: "Suivant",
      budget: {
        label: "Fourchette de budget (approximative)",
      },
      projectType: {
        label: "Sur quoi avez-vous besoin d’aide ?",
        options: {
          new_website: "Nouveau site web",
          redesign: "Refonte du site",
          security_review: "Audit de sécurité",
          course_mentoring: "Formation / mentorat",
          other: "Autre chose",
        },
      },
      timeline: {
        label: "Quand souhaitez-vous commencer ?",
        options: {
          asap: "Dès que possible (1–4 semaines)",
          quarter: "Ce trimestre (1–3 mois)",
          flexible: "Flexible (3+ mois)",
        },
      },
      step2Hint: "Des chiffres approximatifs suffisent : ils servent juste à cadrer les attentes.",
      step3Hint: "Donnez un peu de contexte : situation actuelle, objectifs et ce qui ferait de ce projet une réussite.",
      nextSteps: "Prochaines étapes :",
      nextStepsScheduleLabel: "Rendez-vous :",
      nextStepsSchedule: "réservez un appel de 30 minutes pour avancer plus vite.",
      nextStepsEmailLabel: "E-mail :",
      nextStepsEmail: "je répondrai à l’adresse que vous avez indiquée.",
      nextStepsFaqLabel: "FAQ :",
      nextStepsFaq: "consultez les questions fréquentes en attendant.",
      scheduleButton: "Réserver un appel",
      faqButton: "Lire la FAQ",
      sendAnother: "Envoyer un autre message",
      errors: {
        nameRequired: "Le nom est obligatoire",
        nameInvalid: "Veuillez saisir un nom valide",
        emailRequired: "L’e-mail est obligatoire",
        emailInvalid: "Veuillez saisir une adresse e-mail valide",
        subjectRequired: "L’objet est obligatoire",
        subjectInvalid: "Veuillez saisir un objet valide",
        messageRequired: "Le message est obligatoire",
        messageTooShort: "Le message doit contenir au moins 10 caractères",
        projectTypeRequired: "Veuillez choisir un type de projet",
        budgetRangeRequired: "Veuillez choisir une fourchette de budget",
        timelineRequired: "Veuillez choisir un délai",
      },
      validationError: "Veuillez corriger les champs signalés.",
      rateLimit: "Veuillez patienter un peu avant de réessayer.",
      blocked: "Envoi bloqué. Patientez un instant et réessayez."
    },
    contact: [
      "Half Half Man est très désireux de discuter. Si vous souhaitez entrer en contact, vous pouvez envoyer un message ou planifier un appel avec Half Half Man !"
    ]
  },
  common: {
    loading: 'Chargement...',
    error: 'Une erreur est survenue',
    notFound: 'Page non trouvée',
    backHome: 'Retour à l\'Accueil',
    viewLive: 'Voir en Direct',
    viewCode: 'Voir le Code',
    next: 'Suivant',
    prev: 'Précédent',
    close: 'Fermer',
    scrollToExplore: 'Faites défiler pour explorer',
    logoAlt: 'Logo Half Half Man',
    skipToContent: "Aller au contenu"
  },
  faq: {
    meta: {
      title: "FAQ - Half Half Man",
      description: "Trouvez des réponses aux questions courantes sur nos services."
    },
    title: "Questions Fréquemment Posées",
    items: [
      {
        id: "services",
        question: "Quels services proposez-vous ?",
        answer: "Nous proposons du développement web full-stack, du conseil en cybersécurité et des services de maintenance technique. Notre expertise inclut React, Node.js, Python et les tests de sécurité."
      },
      {
        id: "process",
        question: "Quel est votre processus de développement ?",
        answer: "Nous suivons une méthodologie agile avec une communication régulière avec le client. Chaque projet commence par une collecte approfondie des besoins, suivie d'un développement itératif avec un retour et des tests continus."
      },
      {
        id: "security",
        question: "Comment assurez-vous la sécurité dans les projets ?",
        answer: "La sécurité est intégrée dès le début. Nous implémentons les meilleures pratiques comme les directives OWASP, des audits de sécurité réguliers et des tests d'intrusion pour garantir que votre application est protégée contre les vulnérabilités courantes."
      },
      {
        id: "timeline",
        question: "Quelle est la durée typique d'un projet ?",
        answer: "Les délais de projet varient selon la complexité et les besoins. Une application web typique prend 2-3 mois du concept au lancement, avec un support et une maintenance continus par la suite."
      },
      {
        id: "contact",
        question: "Comment puis-je vous contacter ?",
        answer: "Vous pouvez nous joindre via le formulaire de contact sur notre site web ou planifier un appel de consultation de 30 minutes. Nous répondons généralement dans les 24 heures les jours ouvrables."
      },
      {
        id: "maintenance",
        question: "Proposez-vous une maintenance continue ?",
        answer: "Oui, nous proposons des packages de maintenance complets incluant des mises à jour régulières, des correctifs de sécurité, une surveillance des performances et un support technique pour maintenir votre application en bon état de fonctionnement."
      }
    ]
  },
  privacy: {
    meta: {
      title: "Politique de Confidentialité - Half Half Man",
      description: "Découvrez comment nous traitons vos données personnelles avec soin et responsabilité."
    },
    title: "Politique de Confidentialité",
    lastUpdated: "Dernière mise à jour : {{date}}",
    sections: [
      {
        id: "data-collection",
        title: "1. Collecte de Données",
        content: "Nous collectons un minimum d'informations personnelles nécessaires pour fournir nos services. Cela inclut les coordonnées lorsque vous nous contactez, les données techniques pour la fonctionnalité du site web et toute information que vous fournissez volontairement via nos formulaires."
      },
      {
        id: "data-usage",
        title: "2. Utilisation des Données",
        content: "Vos données sont utilisées uniquement à des fins de communication, de prestation de services et d'amélioration de votre expérience. Nous ne vendons ni ne partageons jamais vos informations personnelles avec des tiers sans votre consentement explicite."
      },
      {
        id: "data-protection",
        title: "3. Protection des Données",
        content: "Nous mettons en œuvre des mesures de sécurité conformes aux normes de l'industrie pour protéger vos données. Cela inclut le chiffrement, des serveurs sécurisés et des audits de sécurité réguliers pour prévenir les accès non autorisés."
      },
      {
        id: "cookies",
        title: "4. Cookies & Suivi",
        content: "Notre site web utilise des cookies essentiels pour assurer les fonctionnalités de base. Les outils d'analyse nous aident à comprendre comment les visiteurs utilisent notre site, en respectant toujours vos préférences de confidentialité."
      },
      {
        id: "your-rights",
        title: "5. Vos Droits",
        content: "Vous avez le droit d'accéder, de modifier ou de supprimer vos données personnelles. Contactez-nous à tout moment pour exercer ces droits ou poser des questions sur la confidentialité de vos données."
      },
      {
        id: "updates",
        title: "6. Mises à Jour de la Politique",
        content: "Cette politique de confidentialité peut être mise à jour périodiquement pour refléter les changements dans nos pratiques ou les exigences légales. Nous vous informerons des changements importants."
      }
    ],
    footer: {
      overview: "Cette politique reflète notre engagement à protéger votre vie privée et à maintenir la transparence sur les pratiques de traitement des données.",
      contact: "Pour toute question ou préoccupation relative à la confidentialité, veuillez nous contacter via notre formulaire de contact sécurisé."
    }
  },
  footer: {
    slogan: "Synthèse du Code et de l'Eau",
    navigationTitle: "Navigation",
    connectTitle: "Connecter",
    copyright: "Tous droits réservés.",
    links: {
      home: "Accueil",
      techstack: "Stack Technologique",
      projects: "Projets",
      blog: "Blog",
      contact: "Contact",
      faq: "FAQ",
      privacypolicy: "Politique de Confidentialité"
    },
    cookieSettings: "Paramètres des cookies"
  },
  comingSoon: COMING_SOON.fr,
  chatbot: {
    title: 'Theo',
    welcome: "Bonjour ! Je m'appelle Theo. Je suis votre guide virtuel sur ce site web. Si vous avez des questions sur les projets, les services et la façon de travailler de Half Half Man - je suis là pour vous aider. Pas de précipitation. Pas de bruit. Seulement les réponses dont vous avez besoin.",
    about: [
      "Half Half Man est une philosophie d'équilibre—entre technologie et humanité, logique et créativité.",
      "Notre mission est de créer des solutions numériques qui non seulement fonctionnent parfaitement, mais inspirent et connectent les gens.",
      "Nous croyons que la véritable innovation émerge lorsque le but rencontre la passion, et chaque projet est une opportunité d'avoir un impact significatif.",
      "La vision n'est pas seulement de voir l'avenir, mais de le façonner—une ligne de code réfléchie à la fois."
    ],
    services: 'Nos services sont conçus avec précision et intention. Du développement web à la cybersécurité, chaque solution est conçue pour servir une vision plus grande tout en maintenant l\'excellence technique.',
    projects: 'Nos projets démontrent comment l\'expertise technique peut créer un impact significatif. Chaque implémentation porte à la fois l\'excellence fonctionnelle et une considération réfléchie de son but plus large.',
    options: {
      about: 'Parlez-moi davantage de Half Half Man',
      services: 'Quels services Half Half Man propose-t-il ?',
      blog: 'Puis-je lire quelques réflexions et idées de Half Half Man ?',
      projects: 'Pouvez-vous me montrer des exemples du travail de Half Half Man ?',
      contact: 'Je souhaite vous contacter – comment puis-je joindre Half Half Man ?',
      continue: 'Continuer',
      restart: 'Recommencer'
    },
    flow: {
      about: {
        0: "Half Half Man est une philosophie d'équilibre—entre technologie et humanité, logique et créativité.",
        1: "Notre mission est de créer des solutions numériques qui non seulement fonctionnent parfaitement, mais inspirent et connectent les gens.",
        2: "Nous croyons que la véritable innovation émerge lorsque le but rencontre la passion, et chaque projet est une opportunité d'avoir un impact significatif.",
        3: "La vision n'est pas seulement de voir l'avenir, mais de le façonner—une ligne de code réfléchie à la fois."
      },
      services: {
        0: "Half Half Man propose une gamme de services conçus pour dynamiser votre parcours digital.",
        1: "Du développement web sur mesure à la cybersécurité robuste, chaque solution est adaptée à vos besoins uniques.",
        2: "Notre approche allie excellence technique et compréhension approfondie de vos objectifs business.",
        3: "Découvrez comment nos services peuvent vous aider à obtenir des résultats durables."
      },
      blog: {
        0: "Chaque ligne écrite a sa signification.",
        1: "Le Blog est l'endroit où Half Half Man partage ses pensées, ses leçons et ses histoires du parcours de construction et de création.",
        2: "Si vous voulez comprendre comment Half Half Man pense, c'est l'endroit idéal pour commencer.",
        3: "Plongez et découvrez des perspectives sur la technologie, la créativité et la croissance."
      },
      projects: {
        0: "Découvrez une sélection de projets qui mettent en avant compétence technique et résolution créative de problèmes.",
        1: "Chaque projet est réalisé avec soin, expertise et un accent sur l'impact concret.",
        2: "Voyez comment les idées deviennent réalité grâce à un design réfléchi et un développement robuste."
      },
      contact: {
        0: "Half Half Man est très désireux de discuter. Si vous souhaitez entrer en contact, vous pouvez envoyer un message ou planifier un appel avec Half Half Man !"
      }
    }
  },
  home: {
    hero: {
      primaryCta: "Réserver un appel gratuit de 30 min",
      secondaryCta: "Voir les projets",
    },
    featured: {
      readCaseStudy: "Lire l’étude de cas",
    },
    closing: {
      title: "Vous avez un projet en tête ?",
      subtitle: "Dites à Half Half Man ce que vous construisez. Un appel gratuit de 30 minutes suffit pour le cadrer, repérer les risques et convenir des prochaines étapes.",
      secondaryCta: "Envoyer un message",
    },
  },
  cookies: {
    title: "Cookies et confidentialité",
    intro: "Nous utilisons des cookies nécessaires au fonctionnement du site. Avec votre consentement, nous utilisons aussi des cookies d’analyse (Google Analytics) pour comprendre comment le site est utilisé.",
    readMore: "En savoir plus dans la",
    privacyPolicy: "Politique de confidentialité",
    customize: "Personnaliser",
    hideOptions: "Masquer les options",
    rejectNonEssential: "Refuser les non essentiels",
    acceptAll: "Tout accepter",
    necessary: "Nécessaires",
    necessaryDescription: "Toujours actifs. Indispensables au fonctionnement de base.",
    analytics: "Analyse",
    analyticsDescription: "Nous aident à comprendre l’utilisation et à améliorer le site.",
    enableAnalytics: "Activer les cookies d’analyse",
    savePreferences: "Enregistrer les préférences",
  },
  notFound: {
    title: "Page introuvable",
    description: "La page que vous cherchez n’existe pas (ou a été déplacée).",
    goHome: "Retour à l’accueil",
    viewProjects: "Voir les projets",
  },
  blogPost: {
    loading: "Chargement de l’article...",
    errorTitle: "Erreur de chargement de l’article",
    tryAgain: "Réessayer",
    backToBlog: "Retour au blog",
    byAuthor: "Par {{name}}",
    share: "Partager :",
    shareOn: "Partager sur {{network}}",
    copyLink: "Copier le lien",
    linkCopied: "Lien copié",
    errors: {
      timeout: "L’article met plus de temps que prévu à charger. Veuillez réessayer.",
      generic: "Une erreur est survenue lors du chargement de l’article. Veuillez réessayer.",
      unavailable: "Ce contenu n’est pas disponible ou est mal formaté.",
    },
  },
  seo: {
    home: {
      title: "Half Half Man | Studio de développement web et sécurité",
      description: "Half Half Man conçoit des sites, applications web et mobiles rapides et sécurisés pour fondateurs et équipes : React, Django et sécurité bien faits. Réservez un appel gratuit.",
    },
    techStack: {
      title: "Stack technique : nos outils",
      description: "Les frameworks, plateformes et pratiques de sécurité qu’utilise Half Half Man pour créer des produits web et mobiles rapides et maintenables.",
    },
    techStackDetail: {
      title: "{{category}} : stack technique",
    },
    projects: {
      title: "Projets et études de cas",
      description: "Études de cas d’applications web, d’apps mobiles et d’outils de sécurité réalisés par Half Half Man, des plateformes de streaming aux outils d’apprentissage des langues.",
    },
    projectDetail: {
      title: "{{title}} : étude de cas",
    },
    blog: {
      title: "Blog : ingénierie, sécurité et produit",
      description: "Des articles concrets sur l’ingénierie, la sécurité et la mise en production de vrais produits. Des idées claires, sans effet de mode.",
    },
    contact: {
      title: "Contact : réservez un appel gratuit de 30 min",
      description: "Parlez de votre projet à Half Half Man ou réservez un appel gratuit de 30 minutes. Sites web, applications web et mobiles, audits de sécurité.",
    },
    faq: {
      title: "Questions fréquentes",
      description: "Réponses aux questions courantes sur la collaboration avec Half Half Man : méthode, délais, technologies et support.",
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Comment Half Half Man collecte, utilise et protège vos données personnelles, y compris l’analyse d’audience et le formulaire de contact.",
    },
    notFound: {
      title: "Page introuvable",
      description: "La page que vous cherchez n’existe pas ou a été déplacée.",
    },
  }
};

export default { translation };
