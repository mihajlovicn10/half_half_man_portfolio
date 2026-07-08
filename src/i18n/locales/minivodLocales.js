/** MiniVod / MiniVod Mobile + related UI strings (non-English). */

export const MINIVOD_ITEMS = {
  it: {
    minivod: {
      title: "Streaming, dall'inizio alla fine",
      summary:
        "Un'app web OTT multilingue per serie brevi premium — React, Django REST, checkout Stripe e un'esperienza di visione pronta per l'abbonamento.",
      description:
        "MiniVod è un prodotto video on demand commerciale realizzato per ViewMini — serie e film brevi premium per il pubblico di lingua inglese, greca e araba. Da uno scaffold frontend assistito dall'IA è nato un sistema di produzione: una SPA React ospitata su Lovable, un'API Django REST su Heroku e un'app iOS nativa con distribuzione beta su TestFlight.",
      features: [
        "Catalogo, ricerca, dettaglio serie e riproduzione episodica con streaming incorporato (SproutVideo / Bunny CDN).",
        "Autenticazione completa — registrazione, accesso, reimpostazione password, OAuth Google/Facebook/Apple e sessioni JWT persistenti.",
        "Monetizzazione tramite abbonamento — Stripe Checkout sul web; acquisti in-app su App Store e Google Play sul mobile.",
        "Esperienza multilingue — inglese, greco e arabo con layout RTL.",
        "Area account — modifica profilo, lista da vedere, cronologia, gestione abbonamento ed eliminazione account.",
        "Client iOS nativo — fatturazione StoreKit, eliminazione account conforme ad Apple e distribuzione beta su TestFlight.",
        "Modello API-first — un unico backend definisce chi può guardare cosa, per client web e mobile.",
        "Conformità e hardening — consenso cookie, security header, rate limiting ed eliminazione account richiesta da Apple.",
      ],
      challenges: [
        "Integrare una codebase UI-first con un'API Django sviluppata in parallelo — sostituire i mock con dati reali in modo incrementale.",
        "Servire l'app web su Lovable, l'ambiente locale e i client iOS nativi da un'unica API con CORS e client OAuth corretti per ogni ambiente.",
        "Percorsi di rilascio indipendenti — deploy web su Lovable, migrazioni API su Heroku e build iOS (Codemagic → TestFlight) con tempistiche separate.",
        "Video di terze parti invece dell'auto-hosting — URL di riproduzione e logica di accesso devono restare coerenti.",
        "Sicurezza JWT su scala — access token a vita breve, rotazione refresh, blacklist e rifiuto rigoroso degli account eliminati.",
      ],
      solutions: [
        "App Django modulari — autenticazione, contenuti, abbonamenti, fatturazione e coinvolgimento dietro un'API REST versionata.",
        "Client React tipizzato — TanStack Query, interceptor Axios, route guard, route lazy-loaded e code splitting dei vendor.",
        "Fatturazione unificata — Stripe sul web; validazione StoreKit 2 JWS su iOS; helper di entitlement condivisi tra i canali.",
        "ActiveUserJWTAuthentication e throttling mirato su endpoint di auth e pagamento.",
        "i18next con commutazione RTL; errori sanificati e security header allineati a OWASP sull'app web ospitata su Lovable.",
      ],
    },
    minivodMobile: {
      title: "Streaming nativo, pronto per gli store",
      summary:
        "App di streaming multipiattaforma per iOS e Android — React Native, acquisti in-app nativi e autenticazione pronta per gli store in EN, EL e AR.",
      description:
        "MiniVod Mobile è il client nativo del catalogo VOD con licenza di ViewMini — film e serie per il pubblico greco, inglese e arabo in oltre 170 regioni App Store e Play. Realizzata in React Native sullo stesso backend Django REST del prodotto web, offre abbonamenti nativi, accesso multi-provider e il livello di conformità richiesto da entrambi gli store.",
      features: [
        "Client di streaming pronto per la produzione, con obiettivo App Store e Google Play, riproduzione episodica e controllo degli accessi.",
        "Monetizzazione nativa — abbonamenti con rinnovo automatico e pass di accesso una tantum tramite App Store e Play Billing.",
        "Accesso flessibile — email/password, Sign in with Apple e Google Sign-In su entrambe le piattaforme.",
        "UX trilingue con supporto RTL — inglese, greco e arabo con rilevamento della lingua del dispositivo.",
        "Conformità store end-to-end — informative privacy, termini di abbonamento, eliminazione account e metadati sui diritti dei contenuti.",
        "UI abbonamenti resiliente — schede piano sempre visibili, anche quando lo store è lento o non disponibile.",
        "Sessioni sicure — token su Keychain, rotazione refresh con blacklist ed eliminazione account in-app.",
      ],
      challenges: [
        "Gate di revisione App Store e Play indipendenti — eliminazione account, IAP e informative di abbonamento bloccano il lancio ciascuno per conto proprio.",
        "Gli IAP nativi funzionano solo con accordi commerciali corretti — conti bancari, fiscali e Paid Applications devono riflettersi in un'interfaccia resiliente.",
        "Carico normativo — verifica trader del Digital Services Act UE e setup di entità legali transfrontaliere (EAU/Grecia).",
        "Rilascio senza toolchain nativa locale — firma, versioning e upload sugli store devono essere riproducibili via CI/CD.",
        "RTL in arabo con pluralizzazione e formattazione locale corrette in navigazione, fatturazione e riproduzione.",
      ],
      solutions: [
        "React Native (nuova architettura) con React Navigation tipizzata, stato Zustand e layer Axios normalizzato.",
        "Facade di fatturazione che astrae store nativo, mock e Stripe — catalogo unificato con validazione ricevute lato backend.",
        "Schermata abbonamenti rinforzata per la review — timeout di fetch, retry inline e link Privacy/EULA sempre visibili.",
        "Pipeline OAuth per Apple e Google; token su Keychain con flusso di eliminazione account testato.",
        "i18next con supporto RTL; build Codemagic per TestFlight e closed testing su Google Play, più harness StoreKit locale.",
      ],
    },
  },
  fr: {
    minivod: {
      title: "Du streaming de bout en bout",
      summary:
        "Une application web OTT multilingue pour des séries courtes premium — React, Django REST, paiement Stripe et une expérience de visionnage prête pour l'abonnement.",
      description:
        "MiniVod est un produit de vidéo à la demande commercial conçu pour ViewMini — des séries et films courts premium pour les publics anglophone, grec et arabe. Parti d'un scaffold frontend assisté par l'IA, le projet est devenu un système de production : une SPA React hébergée sur Lovable, une API Django REST sur Heroku et une application iOS native distribuée en bêta via TestFlight.",
      features: [
        "Catalogue, recherche, fiche série et lecture épisodique avec streaming intégré (SproutVideo / Bunny CDN).",
        "Authentification complète — inscription, connexion, réinitialisation du mot de passe, OAuth Google/Facebook/Apple et sessions JWT persistantes.",
        "Monétisation par abonnement — Stripe Checkout sur le web ; achats intégrés App Store et Google Play sur mobile.",
        "Expérience multilingue — anglais, grec et arabe avec mise en page RTL.",
        "Espace compte — édition du profil, liste de lecture, historique, gestion de l'abonnement et suppression du compte.",
        "Client iOS natif — facturation StoreKit, suppression de compte conforme à Apple et distribution bêta via TestFlight.",
        "Modèle API-first — un seul backend détermine qui peut regarder quoi, pour les clients web et mobiles.",
        "Conformité et durcissement — consentement cookies, en-têtes de sécurité, limitation de débit et suppression de compte exigée par Apple.",
      ],
      challenges: [
        "Intégrer une base de code UI-first avec une API Django développée en parallèle — remplacer progressivement les données fictives par des données réelles.",
        "Servir l'application web sur Lovable, le développement local et les clients iOS natifs depuis une seule API avec CORS et clients OAuth adaptés à chaque environnement.",
        "Cycles de publication indépendants — déploiements web Lovable, migrations API Heroku et builds iOS (Codemagic → TestFlight) sur des calendriers distincts.",
        "Vidéo tierce plutôt qu'auto-hébergée — les URL de lecture et la logique d'accès doivent rester cohérentes.",
        "Sécurité JWT à l'échelle — jetons d'accès de courte durée, rotation du refresh, liste noire et rejet strict des comptes supprimés.",
      ],
      solutions: [
        "Applications Django modulaires — authentification, contenu, abonnements, facturation et engagement derrière une API REST versionnée.",
        "Client React typé — TanStack Query, intercepteurs Axios, gardes de route, routes chargées à la demande et découpage du code fournisseur.",
        "Facturation unifiée — Stripe sur le web ; validation StoreKit 2 JWS sur iOS ; helpers d'habilitation partagés entre les canaux.",
        "ActiveUserJWTAuthentication et limitation ciblée sur les points d'auth et de paiement.",
        "i18next avec bascule RTL ; erreurs assainies et en-têtes de sécurité alignés OWASP sur l'application web hébergée sur Lovable.",
      ],
    },
    minivodMobile: {
      title: "Le streaming natif, livré",
      summary:
        "Application de streaming multiplateforme pour iOS et Android — React Native, achats intégrés natifs et authentification prête pour les stores en EN, EL et AR.",
      description:
        "MiniVod Mobile est le client natif du catalogue VOD sous licence de ViewMini — films et séries pour les publics grec, anglais et arabe dans plus de 170 régions App Store et Play. Développée en React Native sur le même backend Django REST que le produit web, elle offre des abonnements natifs, une connexion multi-fournisseur et le niveau de conformité exigé par les deux stores.",
      features: [
        "Client de streaming prêt pour la production, ciblant l'App Store et Google Play, avec lecture épisodique et contrôle d'accès.",
        "Monétisation native — abonnements à renouvellement automatique et pass d'accès ponctuel via App Store et Play Billing.",
        "Connexion flexible — e-mail/mot de passe, Sign in with Apple et Google Sign-In sur les deux plateformes.",
        "UX trilingue avec prise en charge RTL — anglais, grec et arabe avec détection de la langue de l'appareil.",
        "Conformité store de bout en bout — mentions légales, conditions d'abonnement, suppression de compte et métadonnées de droits sur les contenus.",
        "Interface abonnements résiliente — les offres s'affichent toujours, même lorsque le store est lent ou indisponible.",
        "Sessions sécurisées — jetons dans le Keychain, rotation du refresh avec liste noire et suppression de compte in-app.",
      ],
      challenges: [
        "Passerelles de revue App Store et Play indépendantes — suppression de compte, IAP et mentions d'abonnement bloquent chacune le lancement séparément.",
        "Les IAP natifs ne se résolvent qu'avec les bons accords commerciaux — banque, fiscalité et contrat Paid Applications doivent se refléter dans une interface résiliente.",
        "Charge réglementaire — vérification commerçant Digital Services Act (UE) et montage d'entités légales transfrontalières (EAU/Grèce).",
        "Publication sans toolchain native locale — signature, versioning et envois store doivent être reproductibles via CI/CD.",
        "RTL en arabe avec pluralisation et formatage local corrects dans la navigation, la facturation et la lecture.",
      ],
      solutions: [
        "React Native (nouvelle architecture) avec React Navigation typée, état Zustand et couche Axios normalisée.",
        "Façade de facturation abstrayant store natif, mock et Stripe — catalogue unifié avec validation des reçus côté backend.",
        "Écran abonnements renforcé pour la revue — délais d'attente, nouvelle tentative inline et liens Confidentialité/CGU toujours visibles.",
        "Pipeline OAuth pour Apple et Google ; stockage Keychain avec flux de suppression de compte testé.",
        "i18next avec support RTL ; builds Codemagic pour TestFlight et tests fermés Google Play, plus harness StoreKit local.",
      ],
    },
  },
  es: {
    minivod: {
      title: "Streaming de extremo a extremo",
      summary:
        "Una aplicación web OTT multilingüe para series breves premium — React, Django REST, pago con Stripe y una experiencia de visionado lista para suscripciones.",
      description:
        "MiniVod es un producto comercial de vídeo bajo demanda creado para ViewMini — series y películas breves premium para audiencias en inglés, griego y árabe. Lo que empezó como un scaffold frontend asistido por IA se convirtió en un sistema de producción: una SPA React alojada en Lovable, una API Django REST en Heroku y una app iOS nativa con distribución beta en TestFlight.",
      features: [
        "Catálogo, búsqueda, detalle de series y reproducción por episodios con streaming embebido (SproutVideo / Bunny CDN).",
        "Autenticación completa — registro, inicio de sesión, restablecimiento de contraseña, OAuth de Google/Facebook/Apple y sesiones JWT persistentes.",
        "Monetización por suscripción — Stripe Checkout en la web; compras in-app en App Store y Google Play en móvil.",
        "Experiencia multilingüe — inglés, griego y árabe con diseño RTL.",
        "Área de cuenta — edición de perfil, lista de seguimiento, historial, gestión de suscripción y eliminación de cuenta.",
        "Cliente iOS nativo — facturación StoreKit, eliminación de cuenta conforme a Apple y distribución beta en TestFlight.",
        "Modelo API-first — un solo backend decide quién puede ver qué, para clientes web y móviles.",
        "Cumplimiento y endurecimiento — consentimiento de cookies, cabeceras de seguridad, limitación de tasa y eliminación de cuenta exigida por Apple.",
      ],
      challenges: [
        "Integrar una base de código UI-first con una API Django desarrollada en paralelo — sustituir mocks por datos reales de forma incremental.",
        "Servir la app web en Lovable, el entorno local y los clientes iOS nativos desde una sola API con CORS y clientes OAuth correctos por entorno.",
        "Ciclos de publicación independientes — despliegues web en Lovable, migraciones API en Heroku y builds iOS (Codemagic → TestFlight) con calendarios separados.",
        "Vídeo de terceros en lugar de autoalojamiento — las URL de reproducción y la lógica de acceso deben mantenerse coherentes.",
        "Seguridad JWT a escala — tokens de acceso de corta duración, rotación de refresh, lista negra y rechazo estricto de cuentas eliminadas.",
      ],
      solutions: [
        "Apps Django modulares — autenticación, contenido, suscripciones, facturación y engagement detrás de una API REST versionada.",
        "Cliente React tipado — TanStack Query, interceptores Axios, guardas de ruta, rutas con carga diferida y división de código de vendors.",
        "Facturación unificada — Stripe en la web; validación StoreKit 2 JWS en iOS; helpers de derechos compartidos entre canales.",
        "ActiveUserJWTAuthentication y limitación de velocidad en endpoints de auth y pago.",
        "i18next con conmutación RTL; errores saneados y cabeceras de seguridad alineadas con OWASP en la app web alojada en Lovable.",
      ],
    },
    minivodMobile: {
      title: "Streaming nativo, en producción",
      summary:
        "App de streaming multiplataforma para iOS y Android — React Native, compras in-app nativas y autenticación lista para las tiendas en EN, EL y AR.",
      description:
        "MiniVod Mobile es el cliente nativo del catálogo VOD con licencia de ViewMini — películas y series para audiencias griega, inglesa y árabe en más de 170 regiones de App Store y Play. Construida en React Native sobre el mismo backend Django REST que el producto web, ofrece suscripciones nativas, inicio de sesión multiproveedor y el nivel de cumplimiento que exigen ambas tiendas.",
      features: [
        "Cliente de streaming listo para producción, orientado a App Store y Google Play, con reproducción episódica y control de acceso.",
        "Monetización nativa — suscripciones auto-renovables y pases de acceso único mediante App Store y Play Billing.",
        "Inicio de sesión flexible — correo/contraseña, Sign in with Apple y Google Sign-In en ambas plataformas.",
        "UX trilingüe con soporte RTL — inglés, griego y árabe con detección del idioma del dispositivo.",
        "Cumplimiento de tiendas de extremo a extremo — avisos de privacidad, términos de suscripción, eliminación de cuenta y metadatos de derechos de contenido.",
        "Interfaz de suscripciones resiliente — las tarjetas de planes siempre se muestran, incluso cuando la tienda es lenta o no está disponible.",
        "Sesiones seguras — tokens en Keychain, rotación de refresh con lista negra y eliminación de cuenta en la app.",
      ],
      challenges: [
        "Revisiones independientes de App Store y Play — eliminación de cuenta, IAP y divulgaciones de suscripción bloquean el lanzamiento por separado.",
        "Los IAP nativos solo funcionan con acuerdos comerciales correctos — banca, impuestos y contrato Paid Applications deben reflejarse en una interfaz resiliente.",
        "Carga regulatoria — verificación de comerciante del Digital Services Act (UE) y configuración de entidades legales transfronterizas (EAU/Grecia).",
        "Publicación sin toolchain nativa local — firma, versionado y subidas a tiendas deben ser reproducibles mediante CI/CD.",
        "RTL en árabe con pluralización y formato local correctos en navegación, facturación y reproducción.",
      ],
      solutions: [
        "React Native (nueva arquitectura) con React Navigation tipada, estado Zustand y capa Axios normalizada.",
        "Fachada de facturación que abstrae tienda nativa, mock y Stripe — catálogo unificado con validación de recibos en el backend.",
        "Pantalla de suscripciones reforzada para revisión — tiempos de espera, reintento inline y enlaces de Privacidad/EULA siempre visibles.",
        "Pipeline OAuth para Apple y Google; almacenamiento en Keychain con flujo de eliminación de cuenta probado.",
        "i18next con soporte RTL; builds Codemagic para TestFlight y pruebas cerradas en Google Play, más harness StoreKit local.",
      ],
    },
  },
  de: {
    minivod: {
      title: "Streaming von Anfang bis Ende",
      summary:
        "Eine mehrsprachige OTT-Web-App für Premium-Kurzserien — React, Django REST, Stripe-Checkout und ein abonnementfertiges Viewer-Erlebnis.",
      description:
        "MiniVod ist ein kommerzielles Video-on-Demand-Produkt für ViewMini — Premium-Kurzserien und Filme für englisch-, griechisch- und arabischsprachige Zielgruppen. Aus einem KI-gestützten Frontend-Scaffold entstand ein Produktionssystem: eine auf Lovable gehostete React-SPA, eine Django-REST-API auf Heroku und eine native iOS-App mit TestFlight-Beta-Verteilung.",
      features: [
        "Katalog, Suche, Seriendetails und episodische Wiedergabe mit eingebettetem Streaming (SproutVideo / Bunny CDN).",
        "Vollständige Authentifizierung — Registrierung, Login, Passwort-Reset, Google-/Facebook-/Apple-OAuth und persistente JWT-Sitzungen.",
        "Abo-Monetarisierung — Stripe Checkout im Web; In-App-Käufe im App Store und bei Google Play auf Mobilgeräten.",
        "Mehrsprachige UX — Englisch, Griechisch und Arabisch mit RTL-Layout.",
        "Account-Bereich — Profilbearbeitung, Merkliste, Verlauf, Abo-Verwaltung und Kontolöschung.",
        "Nativer iOS-Client — StoreKit-Abrechnung, Apple-konforme Kontolöschung und TestFlight-Beta-Verteilung.",
        "API-first-Berechtigungsmodell — ein Backend entscheidet, wer was abspielen darf, für Web- und Mobile-Clients.",
        "Compliance und Härtung — Cookie-Einwilligung, Security-Header, Rate Limiting und von Apple geforderte Kontolöschung.",
      ],
      challenges: [
        "Integration einer UI-first-Codebase mit parallel entwickelter Django-API — schrittweiser Ersatz von Mock-Daten durch Live-Daten.",
        "Bereitstellung der Lovable-Web-App, lokaler Entwicklung und nativer iOS-Clients über eine API mit korrektem CORS und OAuth-Clients pro Umgebung.",
        "Unabhängige Release-Pfade — Lovable-Web-Deploys, Heroku-API-Migrationen und iOS-Builds (Codemagic → TestFlight) mit getrennten Zeitplänen.",
        "Video von Drittanbietern statt Self-Hosting — Wiedergabe-URLs und Zugriffslogik müssen konsistent bleiben.",
        "JWT-Sicherheit im großen Maßstab — kurzlebige Access Tokens, Refresh-Rotation, Blacklist und strikte Ablehnung gelöschter Konten.",
      ],
      solutions: [
        "Modulare Django-Apps — Authentifizierung, Inhalte, Abonnements, Abrechnung und Engagement hinter einer versionierten REST-API.",
        "Typisierter React-Client — TanStack Query, Axios-Interceptors, Route Guards, lazy geladene Routen und Vendor-Code-Splitting.",
        "Einheitliche Abrechnung — Stripe im Web; StoreKit-2-JWS-Validierung auf iOS; gemeinsame Entitlement-Helfer über alle Kanäle.",
        "ActiveUserJWTAuthentication und gezieltes Throttling auf Auth- und Zahlungsendpunkten.",
        "i18next mit RTL-Umschaltung; bereinigte Fehler und OWASP-konforme Security-Header auf der Lovable-gehosteten Web-App.",
      ],
    },
    minivodMobile: {
      title: "Native Streams, ausgeliefert",
      summary:
        "Cross-Platform-Streaming-App für iOS und Android — React Native, native In-App-Käufe und store-fertige Auth in EN, EL und AR.",
      description:
        "MiniVod Mobile ist der native Client für ViewMinis lizenzierten VOD-Katalog — Filme und Serien für griechische, englische und arabische Zielgruppen in über 170 App-Store- und Play-Regionen. In React Native auf derselben Django-REST-Backend wie das Web-Produkt gebaut, liefert sie native Abonnements, Multi-Provider-Anmeldung und die Compliance-Anforderungen beider Stores.",
      features: [
        "Produktionsreifer Streaming-Client für App Store und Google Play mit episodischer Wiedergabe und Entitlement-Gating.",
        "Native Monetarisierung — automatisch verlängernde Abos und Einmal-Zugangspässe über App Store und Play Billing.",
        "Flexible Anmeldung — E-Mail/Passwort, Sign in with Apple und Google Sign-In auf beiden Plattformen.",
        "Dreisprachige RTL-fähige UX — Englisch, Griechisch und Arabisch mit Erkennung der Gerätesprache.",
        "Store-Compliance durchgängig — Datenschutzhinweise, Abo-Bedingungen, Kontolöschung und Metadaten zu Inhaltsrechten.",
        "Resiliente Abo-Oberfläche — Tarifkarten werden immer angezeigt, auch wenn der Store langsam oder nicht verfügbar ist.",
        "Sichere Sitzungen — Keychain-gespeicherte Tokens, Refresh-Rotation mit Blacklist und In-App-Kontolöschung.",
      ],
      challenges: [
        "Unabhängige App-Store- und Play-Review-Hürden — Kontolöschung, IAP und Abo-Offenlegungen blockieren den Start jeweils für sich.",
        "Native IAP funktionieren nur mit korrekten Handelsvereinbarungen — Banking, Steuern und Paid-Applications-Setup müssen in resilienter UI abbildbar sein.",
        "Regulatorischer Aufwand — EU-Digital-Services-Act-Händlerverifizierung und grenzüberschreitende Rechtsträger (VAE/Griechenland).",
        "Auslieferung ohne lokale native Toolchain — Signierung, Versionierung und Store-Uploads müssen per CI/CD reproduzierbar sein.",
        "Arabisches RTL mit korrekter Pluralisierung und Locale-Formatierung in Navigation, Abrechnung und Wiedergabe.",
      ],
      solutions: [
        "React Native (neue Architektur) mit typisierter React Navigation, Zustand-State und normalisierter Axios-Schicht.",
        "Billing-Fassade für nativen Store, Mock und Stripe — einheitlicher Katalog mit Backend-Belegvalidierung.",
        "Abo-Screen für Review gehärtet — Fetch-Timeout, Inline-Retry und stets sichtbare Privacy-/EULA-Links.",
        "OAuth-Pipeline für Apple und Google; Keychain-Speicherung mit getestetem Kontolöschungs-Flow.",
        "i18next mit RTL-Unterstützung; Codemagic-Builds für TestFlight und Google-Play-Closed-Testing plus lokales StoreKit-Harness.",
      ],
    },
  },
  el: {
    minivod: {
      title: "Streaming, αρχή μέχρι τέλος",
      summary:
        "Μια πολύγλωσση OTT web εφαρμογή για premium σύντομες σειρές — React, Django REST, checkout Stripe και εμπειρία προβολής έτοιμη για συνδρομές.",
      description:
        "Το MiniVod είναι εμπορικό προϊόν video on demand για τη ViewMini — premium σύντομες σειρές και ταινίες για αγγλόφωνο, ελληνόφωνο και αραβόφωνο κοινό. Από ένα AI-assisted frontend scaffold εξελίχθηκε σε σύστημα παραγωγής: React SPA στο Lovable, Django REST API στο Heroku και native εφαρμογή iOS με διανομή beta μέσω TestFlight.",
      features: [
        "Κατάλογος, αναζήτηση, λεπτομέρειες σειράς και επεισοδιακή αναπαραγωγή με ενσωματωμένο streaming (SproutVideo / Bunny CDN).",
        "Πλήρης ταυτοποίηση — εγγραφή, σύνδεση, επαναφορά κωδικού, OAuth Google/Facebook/Apple και μόνιμες JWT συνεδρίες.",
        "Μονετização συνδρομών — Stripe Checkout στο web· αγορές in-app στο App Store και Google Play στο mobile.",
        "Πολύγλωσση εμπειρία — αγγλικά, ελληνικά και αραβικά με RTL διάταξη.",
        "Κέντρο λογαριασμού — επεξεργασία προφίλ, λίστα παρακολούθησης, ιστορικό, διαχείριση συνδρομής και διαγραφή λογαριασμού.",
        "Native client iOS — χρέωση StoreKit, διαγραφή λογαριασμού σύμφωνα με την Apple και διανομή beta TestFlight.",
        "Μοντέλο API-first — ένα backend αποφασίζει ποιος βλέπει τι, για web και mobile clients.",
        "Συμμόρφωση και σκλήρυνση — συναίνεση cookies, security headers, rate limiting και διαγραφή λογαριασμού όπως απαιτεί η Apple.",
      ],
      challenges: [
        "Ενσωμάτωση codebase UI-first με Django API που χτίστηκε παράλληλα — σταδιακή αντικατάσταση mocks με live δεδομένα.",
        "Παροχή της web εφαρμογής στο Lovable, local dev και native iOS clients από ένα API με σωστό CORS και OAuth clients ανά περιβάλλον.",
        "Ανεξάρτητες διαδρομές κυκλοφορίας — deploys Lovable, migrations Heroku και iOS builds (Codemagic → TestFlight) σε χωριστά χρονοδιαγράμματα.",
        "Βίντεο τρίτων αντί για self-hosting — URLs αναπαραγωγής και λογική πρόσβασης πρέπει να παραμένουν συνεπείς.",
        "Ασφάλεια JWT σε κλίμακα — σύντομα access tokens, refresh rotation, blacklist και αυστηρή απόρριψη διαγραμμένων λογαριασμών.",
      ],
      solutions: [
        "Modular Django apps — authentication, content, subscriptions, billing και engagement πίσω από versioned REST API.",
        "Typed React client — TanStack Query, Axios interceptors, route guards, lazy routes και vendor code splitting.",
        "Ενιαία χρέωση — Stripe στο web· StoreKit 2 JWS validation στο iOS· κοινά entitlement helpers σε όλα τα κανάλια.",
        "ActiveUserJWTAuthentication και στοχευμένο throttling σε auth και payment endpoints.",
        "i18next με RTL εναλλαγή· sanitized errors και OWASP-aligned security headers στην web εφαρμογή στο Lovable.",
      ],
    },
    minivodMobile: {
      title: "Native streaming, έτοιμο για τα stores",
      summary:
        "Cross-platform streaming εφαρμογή για iOS και Android — React Native, native in-app αγορές και έτοιμη για stores auth σε EN, EL και AR.",
      description:
        "Το MiniVod Mobile είναι το native client για τον αδειοδοτημένο VOD κατάλογο της ViewMini — ταινίες και σειρές για ελληνόφωνο, αγγλόφωνο και αραβόφωνο κοινό σε 170+ περιοχές App Store και Play. Χτισμένο σε React Native πάνω στο ίδιο Django REST backend με το web προϊόν, προσφέρει native συνδρομές, multi-provider σύνδεση και το επίπεδο συμμόρφωσης που απαιτούν και τα δύο stores.",
      features: [
        "Production-ready streaming client για App Store και Google Play με επεισοδιακή αναπαραγωγή και entitlement gating.",
        "Native μονετização — αυτόματα ανανεούμενες συνδρομές και εφάπαξ passes μέσω App Store και Play Billing.",
        "Ευέλικτη σύνδεση — email/κωδικός, Sign in with Apple και Google Sign-In και στις δύο πλατφόρμες.",
        "Τρίγλωσση RTL-aware UX — αγγλικά, ελληνικά και αραβικά με ανίχνευση γλώσσας συσκευής.",
        "End-to-end store compliance — privacy disclosures, όροι συνδρομής, διαγραφή λογαριασμού και metadata δικαιωμάτων περιεχομένου.",
        "Ανθεκτικό UI συνδρομών — οι κάρτες πλάνων εμφανίζονται πάντα, ακόμη κι όταν το store είναι αργό ή μη διαθέσιμο.",
        "Ασφαλείς συνεδρίες — tokens στο Keychain, refresh rotation με blacklist και in-app διαγραφή λογαριασμού.",
      ],
      challenges: [
        "Ανεξάρτητες πύλες αξιολόγησης App Store και Play — διαγραφή λογαριασμού, IAP και disclosures συνδρομών μπλοκάρουν το launch ξεχωριστά.",
        "Τα native IAP λειτουργούν μόνο με σωστές εμπορικές συμφωνίες — τραπεζικά, φορολογικά και Paid Applications setup πρέπει να αντικατοπτρίζονται σε resilient UI.",
        "Κανονιστικό βάρος — επαλήθευση trader Digital Services Act (ΕΕ) και διασυνοριακή νομική οντότητα (ΗΑΕ/Ελλάδα).",
        "Κυκλοφορία χωρίς τοπικό native toolchain — υπογραφή, versioning και store uploads πρέπει να είναι αναπαραγώγιμα μέσω CI/CD.",
        "Αραβικό RTL με σωστή πληθυντικότητα και locale formatting σε navigation, billing και playback.",
      ],
      solutions: [
        "React Native (νέα αρχιτεκτονική) με typed React Navigation, Zustand state και normalized Axios layer.",
        "Billing facade για native store, mock και Stripe — ενιαίος κατάλογος με backend receipt validation.",
        "Οθόνη συνδρομών ενισχυμένη για review — fetch timeouts, inline retry και πάντα ορατοί σύνδεσμοι Privacy/EULA.",
        "OAuth pipeline για Apple και Google· Keychain αποθήκευση με δοκιμασμένο account-deletion flow.",
        "i18next με RTL υποστήριξη· Codemagic builds για TestFlight και Google Play closed testing, συν τοπικό StoreKit harness.",
      ],
    },
  },
  sr: {
    minivod: {
      title: "Striming, od početka do kraja",
      summary:
        "Višejezična OTT web aplikacija za premium kratke serije — React, Django REST, Stripe naplata i iskustvo gledanja spremno za pretplatu.",
      description:
        "MiniVod je komercijalni video-on-demand proizvod napravljen za ViewMini — premium kratke serije i filmove za englesku, grčku i arapsku publiku. Od AI-asistiranog frontend scaffolda izrastao je produkcioni sistem: React SPA hostovan na Lovable-u, Django REST API na Heroku-u i native iOS aplikacija sa TestFlight beta distribucijom.",
      features: [
        "Katalog, pretraga, detalji serije i epizodna reprodukcija sa ugrađenim strimingom (SproutVideo / Bunny CDN).",
        "Potpuna autentifikacija — registracija, prijava, reset lozinke, Google/Facebook/Apple OAuth i JWT sesije.",
        "Monetizacija pretplatom — Stripe Checkout na webu; in-app kupovine na App Store-u i Google Play-u na mobilnom.",
        "Višejezično iskustvo — engleski, grčki i arapski sa RTL rasporedom.",
        "Centar naloga — izmena profila, lista za gledanje, istorija, upravljanje pretplatom i brisanje naloga.",
        "Native iOS klijent — StoreKit naplata, brisanje naloga u skladu sa Apple pravilima i TestFlight beta distribucija.",
        "API-first model prava — jedan backend odlučuje ko šta može da gleda, za web i mobilne klijente.",
        "Usaglašenost i ojačanje — saglasnost za kolačiće, security headeri, rate limiting i brisanje naloga koje Apple zahteva.",
      ],
      challenges: [
        "Integracija UI-first koda sa Django API-jem razvijanim paralelno — postepena zamena mock podataka pravim podacima.",
        "Opsluživanje web aplikacije na Lovable-u, lokalnog razvoja i native iOS klijenata sa jednog API-ja sa ispravnim CORS-om i OAuth klijentima po okruženju.",
        "Nezavisni release tokovi — Lovable web deploy-i, Heroku API migracije i iOS build-ovi (Codemagic → TestFlight) na odvojenim rasporedima.",
        "Video trećih strana umesto self-hostinga — URL-ovi reprodukcije i logika pristupa moraju ostati dosledni.",
        "JWT bezbednost u velikom obimu — kratkotrajni access tokeni, refresh rotacija, blacklist i strogo odbijanje obrisanih naloga.",
      ],
      solutions: [
        "Modularne Django aplikacije — autentifikacija, sadržaj, pretplate, naplata i angažovanje iza verzionisanog REST API-ja.",
        "Tipizovan React klijent — TanStack Query, Axios interceptor-i, route guard-ovi, lazy rute i code splitting vendor paketa.",
        "Ujedinjena naplata — Stripe na webu; StoreKit 2 JWS validacija na iOS-u; zajednički entitlement helper-i na svim kanalima.",
        "ActiveUserJWTAuthentication i ciljano ograničavanje na auth i payment endpoint-ima.",
        "i18next sa RTL prebacivanjem; sanitizovane greške i OWASP usklađeni security headeri na Lovable hostovanoj web aplikaciji.",
      ],
    },
    minivodMobile: {
      title: "Native striming, spreman za prodavnice",
      summary:
        "Cross-platform striming aplikacija za iOS i Android — React Native, native in-app kupovine i autentifikacija spremna za prodavnice na EN, EL i AR.",
      description:
        "MiniVod Mobile je native klijent za ViewMini VOD katalog sa licencom — filmovi i serije za grčku, englesku i arapsku publiku u više od 170 App Store i Play regiona. Napravljen u React Native-u na istom Django REST backend-u kao web proizvod, donosi native pretplate, prijavu preko više provajdera i nivo usaglašenosti koji obe prodavnice zahtevaju.",
      features: [
        "Produkcioni striming klijent za App Store i Google Play sa epizodnom reprodukcijom i kontrolom pristupa.",
        "Native monetizacija — automatski obnovljive pretplate i jednokratni pristupni propusnice preko App Store-a i Play Billing-a.",
        "Fleksibilna prijava — email/lozinka, Sign in with Apple i Google Sign-In na obe platforme.",
        "Trojezično RTL iskustvo — engleski, grčki i arapski sa detekcijom jezika uređaja.",
        "Potpuna usaglašenost sa prodavnicama — privacy obaveštenja, uslovi pretplate, brisanje naloga i metapodaci o pravima na sadržaj.",
        "Otporna UI za pretplate — kartice planova se uvek prikazuju, čak i kada je prodavnica spora ili nedostupna.",
        "Bezbedne sesije — tokeni u Keychain-u, refresh rotacija sa blacklist-om i brisanje naloga u aplikaciji.",
      ],
      challenges: [
        "Nezavisne App Store i Play revizije — brisanje naloga, IAP i obaveštenja o pretplati svaki posebno blokiraju lansiranje.",
        "Native IAP radi samo uz ispravne komercijalne ugovore — bankarstvo, porezi i Paid Applications setup moraju se odraziti u otpornom UI-ju.",
        "Regulatorno opterećenje — EU Digital Services Act verifikacija trgovca i prekogranično pravno lice (UAE/Grčka).",
        "Isporuka bez lokalnog native alata — potpisivanje, verzionisanje i upload u prodavnice moraju biti reproduktibilni kroz CI/CD.",
        "Arapski RTL sa ispravnom pluralizacijom i locale formatiranjem u navigaciji, naplati i reprodukciji.",
      ],
      solutions: [
        "React Native (nova arhitektura) sa tipizovanom React Navigation-om, Zustand stanjem i normalizovanim Axios slojem.",
        "Billing fasada za native store, mock i Stripe — ujedinjen katalog sa backend validacijom računa.",
        "Ekran pretplata ojačan za reviziju — timeout fetch-a, inline retry i uvek vidljivi Privacy/EULA linkovi.",
        "OAuth pipeline za Apple i Google; Keychain skladištenje sa testiranim tokom brisanja naloga.",
        "i18next sa RTL podrškom; Codemagic build-ovi za TestFlight i Google Play closed testing, plus lokalni StoreKit harness.",
      ],
    },
  },
};

export const PROJECT_DETAIL_EXTRAS = {
  it: {
    visitLiveSite: 'Visita il sito',
    downloadAppStore: "Scarica dall'App Store",
    downloadGooglePlay: 'Disponibile su Google Play',
  },
  fr: {
    visitLiveSite: 'Visiter le site',
    downloadAppStore: "Télécharger sur l'App Store",
    downloadGooglePlay: 'Disponible sur Google Play',
  },
  es: {
    visitLiveSite: 'Visitar el sitio',
    downloadAppStore: 'Descargar en el App Store',
    downloadGooglePlay: 'Disponible en Google Play',
  },
  de: {
    visitLiveSite: 'Website besuchen',
    downloadAppStore: 'Im App Store laden',
    downloadGooglePlay: 'Bei Google Play erhältlich',
  },
  el: {
    visitLiveSite: 'Επισκεφθείτε τον ιστότοπο',
    downloadAppStore: 'Λήψη από το App Store',
    downloadGooglePlay: 'Διαθέσιμο στο Google Play',
  },
  sr: {
    visitLiveSite: 'Posetite sajt',
    downloadAppStore: 'Preuzmite sa App Store-a',
    downloadGooglePlay: 'Dostupno na Google Play-u',
  },
};

export const COMING_SOON = {
  it: {
    title: 'PROSSIMAMENTE',
    appStoreKicker:
      "MiniVod per iOS è in revisione finale — la scheda sull'App Store sarà disponibile a breve.",
    googlePlayKicker:
      'MiniVod per Android è in fase di rilascio — la disponibilità su Google Play è imminente.',
    defaultKicker: 'Questo download non è ancora disponibile. Torna presto.',
    backToProject: 'Torna a MiniVod Mobile',
    backToProjects: 'Tutti i progetti',
  },
  fr: {
    title: 'BIENTÔT DISPONIBLE',
    appStoreKicker:
      "MiniVod pour iOS est en cours d'examen final — la fiche App Store sera bientôt en ligne.",
    googlePlayKicker:
      'MiniVod pour Android finalise sa sortie — la disponibilité sur Google Play est imminente.',
    defaultKicker: 'Ce téléchargement n\'est pas encore disponible. Revenez bientôt.',
    backToProject: 'Retour à MiniVod Mobile',
    backToProjects: 'Tous les projets',
  },
  es: {
    title: 'PRÓXIMAMENTE',
    appStoreKicker:
      'MiniVod para iOS está en revisión final — la ficha del App Store estará disponible muy pronto.',
    googlePlayKicker:
      'MiniVod para Android está finalizando su lanzamiento — la disponibilidad en Google Play está a punto.',
    defaultKicker: 'Esta descarga aún no está disponible. Vuelve pronto.',
    backToProject: 'Volver a MiniVod Mobile',
    backToProjects: 'Todos los proyectos',
  },
  de: {
    title: 'DEMNÄCHST',
    appStoreKicker:
      'MiniVod für iOS befindet sich in der finalen Prüfung — der App-Store-Eintrag geht in Kürze live.',
    googlePlayKicker:
      'MiniVod für Android schließt die Veröffentlichung ab — die Google-Play-Verfügbarkeit steht unmittelbar bevor.',
    defaultKicker: 'Dieser Download ist noch nicht verfügbar. Schau bald wieder vorbei.',
    backToProject: 'Zurück zu MiniVod Mobile',
    backToProjects: 'Alle Projekte',
  },
  el: {
    title: 'ΣΥΝΤΟΜΑ ΔΙΑΘΕΣΙΜΟ',
    appStoreKicker:
      'Το MiniVod για iOS βρίσκεται σε τελική αξιολόγηση — η λίστα App Store θα είναι σύντομα διαθέσιμη.',
    googlePlayKicker:
      'Το MiniVod για Android ολοκληρώνει την κυκλοφορία — η διαθεσιμότητα στο Google Play είναι προ των πυλών.',
    defaultKicker: 'Αυτή η λήψη δεν είναι ακόμη διαθέσιμη. Ελέγξτε ξανά σύντομα.',
    backToProject: 'Επιστροφή στο MiniVod Mobile',
    backToProjects: 'Όλα τα έργα',
  },
  sr: {
    title: 'USKORO',
    appStoreKicker:
      'MiniVod za iOS je u finalnoj reviziji — App Store listing uskoro ide u živo.',
    googlePlayKicker:
      'MiniVod za Android završava objavu — dostupnost na Google Play-u je pred vratima.',
    defaultKicker: 'Ovo preuzimanje još nije dostupno. Proverite uskoro ponovo.',
    backToProject: 'Nazad na MiniVod Mobile',
    backToProjects: 'Svi projekti',
  },
};
