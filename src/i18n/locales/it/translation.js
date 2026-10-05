import { MINIVOD_ITEMS, PROJECT_DETAIL_EXTRAS, COMING_SOON } from '../minivodLocales.js';

const translation = {
  nav: {
    home: 'Home',
    about: 'Chi Siamo',
    services: 'Servizi',
    techStack: 'Stack Tecnologico',
    projects: 'Progetti',
    blog: 'Blog',
    contact: 'Contatti',
    more: 'Altro',
    toggleMenu: 'Attiva menu',
    dropdown: {
      faq: 'FAQ',
      privacy: 'Privacy Policy'
    },
    bookCall: "Prenota una call"
  },
  hero: {
    title: 'Collegare Tecnologia e Innovazione',
    subtitle: 'Sviluppatore Full-Stack & Specialista in Sicurezza',
    cta: 'Vedi i Progetti'
  },
  techStack: {
    webflowMastery: {
      name: "Padronanza di Webflow",
      description: "Interfacce pixel-perfect, design responsive e animazioni fluide — tutto costruito visivamente, pronto per la produzione su larga scala."
    },
    xanoBackend: {
      name: "Backend Xano",
      description: "Un potente backend no-code che si integra perfettamente con Webflow. API sicure, autenticazione degli utenti e logica di database — senza scrivere codice lato server."
    },
    wizedIntegrations: {
      name: "Integrazioni Wized",
      description: "Collega Webflow a dati dinamici con Wized. Crea vere applicazioni con logica condizionale, flussi utente e interattività in tempo reale — senza un framework frontend tradizionale."
    },
    penetrationTesting: {
      name: "Penetration Testing",
      description: "Simulare gli attacchi prima che accadano — individuando le vulnerabilità che gli scanner non rilevano, attraverso test manuali e automatizzati basati sull'esperienza."
    },
    securityConsulting: {
      name: "Consulenza sulla sicurezza",
      description: "La sicurezza non è un prodotto, è un processo. Dalla valutazione dei rischi alla conformità, riceverai assistenza per prendere decisioni informate e resilienti."
    },
    secureCodingAudits: {
      name: "Coding sicuro e audit",
      description: "Ogni riga di codice viene esaminata nell'ottica della sicurezza, utilizzando analisi statica, best practice e audit per eliminare i punti ciechi prima che diventino minacce."
    },
    performanceOptimization: {
      name: "Ottimizzazione delle prestazioni",
      description: "Dal rendering front-end ai tempi di risposta del server, ogni millisecondo è ottimizzato per esperienze fluide e senza interruzioni."
    },
    uptimeStability: {
      name: "Uptime e stabilità",
      description: "Half-Half Man monitora, applica patch e mantiene i sistemi affinché la tua piattaforma resti online e resiliente — giorno dopo giorno."
    },
    technicalLongevity: {
      name: "Longevità tecnica",
      description: "Con una manutenzione proattiva e un'architettura scalabile, la tua soluzione evolve con la tua attività, senza cedimenti."
    },
    meta: {
      title: "Stack Tecnologico - Half Half Man",
      description: "Esplora le tecnologie e gli strumenti che utilizziamo per creare applicazioni ad alte prestazioni.",
      categoryDescription: "Esplora strumenti e tecnologie relative a {{category}}."
    },
    systemMap: {
      title: "Mappa del sistema",
      subtitle: "Come lo stack si collega tra frontend, backend, sicurezza e ops.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        security: "Sicurezza",
        ops: "Ops"
      },
      nodes: {
        reactTailwindVite: "React, Tailwind, Vite",
        webflow: "Webflow",
        djangoNode: "Django / Node",
        xano: "Xano",
        penTesting: "Pen testing",
        secureCoding: "Secure coding",
        deployment: "Deployment",
        monitoring: "Monitoraggio"
      }
    },
    bestForLabel: "Ideale per:",
    bestFor: {
      mvp: "Lancio MVP",
      educational: "Piattaforma educativa",
      internalTools: "Strumenti interni",
      marketingSite: "Sito marketing",
      securityAudits: "Audit di sicurezza",
      securityAutomation: "Automazione sicurezza",
      performance: "Miglioramenti performance",
      stability: "Stabilità e uptime",
      securityHardening: "Hardening sicurezza"
    },
    related: {
      projectsLabel: "Progetti di esempio",
      postsLabel: "Post del blog rilevanti",
      seeAllPosts: "Vedi tutti i post",
      noneYet: "In arrivo."
    },
    title: "Lo stack dietro il lavoro",
    subtitle: "Strumenti mirati, esecuzione precisa, sistemi fatti per durare — scelti in base ai tuoi obiettivi, non alla moda.",
    seeFullStack: "Vedi Stack Completo",
    backToTechStack: "Torna allo Stack Tecnologico",
    categoryNotFound: "Categoria non trovata.",
    categories: {
      code: {
        title: "Ingegneria del Codice",
        description: "Codice realizzato con precisione e architettura ben pensata — costruiti per crescere con la tua azienda, non contro di essa."
      },
      nocode: {
        title: "Soluzioni No-Code/Low-Code",
        description: "Quando la velocità conta, gli strumenti no-code giusti rilasciano la tua idea in fretta — senza compromessi sulla qualità."
      },
      security: {
        title: "Pratiche di Cybersecurity",
        description: "La sicurezza non è uno strato aggiunto dopo — è integrata in ogni riga e protegge i tuoi dati fin dal primo giorno."
      },
      optimization: {
        title: "Ottimizzazione & Manutenzione",
        description: "Prestazioni e stabilità by design — così il tuo prodotto resta veloce e online a lungo dopo il lancio."
      }
    },
    tools: {
      python: {
        name: "Python",
        description: "Un linguaggio di programmazione potente e versatile."
      },
      django: {
        name: "Django",
        description: "Un framework web Python di alto livello per uno sviluppo rapido."
      },
      restApi: {
        name: "API REST",
        description: "Uno stile architetturale per costruire servizi web scalabili."
      },
      nodejs: {
        name: "Node.js",
        description: "Un ambiente di runtime JavaScript basato sul motore V8 di Chrome."
      },
      express: {
        name: "Express",
        description: "Un framework per applicazioni web Node.js minimalista e flessibile."
      },
      postgresql: {
        name: "PostgreSQL",
        description: "Un potente sistema di database relazionale a oggetti open source."
      },
      react: {
        name: "React",
        description: "Una libreria JavaScript per la creazione di interfacce utente."
      },
      nextjs: {
        name: "Next.js",
        description: "Un framework React con rendering ibrido statico e lato server."
      },
      tailwind: {
        name: "Tailwind CSS",
        description: "Un framework CSS utility-first per lo sviluppo rapido dell'interfaccia utente."
      },
      burpSuite: {
        name: "Burp Suite",
        description: "Un potente toolkit per i test di sicurezza delle applicazioni web."
      },
      metasploit: {
        name: "Metasploit",
        description: "Un framework per penetration test per lo sfruttamento delle vulnerabilità."
      },
      nmap: {
        name: "Nmap",
        description: "Uno scanner di rete utilizzato per la scoperta di rete e l'audit di sicurezza."
      },
      docker: {
        name: "Docker",
        description: "Una piattaforma per sviluppare, spedire ed eseguire applicazioni in container."
      },
      kubernetes: {
        name: "Kubernetes",
        description: "Un sistema open source per automatizzare il deployment e la gestione di applicazioni containerizzate."
      },
      git: {
        name: "Git",
        description: "Un sistema di controllo versione distribuito per tracciare le modifiche del codice."
      }
    },
    backendSystems: {
      name: "Sistemi Backend",
      description: "Logica pulita, prestazioni elevate – la spina dorsale di applicazioni sicure e scalabili.\nTecnologie: Python, Node.js, Express."
    },
    frontendEngineering: {
      name: "Ingegneria Frontend",
      description: "Sviluppo UI interattivo e intuitivo con architettura di componenti scalabile.\nTecnologie: JavaScript, React, Tailwind, Vite"
    },
    apiIntegration: {
      name: "API & Integrazione",
      description: "Comunicazione affidabile tra sistemi tramite endpoint RESTful puliti.\nTecnologie: REST API, Axios, Postman"
    },
    databasesPersistence: {
      name: "Database & Persistenza",
      description: "Dati strutturati, query ottimizzate e archiviazione affidabile per sistemi in crescita.\nTecnologie: PostgreSQL, MySQL, SQLite, Django ORM"
    },
    deploymentArchitecture: {
      name: "Deployment & Architettura",
      description: "Dai build locali a sistemi pronti per il cloud – deploy, monitoraggio, scalabilità.\nTecnologie: Heroku, Netlify, Vercel, GitHub Actions"
    },
    architectureSystemsThinking: {
      name: "Architettura & Systems Thinking",
      description: "Dalla struttura di base ai principi di clean code — le soluzioni sono progettate per essere scalabili, manutenibili e durature."
    }
  },
  slider: {
    ideas: {
      title: 'Half-Half Man crea il software sicuro su cui conta la tua azienda.',
      subtitle: 'Ingegneria, architettura e sicurezza — in un unico sistema affidabile.',
      button: 'Avvia il tuo progetto'
    },
    blog: {
      title: 'Scopri come ragiona Half-Half Man.',
      subtitle: 'Contenuti pratici su sicurezza, architettura e rilascio di prodotti reali — senza fronzoli.',
      button: 'Leggi il blog'
    },
    projects: {
      title: 'Fatti, non promesse.',
      subtitle: 'Esplora prodotti reali che Half-Half Man ha progettato, protetto e rilasciato.',
      button: 'Guarda i lavori'
    },
    stack: {
      title: 'Gli strumenti giusti, usati nel modo giusto.',
      subtitle: 'Scopri lo stack dietro le soluzioni sicure e performanti di Half-Half Man.',
      button: 'Esplora lo stack tecnico'
    },
    services: {
      title: 'Dall\'idea a un prodotto sicuro e pronto.',
      subtitle: 'Web, mobile, backend e sicurezza — su misura per ciò di cui la tua azienda ha davvero bisogno.',
      button: 'Vedi i servizi'
    },
    about: {
      title: 'Chi è Half Half Man?',
      subtitle: 'Sviluppatore. Nuotatore. Creatore che vive ciò che programma',
      button: 'Scopri la mia storia'
    }
  },
  testimonials: {
    title: 'Clienti veri. Progetti veri. Risultati veri.',
    items: {
      giota: {
        name: 'dr.Giota Gatsi',
        company: "Educatrice @ Scuola di Lingua Greca Moderna presso l'Università Aristotele di Salonicco ; SEP @ Università Ellenica Aperta",
        feedback: `Ho avuto il piacere di collaborare con Half Half Man per la progettazione e lo sviluppo del sito ufficiale della nostra conferenza — e il risultato ha davvero superato ogni aspettativa.
Ha affrontato il progetto con straordinaria professionalità, creatività e una profonda comprensione delle esigenze specifiche di un evento accademico. Il sito ha catturato perfettamente lo spirito e la portata della conferenza, offrendo ai partecipanti un'esperienza utente fluida, intuitiva e coinvolgente.
Dalla pubblicazione del programma alla gestione delle iscrizioni e delle sottomissioni di abstract, la piattaforma si è dimostrata robusta, sicura e incredibilmente user-friendly.
Apprezzo sinceramente la sua dedizione, reattività e competenza tecnica, e raccomando con tutto il cuore Half Half Man a qualsiasi istituzione o organizzazione che cerchi una presenza digitale di alto livello.`
      },
      rastko: {
        name: 'Rastko Vićić',
        company: 'Freelance Framer Developer & Digital Marketing Specialist',
        feedback: `Ho visto in prima persona la profondità dell'esperienza dietro Half Half Man — dallo sviluppo full-stack e design di sistemi alla sua meticolosa attenzione a performance e sicurezza. La sua capacità di tradurre requisiti complessi in soluzioni semplici e scalabili è rara. Non è solo uno sviluppatore — è un ingegnere con l'occhio di un designer e la mentalità di uno stratega.`
      }
    }
  },
  about: {
    title: 'Chi è Half-Half Man',
    subtitle: 'Più di un brand — un modo disciplinato di costruire su cui la tua azienda può contare.',
    blocks: {
      code: {
        title: 'Uno scopo in ogni riga',
        description: 'Half-Half Man scrive codice con intenzione — soluzioni costruite per risolvere il tuo problema reale, non solo per superare una demo.'
      },
      athlete: {
        title: 'La disciplina di un atleta',
        description: 'Anni di nuoto agonistico hanno costruito la disciplina dietro ogni progetto: precisione, costanza e progressi costanti su cui puoi contare.'
      },
      design: {
        title: 'Design prima di tutto funzionale',
        description: 'Interfacce pulite e davvero usabili — così i tuoi utenti vivono un\'esperienza che funziona, non solo che è bella da vedere.'
      },
      security: {
        title: 'Sicurezza per impostazione predefinita',
        description: 'La sicurezza è integrata dal primo commit, non aggiunta prima del lancio — proteggendo i tuoi dati e i tuoi utenti fin dal primo giorno.'
      },
      communication: {
        title: 'Comunicazione chiara',
        description: 'Sai sempre a che punto è il tuo progetto — aggiornamenti in linguaggio semplice, senza gergo, senza sorprese.'
      },
      brand: {
        title: 'Due metà, un solo sistema',
        description: 'Profondità ingegneristica e disciplina sportiva come una cosa sola — l\'equilibrio che trasforma le buone intenzioni in software consegnato e affidabile.'
      }
    },
    meta: {
      title: 'Chi sono - Half Half Man',
      description: 'Scopri il mio approccio allo sviluppo, alla sicurezza e all’innovazione.'
    },
    profileAlt: "Foto profilo di Half Half Man"
  },
  
  services: {
    title: 'Servizi',
    subtitle: 'Soluzioni complete — progettate in sicurezza, costruite per crescere con la tua azienda.',
    webDev: {
      title: 'Sviluppo Web e Mobile',
      description: 'App web e mobile veloci e sicure costruite attorno ai tuoi obiettivi — dal sito vetrina al prodotto cross-platform completo.'
    },
    security: {
      title: 'Cybersecurity',
      description: 'Penetration testing e hardening che trovano le falle prima degli attaccanti — proteggendo i tuoi dati e i tuoi utenti.'
    },
    tools: {
      title: 'Strumenti e automazione',
      description: 'Strumenti su misura che eliminano il lavoro ripetitivo, così il tuo team consegna più velocemente e perde meno tempo.'
    },
    maintenance: {
      title: 'Manutenzione',
      description: 'Aggiornamenti e monitoraggio continui che mantengono la tua piattaforma stabile, aggiornata e online.'
    },
    performance: {
      title: 'Ottimizzazione delle prestazioni',
      description: 'Analisi e correzioni che velocizzano la tua app — caricamenti più rapidi, esperienza più fluida, conversioni migliori.'
    },
    consulting: {
      title: 'Consulenza tecnica',
      description: 'Indicazioni chiare su architettura, stack e sicurezza — le scelte giuste finché costano ancora poco.'
    },
    services: [
      "Offro soluzioni digitali su misura, pensate per adattarsi alle tue reali esigenze.",
      "Ogni servizio nasce dalla mia esperienza diretta e da un approccio concreto al problema.",
      "Mi concentro su sicurezza, scalabilità e manutenzione a lungo termine.",
      "Se cerchi una collaborazione tecnica solida, sei nel posto giusto."
    ]
  },
  projects: {
    items: {
      ...MINIVOD_ITEMS.it,
      portfolio: {
        title: "Dentro il Portfolio di Half Half Man",
        summary: "Un sito full-stack sicuro in React, Tailwind e Sanity — la prova di un'architettura pulita, velocità e portata multilingue.",
        description: "Un sito portfolio completo costruito con React e Tailwind CSS, con animazioni fluide, internazionalizzazione e un assistente virtuale.",
        features: [
          "Design responsive con UI/UX moderna",
          "Supporto all'internazionalizzazione (i18n)",
          "Animazioni interattive con Framer Motion",
          "Integrazione di un assistente virtuale",
          "Ottimizzazione SEO",
          "Modulo di contatto con Formspree",
          "Integrazione con Calendly per la pianificazione"
        ],
        challenges: [
          "Implementare transizioni di pagina fluide",
          "Gestire le traduzioni in più lingue",
          "Ottimizzare le prestazioni su diversi dispositivi",
          "Integrare più servizi di terze parti"
        ],
        solutions: [
          "Uso di Framer Motion per animazioni fluide",
          "Implementazione di i18next per la gestione delle traduzioni",
          "Ottimizzazione delle immagini e code splitting",
          "Creazione di un sistema modulare di integrazione dei servizi"
        ]
      },
      welearngreek: {
        title: "Grammatica, Progettata",
        summary: "Un'app web che trasforma la complessa grammatica greca in strumenti intuitivi — come Half-Half Man progetta prodotti reali attorno a utenti reali.",
        description: "Uno strumento di apprendimento non formale creato per supportare studenti e appassionati di lingue nell'acquisizione naturale della grammatica greca. La piattaforma include utilità come un declinatore di sostantivi, un coniugatore di verbi, una registrazione intelligente del vocabolario e un analizzatore etimologico unico per le parole di radice greca nelle lingue straniere. Attualmente in fase di sviluppo attivo. Si prevede che evolverà in un'app pienamente utilizzabile a supporto di studenti ed educatori nello studio del greco ed eventualmente di altre lingue.",
        features: [
          "Declinatore di sostantivi – genera le forme dei sostantivi per caso in greco.",
          "Coniugatore di verbi – presenta le coniugazioni in base a tempo e persona.",
          "Strumento di vocabolario personalizzato – registra nuove parole greche come pronunciate, con la lingua madre",
          "Motore delle parole trasparenti – mostra e spiega le parole di origine greca nelle diverse lingue.",
          "Focalizzato sull'applicazione reale – progettato per supportare apprendimento e memorizzazione concreti attraverso l'interazione dell'utente, non la semplice lettura passiva."
        ],
        challenges: [
          "Progettare uno strumento pedagogicamente valido ma informale e amichevole.",
          "Gestire regole linguistiche complesse (declinazioni, tempi) attraverso un'interfaccia dinamica.",
          "Garantire l'adattabilità multilingue (scalabile ad altre lingue in futuro).",
          "Integrare il modulo delle Parole Trasparenti (sensibilità relativa alla proprietà intellettuale)."
        ],
        solutions: [
          "Backend Django modulare che gestisce ogni strumento come un servizio separato basato su API.",
          "Frontend React per interazione responsive e rendering dinamico della grammatica.",
          "PostgreSQL per la gestione del vocabolario utente e dei set di regole.",
          "Implementazione di archiviazione e recupero dati sicuri",
          "Regex avanzate e modelli di dati per la morfologia di verbi e sostantivi.",
          "Pattern UX puliti per semplificare le interazioni ad alta densità grammaticale."
        ]
      },
      secureaccess: {
        title: "Decodificare il Flusso OAuth",
        summary: "Una demo chiara del flusso OAuth 2.0 — autenticazione sicura, progettata e spiegata nel modo giusto.",
        description: "Una simulazione frontend completa dei moderni flussi di autenticazione tramite il protocollo OAuth 2.0. Questo progetto dimostra come l'accesso sicuro venga concesso tramite scambio di token, reindirizzamento e autorizzazione dell'utente — senza affidarsi a provider di terze parti. Introduce il controllo degli accessi basato sui ruoli (RBAC) e mostra come la logica dei permessi sia strutturata e applicata all'interno di un'applicazione. Progettato per chiarezza e adattabilità, questo showcase funge da modello per costruire sistemi di login sicuri e scalabili che danno priorità alla protezione dei dati degli utenti e all'integrità del sistema.",
        features: [
          "Autenticazione sicura con Google OAuth 2.0",
          "Client/secret memorizzati come variabili d'ambiente",
          "Impostazioni separate per sviluppo e produzione",
          "Schermata di login riuscito pulita e minimalista",
          "Endpoint di produzione completamente distribuito e funzionante",
          "URI di reindirizzamento completamente autorizzati e testati",
          "Utilizzo di SECURE_SSL_REDIRECT, ALLOWED_HOSTS e adeguata protezione CSRF"
        ],
        challenges: [
          "Errori OAuth 401 / 400 dovuti a: ID eliminato o non corrispondente, URI di reindirizzamento errati o mancanti, dizionario tra virgolette nel file .env, variabili d'ambiente non sincronizzate tra .env e Railway",
          "Railway che inserisce automaticamente le virgolette nelle variabili",
          "Tracce di errore che non mostrano il contesto completo in produzione",
          "La vaga traccia AuthCanceled di social-auth"
        ],
        solutions: [
          "Abbinamento accurato di GOOGLE_OAUTH2_CLIENT_ID e secret tra GCP e .env",
          "Correzione di tutti gli URI di reindirizzamento nella Google Cloud Console",
          "Uso di json.loads() con una stringa JSON formattata correttamente (solo doppie virgolette)",
          "Verifica manuale delle variabili d'ambiente di Railway tramite l'editor Raw",
          "Avvio di un nuovo deploy dopo le modifiche invece di affidarsi agli aggiornamenti impliciti",
          "Tailwind tenuto da parte per chiarezza e controllo (templating classico HTML/CSS)",
          "Registrazione e ispezione di tutti i percorsi di risposta tramite i log di Railway per il debug finale"
        ]
      },
      bughunters: {
        title: "Simulare la Caccia",
        summary: "Un ambiente controllato che dimostra la logica del penetration testing e una pratica di sicurezza etica e responsabile.",
        description: "Un ambiente controllato che replica scenari di sicurezza reali, creato per mostrare la logica del penetration testing, i flussi di divulgazione responsabile e le pratiche etiche di bug hunting.",
        features: [
          "Scansione di porte Nmap simulata - Emula l'output della CLI di Nmap per dimostrare i fondamenti della ricognizione di rete in un ambiente sicuro e isolato.",
          "Ispettore di header HTTP - Recupera e mostra gli header di risposta da siti web reali, offrendo approfondimenti sul comportamento e sulla configurazione del server.",
          "Simulazione di brute force - Dimostra un attacco a dizionario su un bersaglio fittizio con risposte di credenziali simulate, a scopo puramente didattico.",
          "Report esportabili - Tutte le simulazioni possono essere esportate come file .txt per documentazione o riferimento didattico.",
          "Disclaimer etico incluso - Messaggi chiari in tutta l'app ne sottolineano la natura didattica, con link alle migliori pratiche di sicurezza e alle linee guida dell'hacking etico."
        ],
        challenges: [
          "La piattaforma di deploy (Nixpacks) non è riuscita a rilevare automaticamente Django, richiedendo un provisioning manuale con Procfile, requirements.txt e runtime.txt personalizzati.",
          "I vincoli dell'ORM di Django hanno reso necessarie configurazioni di database simulate, nonostante l'app non sia persistente.",
          "È stata prestata particolare attenzione affinché il progetto non potesse essere frainteso o utilizzato impropriamente come un vero strumento di attacco."
        ],
        solutions: [
          "Pipeline di build personalizzata aggiunta per il deploy su Railway, con requisiti minimi di Django.",
          "Le migrazioni sono state soddisfatte usando schemi simulati per rispettare le aspettative di Django senza memorizzare dati reali.",
          "Considerazioni etiche implementate tramite disclaimer statici e riferimenti alle best practice, ribadendo che il toolkit è una simulazione controllata, non una piattaforma di exploit."
        ]
      },
      webflow: {
        title: "Da Webflow a Workflow",
        summary: "Un progetto no-code Webflow rifattorizzato con l'IA in codice pulito, semantico e pronto per la produzione — velocità e qualità insieme.",
        description: "Un concept visivo costruito in Webflow, poi rifinito in codice di livello produttivo. Utilizzando il refactoring con IA tramite Cursor IDE, il layout esportato è stato trasformato in una base di codice pulita, scalabile e accessibile, unendo la velocità del no-code alla qualità del full-code.",
        features: [
          "Refactoring del codice basato su IA - Trasforma l'HTML/CSS esportato da Webflow in codice pulito, semantico e pronto per la produzione usando GPT in Cursor IDE",
          "Struttura HTML5 semantica - Sostituisce il layout generico basato su div con tag semantici (section, main, article, ecc.) per accessibilità e SEO.",
          "CSS pulito e ottimizzato - Fogli di stile rifattorizzati per migliore leggibilità, manutenibilità e coerenza nei design token e nelle spaziature.",
          "Testi ottimizzati per la conversione - Riscrittura di sezioni hero, CTA e microcopy per migliorare chiarezza, tono e coinvolgimento.",
          "Anteprima locale con Python - Anteprima locale basata su Python",
          "Controllo versione tramite GitHub - Tutte le modifiche al codice tracciate con cronologia dei commit, branch e setup pronto per la collaborazione.",
          "Deploy rapido tramite Netlify - Build finale ospitata su Netlify con deploy istantaneo da GitHub, a supporto dei flussi CI."
        ],
        challenges: [
          "Webflow esporta codice con annidamento di <div> non semantico e classi disordinate.",
          "Le risorse statiche (immagini, font) a volte si disallineano durante le anteprime locali",
          "La mancanza di supporto all'importazione diretta dell'HTML in Webflow limita il round-tripping"
        ],
        solutions: [
          "Ristrutturazione dell'HTML usando GPT per applicare tag semantici (section, main, article)",
          "CSS pulito e raggruppato per migliore manutenibilità e leggibilità",
          "Riscrittura di titoli e CTA per messaggi più persuasivi e orientati alla UX.",
          "Uso di Python per servire i file statici localmente e garantire la corretta mappatura delle risorse",
          "Versionamento di tutte le modifiche tramite GitHub per la tracciabilità, e deploy senza problemi con Netlify"
        ]
      }
    },
    title: 'La prova, in produzione',
    subtitle: 'Progetti reali che mostrano come Half-Half Man progetta, protegge e rilascia.',
    viewAll: 'Vedi tutti i progetti',
    viewProject: 'Vedi progetto',
    viewDetails: 'Vedi dettagli',
    featured: 'Progetto in evidenza',
    projectNotFound: 'Progetto non trovato.',
    backToProjects: '← Torna ai progetti',
    list: {
      searchLabel: 'Cerca progetti',
      searchPlaceholder: 'Cerca progetti…',
      clearAll: 'Cancella tutto',
      filters: {
        technology: 'Tecnologia',
        projectType: 'Tipo di progetto'
      },
      pagination: {
        pageOf: 'Pagina {{page}} di {{total}}'
      },
      noResults: "Nessun progetto corrisponde a questi filtri."
    },
    categories: {
      all: 'Tutti',
      web: 'Sviluppo web',
      security: 'Sicurezza',
      mobile: 'Mobile'
    },
    meta: {
      title: 'Progetti - Half Half Man',
      description: 'Esplora il mio portfolio di applicazioni web e soluzioni tecniche.'
    },
    detail: {
      technologiesUsed: 'Tecnologie utilizzate',
      keyFeatures: 'Funzionalità chiave',
      challenges: 'Sfide',
      solutions: 'Soluzioni',
      projectGallery: 'Galleria del progetto',
      viewImage: 'Vedi immagine',
      closeImage: 'Chiudi immagine',
      previousImage: 'Immagine precedente',
      nextImage: 'Immagine successiva',
      visitGithub: 'Vedi il repository su GitHub',
      visitDemo: 'Demo online',
      ...PROJECT_DETAIL_EXTRAS.it,
    },
  
    projects: [
      "Qui trovi una selezione di progetti che ho realizzato con passione e precisione tecnica.",
      "Ogni lavoro nasce da un'esigenza concreta e si traduce in soluzioni funzionali e curate.",
      "Attraverso design attento e sviluppo solido, trasformo le idee in strumenti reali."
    ]
  },

  blog: {
    title: 'Intuizioni e Riflessioni',
    description: 'Contenuti pratici su ingegneria, sicurezza e rilascio di prodotti reali — pensiero chiaro, senza fronzoli.',
    readMore: 'Leggi di più',
    backToBlog: 'Torna al blog',
    publishedOn: 'Pubblicato il',
    by: 'di',
    loading: 'Caricamento articoli in corso...',
    error: {
      title: 'Errore nel caricamento del blog',
      fetchError: 'Impossibile caricare i post del blog. Riprova più tardi.',
      tryAgain: 'Riprova'
    },
    featuredImageAlt: 'Immagine in evidenza per',
    noPosts: {
      message: 'Nessun post disponibile al momento.',
      checkBack: 'Torna più tardi per nuovi contenuti.'
    },
    comments: {
      title: 'Commenti',
      leave: 'Lascia un commento',
      name: 'Nome',
      message: 'Messaggio',
      submit: 'Invia',
      success: 'Commento inviato con successo',
      error: 'Errore durante l’invio del commento'
    },
    share: {
      title: 'Condividi questo articolo',
      twitter: 'Condividi su X (Twitter)',
      facebook: 'Condividi su Facebook',
      linkedin: 'Condividi su LinkedIn',
      copyLink: 'Copia link',
      copied: 'Link copiato!'
    },
    meta: {
      title: 'Intuizioni e Riflessioni',
      description: 'Contenuti pratici su ingegneria, sicurezza e rilascio di prodotti reali — pensiero chiaro, senza fronzoli.'
    },
    blog: [
      "Ogni riga scritta ha il suo significato.",
      "Il blog è il luogo dove condivido pensieri, lezioni e storie nate dal mio percorso di costruzione e creazione.",
      "Se vuoi capire come ragiono, questo è il punto di partenza ideale.",
      "Immergiti e scopri prospettive su tecnologia, creatività e crescita personale."
    ]
  },
  contact: {
    meta: {
      title: "Contatto - Half Half Man",
      description: 'Prenota una chiamata o invia un messaggio a Half-Half Man — e inizia a costruire il tuo progetto nel modo giusto.'
    },
    title: 'Racconta a Half-Half Man il tuo progetto — prenota una chiamata o invia un messaggio, e riceverai presto una risposta.',
    calendly: {
      title: "Prenota una chiamata di 30 minuti",
      beforeYouBook: 'Prima di prenotare:',
      bullets: {
        whatHappensLabel: 'Cosa succede durante la chiamata:',
        whatHappens: 'una breve presentazione, i tuoi obiettivi, l\'ambito e i prossimi passi.',
        whoForLabel: 'Per chi è / non è:',
        whoFor: 'nuovi progetti, audit o miglioramenti — non richieste urgenti del tipo «risolvi in 5 minuti».'
      },
      error: {
        title: 'Prenota una chiamata',
        description: 'Impossibile caricare il widget di pianificazione. Usa il modulo di contatto qui sotto o prenota direttamente.',
        button: 'Prenota su Calendly'
      }
    },
    form: {
      title: "Invia un messaggio",
      name: {
        label: "Il tuo nome",
        placeholder: "Inserisci il tuo nome completo"
      },
      email: {
        label: "Indirizzo email",
        placeholder: "tuo@email.com"
      },
      subject: {
        label: "Oggetto",
        placeholder: "Argomento o domanda"
      },
      message: {
        label: "Messaggio",
        placeholder: "Scrivi qui il tuo messaggio..."
      },
      submit: "Invia messaggio",
      sending: "Invio in corso...",
      success: "Messaggio inviato con successo!",
      error: "Qualcosa è andato storto. Riprova più tardi.",
      back: "Indietro",
      next: "Avanti",
      budget: {
        label: "Budget indicativo",
      },
      projectType: {
        label: "Con cosa ti serve aiuto?",
        options: {
          new_website: "Nuovo sito web",
          redesign: "Restyling del sito",
          security_review: "Revisione di sicurezza",
          course_mentoring: "Corso / mentoring",
          other: "Altro",
        },
      },
      timeline: {
        label: "Quando vorresti iniziare?",
        options: {
          asap: "Il prima possibile (1–4 settimane)",
          quarter: "Questo trimestre (1–3 mesi)",
          flexible: "Flessibile (3+ mesi)",
        },
      },
      step2Hint: "Vanno bene cifre indicative: servono solo a chiarire le aspettative.",
      step3Hint: "Dai un po’ di contesto: situazione attuale, obiettivi e cosa renderebbe il progetto un successo.",
      nextSteps: "Prossimi passi:",
      nextStepsScheduleLabel: "Call:",
      nextStepsSchedule: "prenota una call di 30 minuti se vuoi accelerare.",
      nextStepsEmailLabel: "Email:",
      nextStepsEmail: "risponderò all’indirizzo che hai indicato.",
      nextStepsFaqLabel: "FAQ:",
      nextStepsFaq: "consulta le domande frequenti nel frattempo.",
      scheduleButton: "Prenota una call",
      faqButton: "Leggi le FAQ",
      sendAnother: "Invia un altro messaggio",
      errors: {
        nameRequired: "Il nome è obbligatorio",
        nameInvalid: "Inserisci un nome valido",
        emailRequired: "L’email è obbligatoria",
        emailInvalid: "Inserisci un indirizzo email valido",
        subjectRequired: "L’oggetto è obbligatorio",
        subjectInvalid: "Inserisci un oggetto valido",
        messageRequired: "Il messaggio è obbligatorio",
        messageTooShort: "Il messaggio deve contenere almeno 10 caratteri",
        projectTypeRequired: "Seleziona un tipo di progetto",
        budgetRangeRequired: "Seleziona una fascia di budget",
        timelineRequired: "Seleziona una tempistica",
      },
      validationError: "Correggi i campi evidenziati.",
      rateLimit: "Attendi un momento prima di riprovare.",
      blocked: "Invio bloccato. Attendi un momento e riprova."
    },
    contact: [
      "Mi fa sempre piacere entrare in contatto con nuove persone. Puoi scrivermi un messaggio oppure prenotare una chiamata direttamente: sarò felice di parlare con te."
    ]
  },
  common: {
    loading: 'Caricamento...',
    error: 'Si è verificato un errore',
    notFound: 'Pagina non trovata',
    backHome: 'Torna alla Home',
    viewLive: 'Vedi Live',
    viewCode: 'Vedi Codice',
    next: 'Avanti',
    prev: 'Indietro',
    close: 'Chiudi',
    scrollToExplore: 'Scorri per esplorare',
    logoAlt: 'Logo Half Half Man',
    skipToContent: "Vai al contenuto"
  },
  faq: {
    meta: {
      title: "FAQ - Half Half Man",
      description: "Trova risposte alle domande frequenti sui nostri servizi."
    },
    title: "Domande Frequenti",
    items: [
      {
        id: "services",
        question: "Quali servizi offrite?",
        answer: "Offriamo sviluppo web full-stack, consulenza in cybersecurity e servizi di manutenzione tecnica. La nostra expertise include React, Node.js, Python e test di sicurezza."
      },
      {
        id: "process",
        question: "Qual è il vostro processo di sviluppo?",
        answer: "Seguiamo una metodologia agile con comunicazione regolare con il cliente. Ogni progetto inizia con una raccolta approfondita dei requisiti, seguita da sviluppo iterativo con feedback e test continui."
      },
      {
        id: "security",
        question: "Come garantite la sicurezza nei progetti?",
        answer: "La sicurezza è integrata fin dall\'inizio. Implementiamo best practice come le linee guida OWASP, audit di sicurezza regolari e penetration testing per proteggere la tua applicazione dalle vulnerabilità comuni."
      },
      {
        id: "timeline",
        question: "Qual è la durata tipica di un progetto?",
        answer: "I tempi di progetto variano in base alla complessità e ai requisiti. Un\'applicazione web tipica richiede 2-3 mesi dal concept al lancio, con supporto e manutenzione continui successivamente."
      },
      {
        id: "contact",
        question: "Come posso contattarvi?",
        answer: "Puoi raggiungerci tramite il modulo di contatto sul nostro sito web o fissare una chiamata di consulenza di 30 minuti. Tipicamente rispondiamo entro 24 ore nei giorni lavorativi."
      },
      {
        id: "maintenance",
        question: "Offrite manutenzione continua?",
        answer: "Sì, offriamo pacchetti di manutenzione completi che includono aggiornamenti regolari, patch di sicurezza, monitoraggio delle prestazioni e supporto tecnico per mantenere la tua applicazione in perfetta efficienza."
      }
    ]
  },
  privacy: {
    meta: {
      title: "Privacy Policy - Half Half Man",
      description: "Scopri come trattiamo i tuoi dati personali con cura e responsabilità."
    },
    title: "Privacy Policy",
    lastUpdated: "Ultimo aggiornamento: {{date}}",
    sections: [
      {
        id: "data-collection",
        title: "1. Raccolta Dati",
        content: "Raccogliamo solo le informazioni personali minime necessarie per la fornitura dei nostri servizi. Ciò include i dati di contatto quando ci contatti, dati tecnici per la funzionalità del sito web e qualsiasi informazione che fornisci volontariamente tramite i nostri moduli."
      },
      {
        id: "data-usage",
        title: "2. Utilizzo dei Dati",
        content: "I tuoi dati sono utilizzati esclusivamente per scopi di comunicazione, fornitura di servizi e miglioramento della tua esperienza. Non vendiamo né condividiamo mai le tue informazioni personali con terze parti senza il tuo esplicito consenso."
      },
      {
        id: "data-protection",
        title: "3. Protezione dei Dati",
        content: "Implementiamo misure di sicurezza standard del settore per proteggere i tuoi dati. Ciò include crittografia, server sicuri e audit di sicurezza regolari per prevenire accessi non autorizzati."
      },
      {
        id: "cookies",
        title: "4. Cookie & Tracciamento",
        content: "Il nostro sito web utilizza cookie essenziali per garantire le funzionalità di base. Gli strumenti di analisi ci aiutano a capire come i visitatori utilizzano il nostro sito, sempre rispettando le tue preferenze sulla privacy."
      },
      {
        id: "your-rights",
        title: "5. I Tuoi Diritti",
        content: "Hai il diritto di accedere, modificare o eliminare i tuoi dati personali. Contattaci in qualsiasi momento per esercitare questi diritti o porre domande sulla privacy dei tuoi dati."
      },
      {
        id: "updates",
        title: "6. Aggiornamenti della Policy",
        content: "Questa privacy policy può essere aggiornata periodicamente per riflettere cambiamenti nelle nostre pratiche o requisiti legali. Ti informeremo di cambiamenti significativi."
      }
    ],
    footer: {
      overview: "Questa policy riflette il nostro impegno a proteggere la tua privacy e mantenere la trasparenza sulle pratiche di trattamento dei dati.",
      contact: "Per qualsiasi domanda o preoccupazione sulla privacy, contattaci tramite il nostro modulo di contatto sicuro."
    }
  },
  footer: {
    slogan: "Sintesi di Codice e Acqua",
    navigationTitle: "Navigazione",
    connectTitle: "Connettiti",
    copyright: "Tutti i diritti riservati.",
    links: {
      home: "Home",
      techstack: "Stack Tecnologico",
      projects: "Progetti",
      blog: "Blog",
      contact: "Contatti",
      faq: "FAQ",
      privacypolicy: "Privacy Policy"
    },
    cookieSettings: "Impostazioni cookie"
  },
  comingSoon: COMING_SOON.it,
  chatbot: {
    title: 'Theo',
    welcome: "Ciao! Mi chiamo Theo. Sono la tua guida virtuale su questo sito web. Se hai domande su progetti, servizi o sul modo di lavorare di Half Half Man, sono qui per aiutarti. Niente fretta. Niente rumore. Solo le risposte che ti servono.",
    about: [
      "Half Half Man è una filosofia di equilibrio—tra tecnologia e umanità, logica e creatività.",
      "La nostra missione è creare soluzioni digitali che non solo funzionino perfettamente, ma che ispirino e connettano le persone.",
      "Crediamo che la vera innovazione nasca quando lo scopo incontra la passione, e ogni progetto sia un'opportunità per avere un impatto significativo.",
      "La visione non è solo vedere il futuro, ma plasmarlo—una riga di codice ponderata alla volta."
    ],
    services: 'I nostri servizi sono realizzati con precisione e scopo. Dallo sviluppo web alla cybersecurity, ogni soluzione è pensata per servire una visione più ampia mantenendo l\'eccellenza tecnica.',
    projects: 'I nostri progetti dimostrano come la competenza tecnica possa creare un impatto significativo. Ogni implementazione unisce eccellenza funzionale e attenzione al suo scopo più ampio.',
    options: {
      about: 'Parlami di Half Half Man',
      services: 'Quali servizi offre Half Half Man?',
      blog: "Posso leggere alcuni pensieri e approfondimenti di Half Half Man?",
      projects: "Puoi mostrarmi degli esempi del lavoro di Half Half Man?",
      contact: "Vorrei mettermi in contatto - Come posso contattare Half Half Man?",
      continue: 'Continua',
      restart: 'Ricomincia'
    },
    flow: {
      about: {
        0: 'Half Half Man è una filosofia di equilibrio—tra tecnologia e umanità, logica e creatività.',
        1: 'La nostra missione è creare soluzioni digitali che non solo funzionino perfettamente, ma che ispirino e connettano le persone.',
        2: 'Crediamo che la vera innovazione nasca quando lo scopo incontra la passione, e ogni progetto sia un\'opportunità per avere un impatto significativo.',
        3: 'La visione non è solo vedere il futuro, ma plasmarlo—una riga di codice ponderata alla volta.'
      },
      services: {
        0: 'Half Half Man offre una suite di servizi pensati per potenziare il tuo percorso digitale.',
        1: 'Dallo sviluppo web su misura alla cybersecurity robusta, ogni soluzione è adattata alle tue esigenze uniche.',
        2: 'Il nostro approccio unisce eccellenza tecnica a una profonda comprensione dei tuoi obiettivi di business.',
        3: 'Scopri come i nostri servizi possono aiutarti a raggiungere risultati duraturi.'
      },
      blog: {
        0: "Ogni riga scritta ha il suo significato.",
        1: 'Il blog è il luogo dove Half Half Man condivide pensieri, lezioni e storie dal percorso di costruzione e creazione.',
        2: 'Se vuoi capire come pensa Half Half Man, questo è il posto ideale da cui partire.',
        3: 'Immergiti e scopri prospettive su tecnologia, creatività e crescita.'
      },
      projects: {
        0: 'Esplora una selezione curata di progetti che mostrano abilità tecnica e creatività nella risoluzione dei problemi.',
        1: 'Ogni progetto è realizzato con cura, competenza e attenzione all\'impatto reale.',
        2: 'Guarda come le idee diventano realtà attraverso un design ponderato e uno sviluppo solido.'
      },
      contact: {
        0: 'Half Half Man è molto felice di parlare. Se vuoi metterti in contatto, puoi inviare un messaggio o fissare una chiamata con Half Half Man!'
      }
    }
  },
  home: {
    hero: {
      primaryCta: "Prenota una call gratuita di 30 min",
      secondaryCta: "Guarda i progetti",
    },
    featured: {
      readCaseStudy: "Leggi il caso studio",
    },
    closing: {
      title: "Hai un progetto in mente?",
      subtitle: "Racconta a Half Half Man cosa stai costruendo. Una call gratuita di 30 minuti basta per definirlo, individuare i rischi e concordare i prossimi passi.",
      secondaryCta: "Invia un messaggio",
    },
  },
  cookies: {
    title: "Cookie e privacy",
    intro: "Usiamo cookie necessari per il funzionamento del sito. Con il tuo consenso usiamo anche cookie analitici (Google Analytics) per capire come viene utilizzato il sito.",
    readMore: "Maggiori informazioni nella",
    privacyPolicy: "Informativa sulla privacy",
    customize: "Personalizza",
    hideOptions: "Nascondi opzioni",
    rejectNonEssential: "Rifiuta i non essenziali",
    acceptAll: "Accetta tutti",
    necessary: "Necessari",
    necessaryDescription: "Sempre attivi. Necessari per le funzioni di base.",
    analytics: "Analitici",
    analyticsDescription: "Ci aiutano a capire l’utilizzo e a migliorare il sito.",
    enableAnalytics: "Attiva i cookie analitici",
    savePreferences: "Salva preferenze",
  },
  notFound: {
    title: "Pagina non trovata",
    description: "La pagina che cerchi non esiste (o è stata spostata).",
    goHome: "Vai alla home",
    viewProjects: "Vedi i progetti",
  },
  blogPost: {
    loading: "Caricamento dell’articolo...",
    errorTitle: "Errore nel caricamento dell’articolo",
    tryAgain: "Riprova",
    backToBlog: "Torna al blog",
    byAuthor: "Di {{name}}",
    share: "Condividi:",
    shareOn: "Condividi su {{network}}",
    copyLink: "Copia link",
    linkCopied: "Link copiato",
    errors: {
      timeout: "L’articolo sta impiegando più del previsto a caricarsi. Riprova.",
      generic: "Si è verificato un errore durante il caricamento dell’articolo. Riprova.",
      unavailable: "Questo contenuto non è disponibile o non è formattato correttamente.",
    },
  },
  seo: {
    home: {
      title: "Half Half Man | Studio di sviluppo web e sicurezza",
      description: "Half Half Man realizza siti, web app e app mobile veloci e sicure per founder e team: React, Django e sicurezza fatti bene. Prenota una call gratuita.",
    },
    techStack: {
      title: "Tech stack: gli strumenti che usiamo",
      description: "Framework, piattaforme e pratiche di sicurezza che Half Half Man usa per creare prodotti web e mobile veloci e manutenibili.",
    },
    techStackDetail: {
      title: "{{category}}: tech stack",
    },
    projects: {
      title: "Progetti e casi studio",
      description: "Casi studio di web app, app mobile e strumenti di sicurezza realizzati da Half Half Man, dalle piattaforme di streaming agli strumenti per imparare le lingue.",
    },
    projectDetail: {
      title: "{{title}}: caso studio",
    },
    blog: {
      title: "Blog: sviluppo, sicurezza e prodotti",
      description: "Articoli pratici su sviluppo, sicurezza e lancio di prodotti reali. Idee chiare, niente hype.",
    },
    contact: {
      title: "Contatti: prenota una call gratuita di 30 min",
      description: "Racconta a Half Half Man il tuo progetto o prenota una call gratuita di 30 minuti. Siti web, web app, app mobile e revisioni di sicurezza.",
    },
    faq: {
      title: "Domande frequenti",
      description: "Risposte alle domande più comuni su come lavorare con Half Half Man: processo, tempistiche, tecnologie e supporto continuativo.",
    },
    privacy: {
      title: "Informativa sulla privacy",
      description: "Come Half Half Man raccoglie, usa e protegge i tuoi dati personali, inclusi analytics e invii del modulo di contatto.",
    },
    notFound: {
      title: "Pagina non trovata",
      description: "La pagina che cerchi non esiste o è stata spostata.",
    },
  }
};

export default { translation };
