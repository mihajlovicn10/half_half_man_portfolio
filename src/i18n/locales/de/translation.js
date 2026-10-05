import { MINIVOD_ITEMS, PROJECT_DETAIL_EXTRAS, COMING_SOON } from '../minivodLocales.js';

const translation = {
  nav: {
    home: 'Startseite',
    about: 'Über mich',
    services: 'Dienstleistungen',
    techStack: 'Tech Stack',
    projects: 'Projekte',
    blog: 'Blog',
    contact: 'Kontakt',
    more: 'Mehr',
    toggleMenu: 'Menü umschalten',
    dropdown: {
      faq: 'FAQ',
      privacy: 'Datenschutzrichtlinie'
    },
    bookCall: "Gespräch buchen"
  },
  hero: {
    title: 'Brücke zwischen Technologie und Innovation',
    subtitle: 'Full-Stack Entwickler & Sicherheitsspezialist',
    cta: 'Projekte ansehen'
  },
  techStack: {
    meta: {
      title: "Tech Stack - Half Half Man",
      description: "Entdecken Sie die Technologien und Tools, die wir für die Entwicklung hochleistungsfähiger Anwendungen verwenden.",
      categoryDescription: "Entdecken Sie Tools und Technologien im Zusammenhang mit {{category}}."
    },
    systemMap: {
      title: "Systemkarte",
      subtitle: "So verbindet sich der Stack über Frontend, Backend, Security und Ops.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        security: "Security",
        ops: "Ops"
      },
      nodes: {
        reactTailwindVite: "React, Tailwind, Vite",
        webflow: "Webflow",
        djangoNode: "Django / Node",
        xano: "Xano",
        penTesting: "Penetrationstests",
        secureCoding: "Secure Coding",
        deployment: "Deployment",
        monitoring: "Monitoring"
      }
    },
    bestForLabel: "Am besten für:",
    bestFor: {
      mvp: "MVP-Launch",
      educational: "Lernplattform",
      internalTools: "Interne Tools",
      marketingSite: "Marketing-Website",
      securityAudits: "Security Audits",
      securityAutomation: "Security-Automatisierung",
      performance: "Performance-Verbesserungen",
      stability: "Stabilität & Uptime",
      securityHardening: "Security Hardening"
    },
    related: {
      projectsLabel: "Beispielprojekte",
      postsLabel: "Relevante Blogposts",
      seeAllPosts: "Alle Posts ansehen",
      noneYet: "Kommt bald."
    },
    title: "Der Stack hinter der Arbeit",
    subtitle: "Zielgerichtete Tools, präzise Umsetzung, Systeme, die Bestand haben — gewählt nach Ihren Zielen, nicht nach Hype.",
    seeFullStack: "Vollständigen Stack ansehen",
    backToTechStack: "Zurück zum Tech Stack",
    categoryNotFound: "Kategorie nicht gefunden.",
    categories: {
      code: {
        title: "Code-Entwicklung",
        description: "Präzise entwickelter Code und durchdachte Architektur — gebaut, um mit Ihrem Unternehmen zu wachsen, nicht gegen es."
      },
      nocode: {
        title: "No-Code/Low-Code-Lösungen",
        description: "Wenn es auf Geschwindigkeit ankommt, bringen die richtigen No-Code-Tools Ihre Idee schnell an den Start — ohne Abstriche bei der Qualität."
      },
      security: {
        title: "Cybersicherheitspraktiken",
        description: "Sicherheit ist keine nachträgliche Schicht — sie ist in jede Zeile eingebaut und schützt Ihre Daten von Tag eins an."
      },
      optimization: {
        title: "Optimierung & Wartung",
        description: "Leistung und Stabilität von Grund auf — damit Ihr Produkt lange nach dem Launch schnell und online bleibt."
      }
    },
    tools: {
      python: {
        name: "Python",
        description: "Eine leistungsstarke und vielseitige Programmiersprache."
      },
      django: {
        name: "Django",
        description: "Ein hochrangiges Python-Webframework für schnelle Entwicklung."
      },
      restApi: {
        name: "REST API",
        description: "Ein Architekturstil für den Aufbau skalierbarer Webdienste."
      },
      nodejs: {
        name: "Node.js",
        description: "Eine JavaScript-Laufzeitumgebung auf Basis der Chrome V8-Engine."
      },
      express: {
        name: "Express",
        description: "Ein minimalistisches und flexibles Node.js-Webanwendungsframework."
      },
      postgresql: {
        name: "PostgreSQL",
        description: "Ein leistungsstarkes, quelloffenes objektrelationales Datenbanksystem."
      },
      react: {
        name: "React",
        description: "Eine JavaScript-Bibliothek zum Erstellen von Benutzeroberflächen."
      },
      nextjs: {
        name: "Next.js",
        description: "Ein React-Framework mit hybridem statischem und serverseitigem Rendering."
      },
      tailwind: {
        name: "Tailwind CSS",
        description: "Ein nutzenorientiertes CSS-Framework für schnelle UI-Entwicklung."
      },
      burpSuite: {
        name: "Burp Suite",
        description: "Ein leistungsstarkes Toolkit für Sicherheitstests von Webanwendungen."
      },
      metasploit: {
        name: "Metasploit",
        description: "Ein Framework für Penetrationstests zur Ausnutzung von Sicherheitslücken."
      },
      nmap: {
        name: "Nmap",
        description: "Ein Netzwerkscanner für Netzwerkerkundung und Sicherheitsaudits."
      },
      docker: {
        name: "Docker",
        description: "Eine Plattform zur Entwicklung, Auslieferung und Ausführung von Anwendungen in Containern."
      },
      kubernetes: {
        name: "Kubernetes",
        description: "Ein Open-Source-System zur Automatisierung der Bereitstellung und Verwaltung containerisierter Anwendungen."
      },
      git: {
        name: "Git",
        description: "Ein verteiltes Versionskontrollsystem zur Nachverfolgung von Codeänderungen."
      }
    },
    backendSystems: {
      name: "Backend-Systeme",
      description: "Saubere Logik, schnelle Performance – das Rückgrat sicherer, skalierbarer Anwendungen.\nTech: Python, Node.js, Express."
    },
    frontendEngineering: {
      name: "Frontend-Entwicklung",
      description: "Interaktive und intuitive UI-Entwicklung mit skalierbarer Komponentenarchitektur.\nTech: JavaScript, React, Tailwind, Vite"
    },
    apiIntegration: {
      name: "API & Integration",
      description: "Zuverlässige Kommunikation zwischen Systemen durch saubere, RESTful Endpunkte. \nTech: REST API, Axios, Postman"
    },
    databasesPersistence: {
      name: "Datenbanken & Persistenz",
      description: "Strukturierte Daten, optimierte Abfragen und zuverlässige Speicherung für wachsende Systeme. \nTech: PostgreSQL, MySQL, SQLite, Django ORM"
    },
    deploymentArchitecture: {
      name: "Deployment & Architektur",
      description: "Von lokalen Builds zu cloud-bereiten Systemen – bereitstellen, überwachen, skalieren.\nTech: Heroku, Netlify, Vercel, GitHub Actions"
    },
    architectureSystemsThinking: {
      name: "Architektur & Systemdenken",
      description: "Von der Grundstruktur bis zu sauberem Code – Lösungen werden skalierbar, wartbar und mit Langlebigkeit im Sinn entwickelt."
    },
    webflowMastery: {
      name: "Webflow-Beherrschung",
      description: "Pixelgenaue Oberflächen, responsives Design und flüssige Animationen – alles visuell gebaut, bereit für die Produktion im großen Maßstab."
    },
    xanoBackend: {
      name: "Xano Backend",
      description: "Ein leistungsstarkes No-Code-Backend, das sich nahtlos mit Webflow verbindet. Sichere APIs, Benutzer-Authentifizierung und Datenbanklogik – ohne serverseitigen Code zu schreiben."
    },
    wizedIntegrations: {
      name: "Wized-Integrationen",
      description: "Verbinden Sie Webflow mit dynamischen Daten über Wized. Erstellen Sie echte Apps mit bedingter Logik, Nutzerflüssen und Live-Interaktivität – alles ohne traditionelles Frontend-Framework."
    },
    penetrationTesting: {
      name: "Penetrationstests",
      description: "Angriffe simulieren, bevor sie passieren – Schwachstellen identifizieren, die Scanner übersehen, durch manuelle und automatisierte Tests aus Erfahrung."
    },
    securityConsulting: {
      name: "Sicherheitsberatung",
      description: "Sicherheit ist kein Produkt – es ist ein Prozess. Von der Risikoanalyse bis zur Compliance erhalten Sie Unterstützung für fundierte, resiliente Entscheidungen."
    },
    secureCodingAudits: {
      name: "Sicheres Coding & Audits",
      description: "Jede Codezeile wird unter dem Aspekt der Sicherheit geprüft. Statische Analyse, Best Practices und Audits beseitigen Schwachstellen, bevor sie zu Bedrohungen werden."
    },
    performanceOptimization: {
      name: "Performance-Optimierung",
      description: "Vom Frontend-Rendering bis zu Serverantwortzeiten – jede Millisekunde wird für reibungslose, unterbrechungsfreie Erlebnisse optimiert."
    },
    uptimeStability: {
      name: "Verfügbarkeit & Stabilität",
      description: "Half-Half Man überwacht, patcht und wartet Systeme, damit Ihre Plattform online und widerstandsfähig bleibt — Tag für Tag."
    },
    technicalLongevity: {
      name: "Technische Langlebigkeit",
      description: "Mit proaktiver Wartung und skalierbarer Architektur entwickelt sich Ihre Lösung mit Ihrem Unternehmen weiter – ohne Ausfälle."
    }
  },
  common: {
    next: 'Weiter',
    prev: 'Zurück',
    close: 'Schließen',
    scrollToExplore: 'Zum Erkunden scrollen',
    logoAlt: 'Half Half Man Logo',
    skipToContent: "Zum Inhalt springen",
    loading: "Wird geladen…"
  },
  slider: {
    ideas: {
      title: 'Half-Half Man entwickelt die sichere Software, auf die sich Ihr Unternehmen verlässt.',
      subtitle: 'Engineering, Architektur und Sicherheit — als ein verantwortliches System geliefert.',
      button: 'Projekt starten'
    },
    blog: {
      title: 'Sehen Sie, wie Half-Half Man denkt.',
      subtitle: 'Praxisnahe Beiträge über Sicherheit, Architektur und das Ausliefern echter Produkte — ohne Hype.',
      button: 'Zum Blog'
    },
    projects: {
      title: 'Beweise statt Versprechen.',
      subtitle: 'Entdecken Sie echte Produkte, die Half-Half Man entworfen, abgesichert und ausgeliefert hat.',
      button: 'Arbeiten ansehen'
    },
    stack: {
      title: 'Die richtigen Werkzeuge, richtig eingesetzt.',
      subtitle: 'Sehen Sie den Stack hinter den sicheren, leistungsstarken Builds von Half-Half Man.',
      button: 'Tech-Stack entdecken'
    },
    services: {
      title: 'Von der Idee zum sicheren, fertigen Produkt.',
      subtitle: 'Web, Mobile, Backend und Sicherheit — zugeschnitten auf das, was Ihr Unternehmen wirklich braucht.',
      button: 'Leistungen ansehen'
    },
    about: {
      title: 'Wer ist Half Half Man?',
      subtitle: 'Entwickler. Schwimmer. Ein Macher, der lebt, was er codet.',
      button: 'Mehr über mich'
    }
  },
  testimonials: {
    title: 'Echte Kunden. Echte Projekte. Echte Ergebnisse.',
    items: {
      giota: {
        name: 'dr.Giota Gatsi',
        company: 'Lehrerin @ Schule für Neugriechische Sprache an der Aristoteles-Universität Thessaloniki ; SEP @ Hellenische Offene Universität',
        feedback: `Ich hatte das Vergnügen, mit Half Half Man an der Gestaltung und Entwicklung der offiziellen Website für unsere Konferenz zusammenzuarbeiten – und das Ergebnis hat wirklich alle Erwartungen übertroffen.
Er hat das Projekt mit außergewöhnlicher Professionalität, Kreativität und einem tiefen Verständnis für die spezifischen Anforderungen einer akademischen Veranstaltung angegangen. Die Website hat den Geist und den Umfang der Konferenz perfekt eingefangen und den Teilnehmern ein reibungsloses, intuitives und ansprechendes Benutzererlebnis geboten.
Von der Veröffentlichung des Programms bis zur Verwaltung von Abstract-Einreichungen und Anmeldungen war die Plattform robust, sicher und bemerkenswert benutzerfreundlich.
Ich schätze seine Hingabe, Reaktionsfähigkeit und technische Kompetenz sehr und empfehle Half Half Man von ganzem Herzen jeder Institution oder Organisation, die eine erstklassige digitale Präsenz sucht.`
      },
      rastko: {
        name: 'Rastko Vićić',
        company: 'Freelance Framer Developer & Digital Marketing Specialist',
        feedback: `Ich habe aus erster Hand die Tiefe der Expertise hinter Half Half Man erlebt – von Full-Stack-Entwicklung und Systemdesign bis hin zu seinem akribischen Fokus auf Leistung und Sicherheit. Seine Fähigkeit, komplexe Anforderungen in einfache, skalierbare Lösungen zu übersetzen, ist selten. Er ist nicht nur ein Entwickler – er ist ein Ingenieur mit dem Auge eines Designers und der Denkweise eines Strategen.`
      }
    }
  },
  about: {
    title: 'Über Half-Half Man',
    subtitle: 'Mehr als eine Marke — eine disziplinierte Art zu bauen, auf die sich Ihr Unternehmen verlassen kann.',
    blocks: {
      code: {
        title: 'Sinn in jeder Zeile',
        description: 'Half-Half Man schreibt Code mit Absicht — Lösungen, die Ihr echtes Problem lösen, nicht nur eine Demo bestehen.'
      },
      athlete: {
        title: 'Disziplin eines Sportlers',
        description: 'Jahre des Wettkampfschwimmens haben die Disziplin hinter jedem Projekt geprägt: Präzision, Beständigkeit und stetiger Fortschritt, auf den Sie sich verlassen können.'
      },
      design: {
        title: 'Funktion-zuerst-Design',
        description: 'Oberflächen, die klar und wirklich benutzbar sind — damit Ihre Nutzer ein Erlebnis bekommen, das funktioniert, nicht nur gut aussieht.'
      },
      security: {
        title: 'Sicherheit von Anfang an',
        description: 'Sicherheit ist vom ersten Commit an eingebaut, nicht vor dem Launch aufgesetzt — sie schützt Ihre Daten und Ihre Nutzer von Tag eins an.'
      },
      communication: {
        title: 'Klare Kommunikation',
        description: 'Sie wissen jederzeit, wo Ihr Projekt steht — Updates in klarer Sprache, kein Fachjargon, keine Überraschungen.'
      },
      brand: {
        title: 'Zwei Hälften, ein System',
        description: 'Technische Tiefe und sportliche Disziplin als Einheit — die Balance, die gute Absichten in ausgelieferte, zuverlässige Software verwandelt.'
      }
    },
    meta: {
      title: 'Über mich – Half Half Man',
      description: 'Mein Ansatz für Entwicklung, Sicherheit und Innovation – klar, fokussiert und nachhaltig.'
    },
    profileAlt: "Profilfoto von Half Half Man"
  },
  services: {
    title: 'Dienstleistungen',
    subtitle: 'End-to-End-Lösungen — sicher entwickelt, gebaut, um mit Ihrem Unternehmen zu wachsen.',
    webDev: {
      title: 'Web- & Mobile-Entwicklung',
      description: 'Schnelle, sichere Web- und Mobile-Apps rund um Ihre Ziele — von der Marketing-Website bis zum vollständigen plattformübergreifenden Produkt.'
    },
    security: {
      title: 'Cybersicherheit',
      description: 'Penetrationstests und Hardening, die Lücken finden, bevor Angreifer es tun — zum Schutz Ihrer Daten und Nutzer.'
    },
    tools: {
      title: 'Tools & Automatisierung',
      description: 'Maßgeschneiderte Tools, die wiederkehrende Arbeit beseitigen, damit Ihr Team schneller liefert und weniger Zeit verliert.'
    },
    maintenance: {
      title: 'Wartung',
      description: 'Laufende Updates und Monitoring, die Ihre Plattform stabil, aktuell und online halten.'
    },
    performance: {
      title: 'Performance-Optimierung',
      description: 'Audits und Optimierungen, die Ihre App beschleunigen — kürzere Ladezeiten, flüssigeres Erlebnis, bessere Conversions.'
    },
    consulting: {
      title: 'Technische Beratung',
      description: 'Klare Beratung zu Architektur, Stack und Sicherheit — die richtigen Entscheidungen, solange sie noch günstig sind.'
    },
    services: [
      "Ich biete individuelle digitale Services, die auf deine Anforderungen zugeschnitten sind.",
      "Jede Lösung basiert auf fundierter Erfahrung und technischer Klarheit.",
      "Mein Fokus liegt auf Sicherheit, Skalierbarkeit und langfristiger Wartbarkeit.",
      "Wenn du jemanden suchst, der nicht nur umsetzt, sondern mitdenkt – bin ich für dich da."
    ],
    mentorship: {
      title: "Mentoring & Coaching",
      description: "Einzel- und Gruppenmentoring für alle, die in IT, Programmierung oder Cybersicherheit einsteigen wollen, und für Profis, die sich in eine bestimmte Technologie vertiefen möchten.",
    }
  },
  projects: {
    title: 'Beweise, in Produktion',
    subtitle: 'Echte Projekte, die zeigen, wie Half-Half Man entwirft, absichert und ausliefert.',
    viewAll: 'Alle Projekte anzeigen',
    viewProject: 'Projekt öffnen',
    viewDetails: 'Details zeigen',
    featured: 'Hervorgehobenes Projekt',
    projectNotFound: 'Projekt nicht gefunden.',
    backToProjects: '← Zurück zu meinen Projekten',
    list: {
      searchLabel: 'Projekte suchen',
      searchPlaceholder: 'Projekte suchen…',
      clearAll: 'Alles zurücksetzen',
      filters: {
        technology: 'Technologie',
        projectType: 'Projekttyp'
      },
      pagination: {
        pageOf: 'Seite {{page}} von {{total}}'
      },
      noResults: "Keine Projekte entsprechen diesen Filtern."
    },
    categories: {
      all: 'Alle',
      web: 'Webentwicklung',
      security: 'Sicherheit',
      mobile: 'Mobile Apps'
    },
    meta: {
      title: 'Projekte – Half Half Man',
      description: 'Hier zeige ich dir, woran ich gearbeitet habe – echte Softwarelösungen mit Fokus auf Funktion und Sicherheit.'
    },
    detail: {
      technologiesUsed: 'Technologien, die ich verwendet habe',
      keyFeatures: 'Was dieses Projekt besonders macht',
      challenges: 'Was dabei schwierig war',
      solutions: 'Wie ich es gelöst habe',
      projectGallery: 'Projektgalerie',
      viewImage: 'Bild öffnen',
      closeImage: 'Bild schließen',
      previousImage: 'Vorheriges Bild',
      nextImage: 'Nächstes Bild',
      visitGithub: 'Code auf GitHub',
      visitDemo: 'Live-Demo',
      ...PROJECT_DETAIL_EXTRAS.de,
    },
    items: {
      ...MINIVOD_ITEMS.de,
      ecommerce: {
        title: 'Sichere E-Commerce-Plattform',
        description: 'Ein vollständiger Web-Shop mit Login, Admin, Zahlungen und mehr.',
        summary: 'Eine moderne E-Commerce-App, erstellt mit Django, React und PostgreSQL.',
        thumbnail: {
          alt: 'E-Commerce-Startseiten-Miniaturansicht'
        },
        features: [
          'Benutzerauthentifizierung und Profilverwaltung',
          'Produktverwaltung mit Kategorien und Tags',
          'Warenkorb- und Bestellsystem mit Checkout-Prozess',
          'Admin-Dashboard mit Analysen',
          'Responsive UI und Dark-Mode-Unterstützung'
        ],
        challenges: [
          'Synchronisierung der Warenkorb-Logik zwischen Frontend und Backend',
          'Handhabung komplexer Benutzerberechtigungen',
          'Entwurf eines flexiblen Datenbankschemas'
        ],
        solutions: [
          'Redux für State-Management und Django REST für API verwendet',
          'RBAC-Muster mit Django-Gruppen angewendet',
          'Normalisiertes DB-Design mit wiederverwendbaren Modellen'
        ]
      },
      portfolio: {
        title: 'Mein Portfolio',
        summary: 'Eine sichere Full-Stack-Website in React, Tailwind und Sanity — Beweis für saubere Architektur, Geschwindigkeit und Mehrsprachigkeit.',
        description: 'Ich habe mein Portfolio als Full-Stack-Projekt umgesetzt: mit Internationalisierung, Animationen und einem persönlichen virtuellen Assistenten. Alles, was dich durch meine Arbeit führt – minimalistisch, direkt, funktional.',
        features: [
          'Responsives UI mit durchdachtem UX',
          'i18n – ich spreche deine Sprache',
          'Framer Motion für flüssige Übergänge',
          'Virtueller Assistent (Theo) integriert',
          'SEO-ready und schnell geladen',
          'Kontaktformular (Formspree)',
          'Terminbuchung direkt über Calendly'
        ],
        challenges: [
          'Seitenübergänge performant und sauber machen',
          'Sprachversionen wartbar halten',
          'Services Dritter elegant integrieren',
          'Performance auf allen Geräten optimieren'
        ],
        solutions: [
          'Framer Motion für Animationen eingesetzt',
          'i18next zur Übersetzungsverwaltung',
          'Optimierte Assets und Code Splitting',
          'Alle externen Services modular eingebunden'
        ]
      },
      welearngreek: {
        title: 'Griechisch verstehen, spielerisch',
        summary: 'Eine Web-App, die komplexe griechische Grammatik in intuitive Tools verwandelt — wie Half-Half Man echte Produkte rund um echte Nutzer gestaltet.',
        description: 'Diese App ist für alle, die Griechisch nicht büffeln, sondern erleben wollen. Ich habe Tools gebaut wie einen Nomen-Dekliniator, Verbkonjugator, Vokabeltrainer und ein Modul, das griechischstämmige Wörter in anderen Sprachen erklärt. Die Plattform wächst noch – aber das Ziel ist klar: nachhaltiges, freies Lernen für Schüler und Lehrer.',
        features: [
          'Nomen-Dekliniator – alle Fälle automatisch generiert',
          'Verb-Konjugator – übersichtlich nach Zeit und Person',
          'Vokabeltool – speichert neue Wörter mit Aussprache und Übersetzung',
          'Transparente Wörter – zeigt dir, wo Griechisch überall steckt',
          'Interaktiv und praxisnah – für echtes Verstehen statt passives Lesen'
        ],
        challenges: [
          'Komplexe Sprachregeln intuitiv umsetzen',
          'Lernplattform ohne Frontalunterrichtsgefühl',
          'Mehrsprachigkeit vorbereiten (zukünftige Skalierung)',
          'Eigene Engine schützen und korrekt lizenzieren'
        ],
        solutions: [
          'Modulares Django-Backend mit separaten API-Services',
          'React für dynamisches Frontend und reaktive Grammatikdarstellung',
          'PostgreSQL für Vokabelverwaltung und Regelwerke',
          'Sichere Datenspeicherung mit sauberem Zugriff',
          'Regex und Datenmodelle für Morphologie',
          'UX bewusst minimal – Fokus aufs Wesentliche'
        ]
      } ,
      secureaccess: {
        title: 'OAuth entschlüsseln',
        summary: 'Eine klare Demo des OAuth-2.0-Flows — sichere Authentifizierung, richtig konzipiert und erklärt.',
        description: 'Dieses Projekt zeigt den vollständigen Ablauf von OAuth 2.0 – vom Token bis zur Weiterleitung. Ich habe RBAC integriert und dafür gesorgt, dass alles DSGVO-konform und verständlich ist. Ideal als Blueprint für eigene Authentifizierungssysteme.',
        features: [
          'Sichere Auth mit Google OAuth 2.0',
          'Client/Secret als Umgebungsvariablen gespeichert',
          'Trennung zwischen Dev- und Prod-Modus',
          'Minimalistischer Login-Success-Bildschirm',
          'Vollständig getesteter Production-Endpunkt',
          'Alle Redirects korrekt eingerichtet',
          'CSRF, SSL-Redirects und ALLOWED_HOSTS korrekt implementiert'
        ],
        challenges: [
          'Fehler durch falsche Redirects oder gelöschte Client-IDs',
          'Railway speichert Variablen manchmal fehlerhaft',
          'Unklare Fehlermeldungen im Produktivbetrieb',
          '„AuthCanceled“ von social-auth schwer zu debuggen'
        ],
        solutions: [
          'Alle Tokens exakt zwischen GCP, .env und Railway abgeglichen',
          'Redirects in GCP sauber hinterlegt',
          'JSON-Parsing mit korrektem Format sichergestellt',
          'Manual Check im Railway Raw Editor',
          'Erzwinge immer neuen Deploy nach Änderungen',
          'Verzicht auf Tailwind – klassisches HTML/CSS zur vollen Kontrolle',
          'Railway-Logs systematisch zur Fehlerdiagnose genutzt'
        ]
      },
      bughunters: {
        title: 'Ich simuliere den Angriff',
        summary: 'Eine kontrollierte Umgebung, die Penetrationstest-Logik und ethische, verantwortungsvolle Sicherheitspraxis demonstriert.',
        description: 'In dieser App zeige ich, wie Penetrationstests in der Praxis aussehen – mit simulierten Scans, Header-Analysen, Brute-Force-Abläufen und mehr. Alles ist dokumentierbar, exportierbar und klar als Lernwerkzeug gekennzeichnet.',
        features: [
          'Nmap-Port-Scan-Simulation mit echten CLI-Ausgaben',
          'Header-Inspector für Response-Analyse',
          'Brute-Force-Demo auf fiktivem Zielsystem',
          'Export aller Tests als .txt-Datei',
          'Ethik-Disclaimer und Verweise auf Best Practices'
        ],
        challenges: [
          'Railway/Nixpacks erkennt Django nicht automatisch',
          'ORM verlangt Schemas, obwohl keine persistente DB',
          'App darf nicht als echtes Hacking-Tool missverstanden werden'
        ],
        solutions: [
          'Custom Deployment mit Procfile, requirements.txt und runtime.txt',
          'Migrationen mit Mock-Schema gelöst',
          'Ethik-Hinweise sichtbar integriert – Tool dient dem Lernen, nicht dem Exploit'
        ]
      },
      webflow: {
        title: 'Von Webflow zu echtem Code',
        summary: 'Ein No-Code-Webflow-Projekt, mit KI in sauberen, semantischen Produktionscode refaktoriert — Geschwindigkeit trifft Qualität.',
        description: 'Dieses Projekt war ein No-Code-Entwurf, den ich in Produktionscode umgewandelt habe. Mit GPT (Cursor IDE) habe ich die Struktur bereinigt, Styles refaktoriert und die Seite auf Netlify deployt. Schnell, sauber, nachvollziehbar.',
        features: [
          'Refaktorierung via GPT in Cursor IDE',
          'Semantisches HTML5 statt div-Nesting',
          'CSS optimiert für Lesbarkeit und Struktur',
          'Texte für Conversion überarbeitet',
          'Lokale Vorschau via Python',
          'Code versioniert via GitHub',
          'Deployment über Netlify mit CI-Workflow'
        ],
        challenges: [
          'Webflow exportiert unsauberen Code',
          'Assets lokal nicht immer korrekt zugeordnet',
          'Kein HTML-Reimport zurück in Webflow möglich'
        ],
        solutions: [
          'HTML mit GPT refaktoriert (section, main, article usw.)',
          'CSS bereinigt und gruppiert',
          'Headings und Texte neu geschrieben für UX und Klarheit',
          'Python genutzt für korrekte Asset-Zuordnung',
          'Versionskontrolle und Deployment automatisiert via GitHub & Netlify'
        ]
      }
    },
    projects: [
      'Hier findest du eine Auswahl meiner Projekte – alles von mir konzipiert, entwickelt und umgesetzt.',
      'Ich verbinde technisches Können mit klarem Design und praktischer Funktion.',
      'Jedes Projekt hat seine eigene Geschichte – und ich teile sie hier mit dir.'
    ]
  },
  blog: {
    loading: 'Blogbeiträge werden geladen...',
    error: {
      title: 'Fehler beim Laden der Blogbeiträge',
      fetchError: 'Blogbeiträge konnten nicht geladen werden. Bitte versuche es später erneut.',
      tryAgain: 'Erneut versuchen'
    },
    featuredImageAlt: 'Beitragsbild für',
    title: 'Einblicke & Reflexionen',
    readMore: 'Mehr lesen',
    backToBlog: '← Zurück zum Blog',
    publishedOn: 'Veröffentlicht am',
    by: 'von',
    comments: {
      title: 'Kommentare',
      leave: 'Schreib einen Kommentar',
      name: 'Dein Name',
      message: 'Deine Nachricht',
      submit: 'Absenden',
      success: 'Dein Kommentar wurde erfolgreich gesendet.',
      error: 'Beim Senden ist ein Fehler aufgetreten.'
    },
    share: {
      title: 'Teile diesen Beitrag',
      twitter: 'Auf X (Twitter) teilen',
      facebook: 'Auf Facebook teilen',
      linkedin: 'Auf LinkedIn teilen',
      copyLink: 'Link kopieren',
      copied: 'Link kopiert!'
    },
    meta: {
      title: 'Blog – Half Half Man',
      description: 'Praxisnahe Beiträge über Engineering, Sicherheit und das Ausliefern echter Produkte — klares Denken, kein Hype.'
    },
    blog: [
      'Jede Zeile, die ich schreibe, hat ein Ziel.',
      'Im Blog teile ich meine Gedanken, Erfahrungen und Lehren aus meinem Alltag als Entwickler und Gestalter.',
      'Wenn du wissen willst, wie ich denke – hier ist der richtige Ort, um zu beginnen.',
      'Tauche ein in meine Sicht auf Technologie, Kreativität und persönliches Wachstum.'
    ]
  }, 
  
  contact: {
    meta: {
      title: 'Kontakt – Half Half Man',
      description: 'Buchen Sie einen Anruf oder senden Sie Half-Half Man eine Nachricht — und bauen Sie Ihr Projekt von Anfang an richtig.'
    },
    title: 'Erzählen Sie Half-Half Man von Ihrem Projekt — buchen Sie einen Anruf oder senden Sie eine Nachricht, und Sie hören in Kürze zurück.',
    calendly: {
      title: '30 Minuten – dein Termin mit mir',
      beforeYouBook: 'Bevor Sie buchen:',
      bullets: {
        whatHappensLabel: 'Was im Gespräch passiert:',
        whatHappens: 'kurze Vorstellung, Ihre Ziele, Umfang und nächste Schritte.',
        whoForLabel: 'Für wen es geeignet ist / nicht:',
        whoFor: 'neue Projekte, Audits oder Verbesserungen — keine dringenden „in 5 Minuten beheben“-Anfragen.'
      },
      error: {
        title: 'Anruf buchen',
        description: 'Das Planungs-Widget konnte nicht geladen werden. Bitte nutzen Sie das Kontaktformular unten oder buchen Sie direkt.',
        button: 'Auf Calendly buchen'
      }
    },
    form: {
      title: 'Schick mir eine Nachricht',
      name: {
        label: 'Dein Name',
        placeholder: 'Wie heißt du?'
      },
      email: {
        label: 'Deine E-Mail',
        placeholder: 'du@beispiel.de'
      },
      subject: {
        label: 'Betreff',
        placeholder: 'Worum geht\'s?'
      },
      message: {
        label: 'Nachricht',
        placeholder: 'Was möchtest du sagen?'
      },
      submit: 'Absenden',
      sending: 'Wird gesendet...',
      success: 'Deine Nachricht wurde erfolgreich gesendet!',
      error: 'Etwas ist schiefgelaufen. Versuch\'s bitte nochmal.',
      back: "Zurück",
      next: "Weiter",
      budget: {
        label: "Budgetrahmen (ungefähr)",
      },
      projectType: {
        label: "Wobei brauchen Sie Unterstützung?",
        options: {
          new_website: "Neue Website",
          redesign: "Website-Redesign",
          security_review: "Sicherheitsprüfung",
          course_mentoring: "Kurs / Mentoring",
          other: "Etwas anderes",
        },
      },
      timeline: {
        label: "Wann möchten Sie starten?",
        options: {
          asap: "So bald wie möglich (1–4 Wochen)",
          quarter: "Dieses Quartal (1–3 Monate)",
          flexible: "Flexibel (3+ Monate)",
        },
      },
      step2Hint: "Grobe Zahlen genügen – sie helfen nur, Erwartungen abzustimmen.",
      step3Hint: "Geben Sie etwas Kontext: aktueller Stand, Ziele und was das Projekt zum Erfolg macht.",
      nextSteps: "Nächste Schritte:",
      nextStepsScheduleLabel: "Termin:",
      nextStepsSchedule: "buchen Sie ein 30-minütiges Gespräch, wenn es schneller gehen soll.",
      nextStepsEmailLabel: "E-Mail:",
      nextStepsEmail: "Ich antworte an die angegebene Adresse.",
      nextStepsFaqLabel: "FAQ:",
      nextStepsFaq: "lesen Sie in der Zwischenzeit die häufigen Fragen.",
      scheduleButton: "Gespräch buchen",
      faqButton: "FAQ lesen",
      sendAnother: "Weitere Nachricht senden",
      errors: {
        nameRequired: "Name ist erforderlich",
        nameInvalid: "Bitte geben Sie einen gültigen Namen ein",
        emailRequired: "E-Mail ist erforderlich",
        emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
        subjectRequired: "Betreff ist erforderlich",
        subjectInvalid: "Bitte geben Sie einen gültigen Betreff ein",
        messageRequired: "Nachricht ist erforderlich",
        messageTooShort: "Die Nachricht muss mindestens 10 Zeichen lang sein",
        projectTypeRequired: "Bitte wählen Sie eine Projektart",
        budgetRangeRequired: "Bitte wählen Sie einen Budgetrahmen",
        timelineRequired: "Bitte wählen Sie einen Zeitrahmen",
      },
      validationError: "Bitte korrigieren Sie die markierten Felder.",
      rateLimit: "Bitte warten Sie kurz, bevor Sie es erneut versuchen.",
      blocked: "Senden blockiert. Bitte warten Sie einen Moment und versuchen Sie es erneut."
    },
    contact: [
      'Ich freue mich auf dein Feedback. Schreib mir oder buche direkt ein Gespräch – ich melde mich persönlich bei dir.'
    ],
    info: {
      title: "Lieber per E-Mail?",
      location: "Mit Sitz in Griechenland, für Kunden weltweit.",
      replyTime: "Wir antworten an Werktagen innerhalb von 24 Stunden.",
    }
  }, 

  faq: {
    meta: {
      title: "FAQ - Half Half Man",
      description: "Finden Sie Antworten auf häufig gestellte Fragen zu unseren Dienstleistungen."
    },
    title: "Häufig gestellte Fragen",
    items: [
      {
        id: "services",
        question: "Welche Dienstleistungen bieten Sie an?",
        answer: "Wir bieten Full-Stack-Webentwicklung, Cybersicherheitsberatung und technische Wartungsdienste. Unsere Expertise umfasst React, Node.js, Python und Sicherheitstests."
      },
      {
        id: "process",
        question: "Wie sieht Ihr Entwicklungsprozess aus?",
        answer: "Wir folgen einer agilen Methodik mit regelmäßiger Kundenkommunikation. Jedes Projekt beginnt mit einer gründlichen Anforderungsanalyse, gefolgt von iterativer Entwicklung mit kontinuierlichem Feedback und Tests."
      },
      {
        id: "security",
        question: "Wie stellen Sie die Sicherheit in Projekten sicher?",
        answer: "Sicherheit ist von Anfang an integriert. Wir implementieren Best Practices wie OWASP-Richtlinien, regelmäßige Sicherheitsaudits und Penetrationstests, um Ihre Anwendung vor gängigen Schwachstellen zu schützen."
      },
      {
        id: "timeline",
        question: "Wie lange dauert ein typisches Projekt?",
        answer: "Projektzeitpläne variieren je nach Komplexität und Anforderungen. Eine typische Webanwendung benötigt 2-3 Monate von der Konzeption bis zum Launch, mit anschließender laufender Unterstützung und Wartung."
      },
      {
        id: "contact",
        question: "Wie kann ich Sie kontaktieren?",
        answer: "Sie können uns über das Kontaktformular auf unserer Website erreichen oder ein 30-minütiges Beratungsgespräch vereinbaren. Wir antworten in der Regel innerhalb von 24 Stunden an Werktagen."
      },
      {
        id: "maintenance",
        question: "Bieten Sie laufende Wartung an?",
        answer: "Ja, wir bieten umfassende Wartungspakete an, einschließlich regelmäßiger Updates, Sicherheitspatches, Leistungsüberwachung und technischem Support, um Ihre Anwendung reibungslos am Laufen zu halten."
      }
    ]
  },
  privacy: {
    meta: {
      title: "Datenschutzrichtlinie - Half Half Man",
      description: "Erfahren Sie, wie wir Ihre persönlichen Daten mit Sorgfalt und Verantwortung behandeln."
    },
    title: "Datenschutzrichtlinie",
    lastUpdated: "Zuletzt aktualisiert: {{date}}",
    sections: [
      {
        id: "who-we-are",
        title: "1. Wer wir sind",
        content: "Diese Website (half-half-man.com) wird von Half Half Man betrieben, einem Studio für Webentwicklung und Cybersicherheit mit Sitz in Griechenland. Half Half Man ist Verantwortlicher für die in dieser Erklärung beschriebenen personenbezogenen Daten. Bei Fragen oder Anliegen zum Datenschutz schreiben Sie an contact@half-half-man.com.",
      },
      {
        id: "data-we-collect",
        title: "2. Welche Daten wir erheben",
        content: "Wir erheben nur, was wir brauchen. Kontaktformular: Name, E-Mail-Adresse, Betreff, Projektart, Budgetrahmen, Zeitrahmen und Nachricht sowie technische Angaben, die mit dem Formular übermittelt werden (Zeitpunkt, Browsertyp und die Seite, von der Sie kamen). Terminbuchungen: die Angaben, die Sie im Calendly-Kalender machen, etwa Name, E-Mail und Antworten auf Buchungsfragen. Statistik, nur wenn Sie Analyse-Cookies zustimmen: besuchte Seiten, ungefährer Standort, Geräte- und Browsertyp und wie Sie die Website gefunden haben, verknüpft mit einer zufälligen Kennung. Technische Daten: Wie bei jeder Website verarbeitet unser Hosting-Anbieter Ihre IP-Adresse und Anfragedaten, um Seiten auszuliefern und die Website vor Missbrauch zu schützen.",
      },
      {
        id: "purposes",
        title: "3. Wofür wir sie nutzen (Rechtsgrundlage)",
        content: "Um Ihre Anfrage zu beantworten und unsere Leistungen vorzubereiten oder zu erbringen (Art. 6 Abs. 1 lit. b DSGVO: vorvertragliche Maßnahmen auf Ihre Anfrage und Vertragserfüllung). Um zu verstehen, wie die Website genutzt wird, und sie zu verbessern, nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit widerrufen können. Um die Website sicher zu betreiben und Missbrauch zu verhindern (Art. 6 Abs. 1 lit. f DSGVO: unser berechtigtes Interesse). Wir verkaufen Ihre Daten nicht, nutzen sie nicht für Werbung und treffen keine automatisierten Entscheidungen über Sie.",
      },
      {
        id: "providers",
        title: "4. Dienstleister",
        content: "Wir setzen vertrauenswürdige Dienstleister ein, die Daten in unserem Auftrag verarbeiten: Cloudflare (Hosting, Auslieferung und Sicherheit), Formspree (stellt Nachrichten aus dem Kontaktformular zu), Calendly (Terminbuchung), Google Analytics (Website-Statistik, nur mit Ihrer Einwilligung) und Sanity (Blog-Inhalte). Jeder Dienstleister erhält nur die Daten, die er für seine Aufgabe braucht.",
      },
      {
        id: "transfers",
        title: "5. Übermittlung in Drittländer",
        content: "Einige dieser Dienstleister haben ihren Sitz oder Server in den USA. Werden personenbezogene Daten außerhalb des Europäischen Wirtschaftsraums übermittelt, erfolgt dies auf Grundlage des EU-US Data Privacy Framework oder der Standardvertragsklauseln der Europäischen Kommission.",
      },
      {
        id: "retention",
        title: "6. Wie lange wir Daten speichern",
        content: "Anfragen und zugehörige E-Mails: so lange, wie es zur Bearbeitung nötig ist, und bis zu 2 Jahre nach dem letzten Kontakt, sofern ein Vertrag keine längere Aufbewahrung verlangt (zum Beispiel für Rechnungsstellung und Buchhaltung). Statistikdaten: werden nach 14 Monaten automatisch gelöscht. Buchungsdaten: werden in Calendly nur so lange gespeichert, wie es für den Termin und die Nachbereitung nötig ist.",
      },
      {
        id: "cookies",
        title: "7. Cookies und ähnliche Technologien",
        content: "Die Website speichert zwei kleine Angaben in Ihrem Browser, die sie zum Funktionieren braucht: Ihre Cookie-Auswahl und Ihre bevorzugte Sprache. Google-Analytics-Cookies (_ga, _ga_*) werden nur gesetzt, wenn Sie der Statistik zustimmen. Der Calendly-Kalender auf der Kontaktseite wird von Calendly bereitgestellt und kann beim Laden eigene Cookies setzen. Sie können Ihre Auswahl jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern.",
      },
      {
        id: "your-rights",
        title: "8. Ihre Rechte",
        content: "Nach der DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch und Datenübertragbarkeit sowie das Recht, eine Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen. Um diese Rechte auszuüben, schreiben Sie an contact@half-half-man.com; wir antworten innerhalb eines Monats. Außerdem können Sie sich bei der griechischen Datenschutzbehörde (www.dpa.gr) beschweren.",
      },
      {
        id: "security",
        title: "9. Sicherheit",
        content: "Die Website wird ausschließlich über HTTPS mit strengen Sicherheits-Headern ausgeliefert, wir erheben so wenige Daten wie möglich, und Zugriff auf Anfragen haben nur die Personen, die sie bearbeiten.",
      },
      {
        id: "updates",
        title: "10. Änderungen dieser Erklärung",
        content: "Wir können diese Erklärung aktualisieren, wenn sich unsere Leistungen oder die Rechtslage ändern. Das Datum oben zeigt die aktuelle Fassung; wesentliche Änderungen werden auf dieser Seite hervorgehoben.",
      },
    ],
    footer: {
      overview: "Diese Erklärung beschreibt in klaren Worten, welche personenbezogenen Daten diese Website verarbeitet und warum.",
      contact: "Fragen zum Datenschutz? Schreiben Sie an contact@half-half-man.com.",
    }
  },
  footer: {
    slogan: "Synthese von Code und Wasser",
    navigationTitle: "Navigation",
    connectTitle: "Verbinden",
    copyright: "Alle Rechte vorbehalten.",
    links: {
      home: "Startseite",
      techstack: "Tech Stack",
      projects: "Projekte",
      blog: "Blog",
      contact: "Kontakt",
      faq: "FAQ",
      privacypolicy: "Datenschutzrichtlinie"
    },
    cookieSettings: "Cookie-Einstellungen"
  },
  comingSoon: COMING_SOON.de,
  chatbot: {
    title: 'Theo',
    welcome: "Hallo! Mein Name ist Theo. Ich bin dein virtueller Assistent auf dieser Website. Wenn du Fragen zu Projekten, Dienstleistungen oder zur Arbeitsweise von Half Half Man hast – ich bin hier, um zu helfen. Kein Stress. Kein Lärm. Nur die Antworten, die du brauchst.",
    about: [
      "Half Half Man ist eine Philosophie des Gleichgewichts – zwischen Technologie und Menschlichkeit, Logik und Kreativität.",
      "Unsere Mission ist es, digitale Lösungen zu schaffen, die nicht nur einwandfrei funktionieren, sondern auch inspirieren und Menschen verbinden.",
      "Wir glauben, dass wahre Innovation entsteht, wenn Zweck auf Leidenschaft trifft, und jedes Projekt eine Gelegenheit ist, einen bedeutungsvollen Beitrag zu leisten.",
      "Vision bedeutet nicht nur, die Zukunft zu sehen, sondern sie zu gestalten – eine durchdachte Codezeile nach der anderen."
    ],
    services: 'Unsere Dienstleistungen werden mit Präzision und Zielstrebigkeit entwickelt. Von Webentwicklung bis Cybersicherheit – jede Lösung dient einer größeren Vision und höchster technischer Exzellenz.',
    projects: 'Unsere Projekte zeigen, wie technisches Know-how echten Mehrwert schafft. Jede Umsetzung vereint funktionale Exzellenz und durchdachte Zielorientierung.',
    options: {
      about: 'Erzähl mir mehr über Half Half Man',
      services: 'Welche Dienstleistungen bietet Half Half Man an?',
      blog: 'Kann ich einige Gedanken und Einblicke von Half Half Man lesen?',
      projects: 'Kannst du mir Beispiele für die Arbeit von Half Half Man zeigen?',
      contact: 'Ich möchte Kontakt aufnehmen – wie kann ich Half Half Man erreichen?',
      continue: 'Weiter',
      restart: 'Neu starten'
    },
    flow: {
      about: {
        0: 'Half Half Man ist eine Philosophie des Gleichgewichts – zwischen Technologie und Menschlichkeit, Logik und Kreativität.',
        1: 'Unsere Mission ist es, digitale Lösungen zu schaffen, die nicht nur einwandfrei funktionieren, sondern auch inspirieren und Menschen verbinden.',
        2: 'Wir glauben, dass wahre Innovation entsteht, wenn Zweck auf Leidenschaft trifft, und jedes Projekt eine Gelegenheit ist, einen bedeutungsvollen Beitrag zu leisten.',
        3: 'Vision bedeutet nicht nur, die Zukunft zu sehen, sondern sie zu gestalten – eine durchdachte Codezeile nach der anderen.'
      },
      services: {
        0: 'Half Half Man bietet eine Reihe von Dienstleistungen, die Ihre digitale Reise stärken.',
        1: 'Von individueller Webentwicklung bis zu robuster Cybersicherheit – jede Lösung ist auf Ihre Bedürfnisse zugeschnitten.',
        2: 'Unser Ansatz verbindet technische Exzellenz mit einem tiefen Verständnis Ihrer Geschäftsziele.',
        3: 'Entdecken Sie, wie unsere Services Ihnen nachhaltige Ergebnisse bringen können.'
      },
      blog: {
        0: 'Jede geschriebene Zeile hat ihre Bedeutung.',
        1: 'Im Blog teilt Half Half Man Gedanken, Lektionen und Geschichten aus dem Alltag des Entwickelns und Schaffens.',
        2: 'Wenn Sie verstehen möchten, wie Half Half Man denkt, ist dies der ideale Ausgangspunkt.',
        3: 'Tauchen Sie ein und entdecken Sie Perspektiven zu Technologie, Kreativität und Wachstum.'
      },
      projects: {
        0: 'Entdecken Sie eine kuratierte Auswahl an Projekten, die technisches Können und kreative Problemlösung zeigen.',
        1: 'Jedes Projekt wird mit Sorgfalt, Fachwissen und Fokus auf reale Wirkung umgesetzt.',
        2: 'Sehen Sie, wie aus Ideen durch durchdachtes Design und robuste Entwicklung Realität wird.'
      },
      contact: {
        0: 'Half Half Man freut sich auf ein Gespräch. Wenn Sie Kontakt aufnehmen möchten, können Sie eine Nachricht senden oder einen Anruf mit Half Half Man vereinbaren!'
      }
    }
  },
  home: {
    hero: {
      primaryCta: "Kostenloses 30-Min.-Gespräch buchen",
      secondaryCta: "Arbeiten ansehen",
    },
    featured: {
      readCaseStudy: "Fallstudie lesen",
    },
    closing: {
      title: "Sie haben ein Projekt im Kopf?",
      subtitle: "Erzählen Sie Half Half Man, was Sie bauen. Ein kostenloses 30-minütiges Gespräch reicht, um den Umfang zu klären, Risiken zu erkennen und die nächsten Schritte festzulegen.",
      secondaryCta: "Nachricht senden",
    },
    mentorship: {
      title: "Sie wollen in die IT einsteigen oder Ihre Skills ausbauen?",
      text: "Einzel- und Gruppenmentoring in Programmierung, Web- und Mobile-Entwicklung und Cybersicherheit, für Einsteiger, Quereinsteiger und Profis.",
      cta: "Mentoring & Coaching entdecken",
    },
  },
  cookies: {
    title: "Cookies & Datenschutz",
    intro: "Wir verwenden notwendige Cookies für die Funktion der Website. Mit Ihrer Einwilligung nutzen wir außerdem Analyse-Cookies (Google Analytics), um zu verstehen, wie die Website genutzt wird.",
    readMore: "Mehr dazu in der",
    privacyPolicy: "Datenschutzerklärung",
    customize: "Anpassen",
    hideOptions: "Optionen ausblenden",
    rejectNonEssential: "Nicht notwendige ablehnen",
    acceptAll: "Alle akzeptieren",
    necessary: "Notwendig",
    necessaryDescription: "Immer aktiv. Für die Grundfunktionen erforderlich.",
    analytics: "Analyse",
    analyticsDescription: "Hilft uns, die Nutzung zu verstehen und die Website zu verbessern.",
    enableAnalytics: "Analyse-Cookies aktivieren",
    savePreferences: "Einstellungen speichern",
  },
  notFound: {
    title: "Seite nicht gefunden",
    description: "Die gesuchte Seite existiert nicht (oder wurde verschoben).",
    goHome: "Zur Startseite",
    viewProjects: "Projekte ansehen",
  },
  blogPost: {
    loading: "Beitrag wird geladen...",
    errorTitle: "Fehler beim Laden des Beitrags",
    tryAgain: "Erneut versuchen",
    backToBlog: "Zurück zum Blog",
    byAuthor: "Von {{name}}",
    share: "Teilen:",
    shareOn: "Auf {{network}} teilen",
    copyLink: "Link kopieren",
    linkCopied: "Link kopiert",
    errors: {
      timeout: "Der Beitrag lädt länger als erwartet. Bitte versuchen Sie es erneut.",
      generic: "Beim Laden des Beitrags ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      unavailable: "Dieser Inhalt ist nicht verfügbar oder falsch formatiert.",
    },
  },
  seo: {
    home: {
      title: "Half Half Man | Studio für Webentwicklung & Sicherheit",
      description: "Half Half Man entwickelt schnelle, sichere Websites, Web-Apps und mobile Apps für Gründer und Teams: React, Django und Sicherheit richtig gemacht. Kostenloses Gespräch buchen.",
    },
    techStack: {
      title: "Tech-Stack: unsere Werkzeuge",
      description: "Die Frameworks, Plattformen und Sicherheitspraktiken, mit denen Half Half Man schnelle, wartbare Web- und Mobile-Produkte baut.",
    },
    techStackDetail: {
      title: "{{category}}: Tech-Stack",
    },
    projects: {
      title: "Projekte & Fallstudien",
      description: "Fallstudien zu Web-Apps, mobilen Apps und Sicherheitstools von Half Half Man, von Streaming-Plattformen bis zu Sprachlern-Tools.",
    },
    projectDetail: {
      title: "{{title}}: Fallstudie",
    },
    blog: {
      title: "Blog: Entwicklung, Sicherheit & Produkte",
      description: "Praxisnahe Artikel über Entwicklung, Sicherheit und das Ausliefern echter Produkte. Klare Gedanken, kein Hype.",
    },
    contact: {
      title: "Kontakt: kostenloses 30-Min.-Gespräch buchen",
      description: "Erzählen Sie Half Half Man von Ihrem Projekt oder buchen Sie ein kostenloses 30-minütiges Gespräch. Websites, Web-Apps, mobile Apps und Sicherheitsprüfungen.",
    },
    faq: {
      title: "Häufige Fragen",
      description: "Antworten auf häufige Fragen zur Zusammenarbeit mit Half Half Man: Ablauf, Zeitrahmen, Technologien und laufender Support.",
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Wie Half Half Man Ihre personenbezogenen Daten erhebt, nutzt und schützt, einschließlich Analyse und Kontaktformular.",
    },
    notFound: {
      title: "Seite nicht gefunden",
      description: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    },
    thankYou: {
      title: "Vielen Dank",
      description: "Ihre Nachricht wurde gesendet. Half Half Man antwortet an Werktagen innerhalb von 24 Stunden.",
    },
  },
  servicePages: {
    common: {
      allServices: "← Alle Leistungen",
      learnMore: "Mehr erfahren",
      whatYouGet: "Was Sie bekommen",
      goodFitFor: "Passend für",
      howItWorks: "So läuft es ab",
      relatedWork: "Passende Projekte",
      faqTitle: "Fragen",
      process: [
        {
          title: "Kostenloses Erstgespräch",
          text: "Ein 30-minütiges Gespräch, um Ziele, Rahmenbedingungen und Zeitplan zu verstehen.",
        },
        {
          title: "Umfang & Plan",
          text: "Ein klarer schriftlicher Umfang mit Meilensteinen, Risiken und Schätzung, bevor die Arbeit beginnt.",
        },
        {
          title: "Entwicklung & Abstimmung",
          text: "Arbeit in kurzen Iterationen mit regelmäßigen Updates, damit Sie den Fortschritt sehen und früh gegensteuern können.",
        },
        {
          title: "Launch & Support",
          text: "Ein sorgfältiger Release, eine nachvollziehbare Übergabe und Unterstützung nach dem Launch.",
        },
      ],
      topics: "Themen",
    },
    webDev: {
      intro: "Websites, Web-Apps und mobile Apps, die schnell, sicher und leicht erweiterbar sind: von einer fokussierten Unternehmensseite bis zum kompletten plattformübergreifenden Produkt.",
      deliverables: [
        "Eine responsive Website oder Web-App mit React und Django- oder Node-Backend",
        "iOS- und Android-Apps aus einer React-Native-Codebasis, bereit für die Stores",
        "Sicher umgesetzte Anmeldung, Zahlungen und Abos (Stripe, In-App-Käufe)",
        "SEO, Barrierefreiheit und Performance ab dem ersten Release",
      ],
      goodFor: [
        "Gründer, die eine Idee oder einen Prototyp in ein echtes Produkt verwandeln",
        "Kleine Unternehmen, die eine professionelle, schnelle Website brauchen",
        "Teams, die zusätzliche Entwicklungskapazität für ein neues Feature oder eine App brauchen",
      ],
      faq: [
        {
          question: "Wie lange dauert ein typisches Projekt?",
          answer: "Eine fokussierte Website dauert meist einige Wochen. Eine typische Webanwendung braucht je nach Umfang 2–3 Monate von der Idee bis zum Launch.",
        },
        {
          question: "Können Sie mit einer bestehenden Codebasis arbeiten?",
          answer: "Ja. Wir beginnen mit einer kurzen Prüfung von Code und Architektur und legen dann fest, was bleibt, verbessert oder neu gebaut wird.",
        },
        {
          question: "Entwickeln Sie Web und Mobile?",
          answer: "Ja. Web-Apps entstehen mit React, mobile Apps mit React Native, mit demselben Backend und oft einem Großteil gemeinsamer Logik.",
        },
      ],
    },
    security: {
      intro: "Penetrationstests, Sicherheitsprüfungen und Härtung, die Lücken finden, bevor Angreifer es tun, mit klaren Maßnahmen, die Ihr Team umsetzen kann.",
      deliverables: [
        "Penetrationstests von Webanwendungen auf Basis der OWASP Top 10",
        "Sicherheitsprüfung von Code, Authentifizierung und Infrastruktur-Konfiguration",
        "Ein priorisierter Bericht mit klaren, praktischen Maßnahmen",
        "Unterstützung bei der Umsetzung und erneuter Test danach",
      ],
      goodFor: [
        "Produkte kurz vor dem Launch oder mit sensiblen Daten",
        "Teams, die sich auf einen Sicherheitsfragebogen oder ein Audit eines Kunden vorbereiten",
        "Unternehmen, die nach einem Vorfall wissen wollen, wo sie stehen",
      ],
      faq: [
        {
          question: "Was umfasst eine Sicherheitsprüfung?",
          answer: "Tests von Authentifizierung, Zugriffskontrolle, Eingabeverarbeitung, Sitzungen und Konfiguration nach den OWASP-Richtlinien sowie eine Prüfung, wie Secrets und Daten behandelt werden.",
        },
        {
          question: "Beeinträchtigen die Tests meine Live-Website?",
          answer: "Tests werden vorab abgestimmt und so eingegrenzt, dass es keine Ausfälle gibt. Wenn möglich laufen sie gegen eine Staging-Umgebung.",
        },
        {
          question: "Melden Sie nur Probleme oder beheben Sie sie auch?",
          answer: "Beides. Sie erhalten einen priorisierten Bericht, und wir können die Maßnahmen umsetzen oder mit Ihrem Team zusammenarbeiten.",
        },
      ],
    },
    tools: {
      intro: "Maßgeschneiderte Tools und Automatisierung, die wiederkehrende Arbeit abnehmen, Ihre Systeme verbinden und Ihrem Team Zeit zurückgeben.",
      deliverables: [
        "Interne Tools und Dashboards, zugeschnitten auf die Arbeitsweise Ihres Teams",
        "Skripte und Integrationen, die Ihre bestehenden Dienste verbinden",
        "Automatisierte Abläufe für Reports, Datenverarbeitung und Deployments",
        "Dokumentation, damit Ihr Team die Tools betreiben und anpassen kann",
      ],
      goodFor: [
        "Teams, die jede Woche Stunden mit manuellen, wiederkehrenden Aufgaben verlieren",
        "Unternehmen, deren Tools nicht miteinander sprechen",
        "Produkte, die eine zuverlässige Build- und Release-Pipeline brauchen",
      ],
      faq: [
        {
          question: "Was lässt sich automatisieren?",
          answer: "Die meiste wiederkehrende Arbeit mit klaren Regeln: Daten zwischen Systemen übertragen, Reports erstellen, Dateien verarbeiten, Benachrichtigungen und Deployments.",
        },
        {
          question: "Muss ich meine aktuellen Tools ersetzen?",
          answer: "Meist nicht. Automatisierung funktioniert am besten auf den Tools, die Sie schon nutzen, verbunden über deren APIs.",
        },
        {
          question: "Wer betreut die Tools danach?",
          answer: "Sie erhalten dokumentierten, lesbaren Code, den Sie selbst pflegen können, oder wir übernehmen das im Rahmen eines Wartungsplans.",
        },
      ],
    },
    maintenance: {
      intro: "Laufende Updates, Monitoring und Fehlerbehebung, die Ihre Website oder App stabil, sicher und aktuell halten, sodass Probleme auffallen, bevor Ihre Nutzer sie bemerken.",
      deliverables: [
        "Regelmäßige Updates von Abhängigkeiten, Frameworks und Sicherheit",
        "Verfügbarkeits- und Fehler-Monitoring mit schneller Reaktion",
        "Backups und ein getesteter Wiederherstellungsplan",
        "Kleine Verbesserungen und Korrekturen, wenn sich Ihre Anforderungen ändern",
      ],
      goodFor: [
        "Unternehmen, die täglich auf ihre Website oder App angewiesen sind",
        "Produkte, deren ursprünglicher Entwickler nicht mehr verfügbar ist",
        "Teams, die sich auf neue Features statt auf Pflege konzentrieren wollen",
      ],
      faq: [
        {
          question: "Was umfasst ein Wartungsplan?",
          answer: "Regelmäßige Updates und Sicherheitspatches, Monitoring, Backups, technischen Support und ein festes Zeitkontingent für kleine Verbesserungen.",
        },
        {
          question: "Können Sie ein Projekt betreuen, das Sie nicht gebaut haben?",
          answer: "Ja. Wir beginnen mit einer Prüfung, um das Projekt und seine Risiken zu verstehen, und übernehmen dann Updates und Support.",
        },
        {
          question: "Wie schnell reagieren Sie bei Problemen?",
          answer: "Reaktionszeiten werden im Plan festgelegt. Als Richtwert antworten wir an Werktagen innerhalb von 24 Stunden, bei kritischen Problemen schneller.",
        },
      ],
    },
    performance: {
      intro: "Audits und gezielte Optimierungen, die Ihre Website oder App schneller laden und flüssiger wirken lassen, für bessere Rankings und mehr Conversions.",
      deliverables: [
        "Ein Performance-Audit mit Core Web Vitals und echten Nutzerdaten",
        "Schnellere Ladezeiten durch Optimierung von Bildern, Code und Caching",
        "Optimierung von Backend und Datenbankabfragen, wo es sich lohnt",
        "Vorher-nachher-Messungen, damit Sie die Wirkung sehen",
      ],
      goodFor: [
        "Websites mit langsamen Seiten oder schlechten Core-Web-Vitals-Werten",
        "Shops und Landingpages, bei denen Geschwindigkeit den Umsatz beeinflusst",
        "Apps, die mit dem Wachstum langsamer geworden sind",
      ],
      faq: [
        {
          question: "Warum ist die Ladegeschwindigkeit wichtig?",
          answer: "Schnelle Seiten halten Besucher, konvertieren besser und ranken besser: Google nutzt die Core Web Vitals als Rankingsignal.",
        },
        {
          question: "Wie messen Sie die Verbesserung?",
          answer: "Wir messen vorher und nachher mit Labortools und echten Nutzerdaten und fassen die Ergebnisse in einem kurzen Bericht zusammen.",
        },
        {
          question: "Muss meine Website neu gebaut werden?",
          answer: "Selten. Die meisten Verbesserungen entstehen durch gezielte Änderungen an Bildern, Code-Laden, Caching und langsamen Abfragen.",
        },
      ],
    },
    consulting: {
      intro: "Klare, unabhängige Beratung zu Architektur, Technologie und Sicherheit, damit wichtige Entscheidungen früh fallen, solange Änderungen noch günstig sind.",
      deliverables: [
        "Architektur- und Technologieentscheidungen für ein neues Produkt",
        "Prüfung eines bestehenden Systems mit priorisiertem Plan",
        "Beratung zu Sicherheit und Skalierbarkeit vor dem Launch",
        "Eine zweite Meinung zu Angeboten, Schätzungen und Dienstleistern",
      ],
      goodFor: [
        "Nicht-technische Gründer, die einen vertrauenswürdigen Technikpartner brauchen",
        "Teams vor einer großen Entscheidung: neu schreiben, migrieren oder skalieren",
        "Unternehmen, die ein Agenturangebot oder einen Kostenvoranschlag prüfen",
      ],
      faq: [
        {
          question: "Wie läuft eine Beratung ab?",
          answer: "Meist mit einem Gespräch und einer Analyse Ihrer Situation, gefolgt von einer schriftlichen Empfehlung und bei Bedarf weiteren Terminen.",
        },
        {
          question: "Können Sie bei der Wahl des Tech-Stacks helfen?",
          answer: "Ja. Wir empfehlen einen Stack passend zu Ihren Zielen, Ihrem Team, Budget und Zeitplan, nicht nach Trends.",
        },
        {
          question: "Kann die Beratung in die Entwicklung übergehen?",
          answer: "Ja. Viele Projekte beginnen mit Beratung und gehen in die Entwicklung über, aber Sie können den Plan auch mit jedem anderen Team umsetzen.",
        },
      ],
      seeAlso: "Möchten Sie Ihr Team in einer neuen Technologie oder in sicherer Programmierung schulen?",
    },
    mentorship: {
      intro: "Persönliches Mentoring, einzeln oder in kleinen Gruppen, für Einsteiger in IT, Programmierung oder Cybersicherheit und für Profis, die eine bestimmte Technologie beherrschen wollen.",
      deliverables: [
        "Einzel- oder Gruppensitzungen von 60–90 Minuten, online oder vor Ort",
        "Ein persönlicher Lernplan, kurz- oder langfristig, abgestimmt auf Ihre Ziele",
        "Praktische Übungen und echte Projekte statt nur Theorie",
        "Ehrliches Feedback zu Ihrem Code, Ihren Projekten und Ihren nächsten Karriereschritten",
      ],
      goodFor: [
        "Einsteiger, die ihre ersten Schritte in IT und Programmierung machen",
        "Quereinsteiger auf dem Weg in die Softwareentwicklung oder Cybersicherheit",
        "Profis, die sich in eine bestimmte Technologie vertiefen wollen",
        "Technikbegeisterte, die strukturierte, persönliche Begleitung suchen",
      ],
      topics: [
        {
          title: "IT-Grundlagen",
          text: "Wie Computer, Netzwerke, das Internet und Betriebssysteme funktionieren, und die Werkzeuge, die jeder IT-Profi nutzt.",
        },
        {
          title: "Grundlagen von Programmierung & Softwareentwicklung",
          text: "Problemlösung, sauberer Code, Versionsverwaltung mit Git, Tests und wie echte Software entsteht.",
        },
        {
          title: "Programmiersprachen",
          text: "Eine neue Sprache lernen oder eine bekannte vertiefen, von den ersten Schritten bis zu sauberem, professionellem Code.",
        },
        {
          title: "Web- & Mobile-Frameworks",
          text: "Moderne Frameworks wie React, React Native und Django, gelernt an echten Projekten.",
        },
        {
          title: "Cybersicherheit",
          text: "Sicherheitsgrundlagen, häufige Schwachstellen, sichere Programmierung und eine Einführung in Penetrationstests.",
        },
      ],
      process: [
        {
          title: "Kostenloses Erstgespräch",
          text: "Ein 30-minütiges Gespräch über Ihren Hintergrund, Ihre Ziele und das passende Format.",
        },
        {
          title: "Ihr Lernplan",
          text: "Ein kurz- oder langfristiger Plan, ausgehend davon, wo Sie stehen und wohin Sie wollen.",
        },
        {
          title: "Sitzungen",
          text: "Regelmäßige Sitzungen von 60–90 Minuten, einzeln oder in der Gruppe, online oder vor Ort.",
        },
        {
          title: "Übung & Feedback",
          text: "Übungen und Projekte zwischen den Sitzungen, mit Feedback und Anpassungen im Laufe Ihres Fortschritts.",
        },
      ],
      faq: [
        {
          question: "Brauche ich Vorkenntnisse?",
          answer: "Nein. Das Mentoring richtet sich nach Ihrem Ausgangspunkt, vom absoluten Einsteiger bis zum erfahrenen Profi.",
        },
        {
          question: "Finden die Sitzungen online oder vor Ort statt?",
          answer: "Beides ist möglich. Meist finden die Sitzungen online statt; Termine vor Ort werden individuell vereinbart.",
        },
        {
          question: "In welchen Sprachen finden die Sitzungen statt?",
          answer: "Auf Englisch oder Griechisch. Serbisch ist auf Anfrage möglich.",
        },
        {
          question: "Wie lange dauert ein Mentoring?",
          answer: "Das hängt von Ihren Zielen ab. Manchen genügen wenige gezielte Sitzungen, andere folgen über mehrere Monate einem langfristigen Plan. Häufigkeit, Dauer und Konditionen werden nach dem Erstgespräch vereinbart.",
        },
      ],
      closingTitle: "Bereit, loszulegen?",
      closingText: "Buchen Sie ein kostenloses 30-minütiges Erstgespräch. Wir sprechen darüber, wo Sie stehen, wohin Sie wollen und wie Sie am besten dorthin kommen.",
    },
  },
  thankYou: {
    title: "Vielen Dank! Ihre Nachricht ist unterwegs.",
    text: "Wir antworten an Werktagen innerhalb von 24 Stunden an die angegebene E-Mail-Adresse.",
  }
};

export default { translation };
