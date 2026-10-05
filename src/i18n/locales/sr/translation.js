import { MINIVOD_ITEMS, PROJECT_DETAIL_EXTRAS, COMING_SOON } from '../minivodLocales.js';

const translation = {
    home: {
      hero: {
        primaryCta: "Zakaži besplatan poziv od 30 min",
        secondaryCta: "Pogledaj radove",
      },
      featured: {
        readCaseStudy: "Pročitaj studiju slučaja",
      },
      closing: {
        title: "Imate projekat na umu?",
        subtitle: "Recite Half Half Man-u šta gradite. Besplatan poziv od 30 minuta je dovoljan da definišemo obim, uočimo rizike i dogovorimo sledeće korake.",
        secondaryCta: "Pošalji poruku",
      },
      mentorship: {
        title: "Želite da uđete u IT ili da podignete svoje veštine na viši nivo?",
        text: "Individualno i grupno mentorstvo iz programiranja, razvoja veb i mobilnih aplikacija i sajber bezbednosti, za početnike, one koji menjaju karijeru i profesionalce.",
        cta: "Pogledaj mentorstvo i coaching",
      },
    
        
    },
    nav: {
        home: 'Početna',
        about: 'O meni',
        services: 'Usluge',
        techStack: 'Tehnološki Stack',
        projects: 'Projekti',
        blog: 'Blog',
        contact: 'Kontakt',
        more: 'Više',
        toggleMenu: 'Prikaži meni',
        dropdown: {
            faq: 'Često postavljana pitanja',
            privacy: 'Politika privatnosti'
        },
        bookCall: "Zakaži poziv"
    },
    hero: {
        title: 'Povezivanje tehnologije i inovacija',
        subtitle: 'Full-Stack programer i stručnjak za bezbednost',
        cta: 'Pogledaj projekte'
    },
    techStack: {
        meta: {
            title: 'Tehnološki Stack - Half Half Man',
            description: 'Istražite tehnologije i alate koje koristimo za izradu aplikacija visokih performansi.',
            categoryDescription: 'Istražite alate i tehnologije povezane sa {{category}}.'
        },
        systemMap: {
            title: 'Mapa sistema',
            subtitle: 'Kako se stack povezuje kroz frontend, backend, bezbednost i ops.',
            groups: {
                frontend: 'Frontend',
                backend: 'Backend',
                security: 'Bezbednost',
                ops: 'Ops'
            },
            nodes: {
                reactTailwindVite: 'React, Tailwind, Vite',
                webflow: 'Webflow',
                djangoNode: 'Django / Node',
                xano: 'Xano',
                penTesting: 'Pen testing',
                secureCoding: 'Secure coding',
                deployment: 'Deployment',
                monitoring: 'Monitoring'
            }
        },
        bestForLabel: 'Najbolje za:',
        bestFor: {
            mvp: 'Lansiranje MVP-a',
            educational: 'Edukativna platforma',
            internalTools: 'Interni alati',
            marketingSite: 'Marketing sajt',
            securityAudits: 'Bezbednosni audit',
            securityAutomation: 'Automatizacija bezbednosti',
            performance: 'Poboljšanje performansi',
            stability: 'Stabilnost i dostupnost',
            securityHardening: 'Hardening bezbednosti'
        },
        related: {
            projectsLabel: 'Primeri projekata',
            postsLabel: 'Relevantni blog postovi',
            seeAllPosts: 'Pogledaj sve postove',
            noneYet: 'Uskoro.'
        },
        title: 'Stack iza svakog projekta',
        subtitle: 'Svrsishodni alati, precizna realizacija, sistemi napravljeni da traju — birani prema vašim ciljevima, ne zbog pompe.',
        seeFullStack: 'Pogledaj ceo stack',
        backToTechStack: 'Nazad na tehnološki stack',
        categoryNotFound: 'Kategorija nije pronađena.',
        categories: {
            code: {
                title: 'Inženjering koda',
                description: 'Precizno izrađen kod i promišljena arhitektura — napravljeni da rastu sa vašim poslovanjem, a ne protiv njega.'
            },
            nocode: {
                title: 'No-Code/Low-Code rešenja',
                description: 'Kada je brzina važna, pravi no-code alati brzo isporučuju vašu ideju — bez kompromisa po kvalitetu.'
            },
            security: {
                title: 'Prakse sajber bezbednosti',
                description: 'Bezbednost nije sloj koji se naknadno dodaje — ugrađena je u svaku liniju, štiteći vaše podatke od prvog dana.'
            },
            optimization: {
                title: 'Optimizacija i održavanje',
                description: 'Performanse i stabilnost po dizajnu — da vaš proizvod ostane brz i dostupan i dugo nakon lansiranja.'
            }
        },
        python: {
            name: 'Python',
            description: 'Moćan i svestran programski jezik.'
        },
        django: {
            name: 'Django',
            description: 'Napredni Python web framework za brzi razvoj.'
        },
        restApi: {
            name: 'REST API',
            description: 'Arhitektonski stil za izgradnju skalabilnih web servisa.'
        },
        nodejs: {
            name: 'Node.js',
            description: 'JavaScript okruženje zasnovano na Chrome V8 engine-u.'
        },
        express: {
            name: 'Express',
            description: 'Minimalistički i fleksibilan Node.js web framework.'
        },
        postgresql: {
            name: 'PostgreSQL',
            description: 'Moćan, open source objekno-relacioni sistem baza podataka.'
        },
        react: {
            name: 'React',
            description: 'JavaScript biblioteka za izradu korisničkih interfejsa.'
        },
        nextjs: {
            name: 'Next.js',
            description: 'React framework sa hibridnim statičkim i serverskim renderovanjem.'
        },
        tailwind: {
            name: 'Tailwind CSS',
            description: 'CSS framework zasnovan na utilitarnim klasama za brzi razvoj UI-ja.'
        },
        burpSuite: {
            name: 'Burp Suite',
            description: 'Moćan alat za testiranje bezbednosti web aplikacija.'
        },
        metasploit: {
            name: 'Metasploit',
            description: 'Framework za testiranje penetracije i eksploataciju ranjivosti.'
        },
        nmap: {
            name: 'Nmap',
            description: 'Skeniranje mreže za otkrivanje i bezbednosnu proveru.'
        },
        docker: {
            name: 'Docker',
            description: 'Platforma za razvoj, isporuku i pokretanje aplikacija u kontejnerima.'
        },
        kubernetes: {
            name: 'Kubernetes',
            description: 'Open-source sistem za automatizaciju deploy-a i upravljanje kontejnerizovanim aplikacijama.'
        },
        git: {
            name: 'Git',
            description: 'Distribuirani sistem za kontrolu verzija i praćenje izmena u kodu.'
        },
        backendSystems: {
            name: 'Backend sistemi',
            description: 'Čista logika, brz rad – osnova sigurnih, skalabilnih aplikacija. Tehnologije: Python, Node.js, Express.'
        },
        frontendEngineering: {
            name: 'Frontend inženjering',
            description: 'Interaktivan i intuitivan UI sa skalabilnom arhitekturom komponenti. Tehnologije: JavaScript, React, Tailwind, Vite.'
        },
        apiIntegration: {
            name: 'API i integracija',
            description: 'Pouzdana komunikacija između sistema kroz čiste, RESTful endpoint-e. Tehnologije: REST API, Axios, Postman.'
        },
        databasesPersistence: {
            name: 'Baze podataka i perzistencija',
            description: 'Strukturirani podaci, optimizovani upiti i pouzdano skladištenje za rastuće sisteme. Tehnologije: PostgreSQL, MySQL, SQLite, Django ORM.'
        },
        deploymentArchitecture: {
            name: 'Deploy i arhitektura',
            description: 'Od lokalnog razvoja do cloud spremnih sistema – deploy, monitoring, skaliranje. Tehnologije: Heroku, Netlify, Vercel, GitHub Actions.'
        },
        architectureSystemsThinking: {
            name: 'Arhitektura i sistemsko razmišljanje',
            description: 'Od osnovne strukture do principa čistog koda — rešenja su dizajnirana da budu skalabilna, održiva i dugotrajna.'
        },
        webflowMastery: {
            name: 'Webflow majstorstvo',
            description: 'Pixel-perfect interfejsi, responzivan dizajn i glatke animacije — sve vizuelno izgrađeno, spremno za produkciju u velikom obimu.'
        },
        xanoBackend: {
            name: 'Xano Backend',
            description: 'Moćan no-code backend koji se besprekorno povezuje sa Webflow-om. Sigurni API-jevi, autentikacija korisnika i logika baze podataka — bez pisanja serverskog koda.'
        },
        wizedIntegrations: {
            name: 'Wized integracije',
            description: 'Povežite Webflow sa dinamičkim podacima pomoću Wized-a. Prava aplikacija sa uslovnom logikom, korisničkim tokovima i interaktivnošću — bez tradicionalnog frontend framework-a.'
        },
        penetrationTesting: {
            name: 'Penetraciono testiranje',
            description: 'Simulacija napada pre nego što se dogode — identifikovanje ranjivosti koje skeneri propuštaju, kroz manuelne i automatske testove zasnovane na iskustvu.'
        },
        securityConsulting: {
            name: 'Konsalting iz bezbednosti',
            description: 'Bezbednost nije proizvod — to je proces. Od procene rizika do usklađenosti, dobićete pomoć za donošenje informisanih, otpornijih odluka.'
        },
        secureCodingAudits: {
            name: 'Sigurno kodiranje i revizije',
            description: 'Svaka linija koda se pregleda kroz prizmu bezbednosti, koristeći statičku analizu, najbolje prakse i revizije kako bi se eliminisale slabe tačke pre nego što postanu pretnje.'
        },
        performanceOptimization: {
            name: 'Optimizacija performansi',
            description: 'Od frontend renderovanja do vremena odgovora servera, svaki milisekund je podešen za glatko, neprekidno iskustvo.'
        },
        uptimeStability: {
            name: 'Dostupnost i stabilnost',
            description: 'Half-Half Man prati, krpi i održava sisteme kako bi vaša platforma ostala dostupna i otporna — iz dana u dan.'
        },
        technicalLongevity: {
            name: 'Tehnička dugovečnost',
            description: 'Uz proaktivno održavanje i skalabilnu arhitekturu, vaše rešenje se razvija zajedno sa vašim poslovanjem — bez prekida.'
        }
    },
    testimonials: {
        title: 'Pravi klijenti. Pravi projekti. Pravi rezultati.',
        items: {

            giota: {
                name: 'dr.Giota Gatsi',
                company: 'Edukator @ Škola modernog grčkog jezika na Aristotelovom univerzitetu u Solunu ; SEP @ Helenski otvoreni univerzitet',
                feedback: `Imala sam zadovoljstvo da sarađujem sa Half Half Man-om na dizajnu i razvoju zvaničnog sajta za našu konferenciju — i rezultat je zaista prevazišao sva očekivanja.
                          Pristupio je projektu sa izuzetnom profesionalnošću, kreativnošću i dubokim razumevanjem specifičnih potreba akademskog događaja. Sajt je lepo uhvatio duh i obim konferencije, nudeći učesnicima glatko, intuitivno i angažujuće korisničko iskustvo.
                          Od objavljivanja programa do rukovanja sažecima i upravljanja registracijama, platforma je bila robusna, sigurna i izuzetno laka za korišćenje.
                        Iskreno cenim njegovu posvećenost, odzivnost i tehničku stručnost, i od srca preporučujem Half Half Man-a svakoj instituciji ili organizaciji koja traži vrhunsko digitalno prisustvo.`
            },
            rastko: {
                name: 'Rastko Vićić',
                company: 'Freelance Framer Developer & Digital Marketing Specialist',
                feedback: `Iz prve ruke sam video dubinu stručnosti iza Half Half Man-a — od full-stack razvoja i dizajna sistema 
do njegove metične pažnje na performanse i bezbednost. Njegova sposobnost da prevede složene zahteve u jednostavna, skalabilna rešenja
je retka. On nije samo developer — on je inženjer sa okom dizajnera i umom stratega.`
            },
        }
    },
    about: {
        title: 'O Half-Half Man-u',
        subtitle: 'Više od brenda — disciplinovan način gradnje na koji vaše poslovanje može da računa.',
        blocks: {
            code: {
                title: 'Svrha u svakoj liniji',
                description: 'Half-Half Man piše kod sa namerom — rešenja napravljena da reše vaš stvarni problem, a ne samo da prođu demo.'
            },
            athlete: {
                title: 'Disciplina sportiste',
                description: 'Godine takmičarskog plivanja izgradile su disciplinu iza svakog projekta: preciznost, doslednost i postojan napredak na koji možete da računate.'
            },
            design: {
                title: 'Dizajn pre svega funkcionalan',
                description: 'Interfejsi koji su čisti i zaista upotrebljivi — da vaši korisnici dobiju iskustvo koje radi, a ne samo koje lepo izgleda.'
            },
            security: {
                title: 'Bezbednost po difoltu',
                description: 'Bezbednost je ugrađena od prvog commit-a, a ne dodata pred lansiranje — štiteći vaše podatke i vaše korisnike od prvog dana.'
            },
            communication: {
                title: 'Jasna komunikacija',
                description: 'Uvek znate u kojoj je fazi vaš projekat — ažuriranja jednostavnim jezikom, bez žargona, bez iznenađenja.'
            },
            brand: {
                title: 'Dve polovine, jedan sistem',
                description: 'Inženjerska dubina i sportska disciplina, kao jedno — ravnoteža koja dobre namere pretvara u isporučen, pouzdan softver.'
            }
        },
        profileAlt: "Profilna fotografija Half Half Man-a"
    },
    common: {
        next: 'Sledeće',
        prev: 'Prethodno',
        close: 'Zatvori',
        scrollToExplore: 'Skrolujte za istraživanje',
        logoAlt: 'Half Half Man logo',
        skipToContent: "Pređi na sadržaj",
        loading: "Učitavanje…"
    },
    slider: {
        ideas: {
            title: 'Half-Half Man gradi siguran softver na koji vaše poslovanje može da se osloni.',
            subtitle: 'Inženjerstvo, arhitektura i bezbednost — isporučeni kao jedan, pouzdan sistem.',
            button: 'Započnite projekat'
        },
        blog: {
            title: 'Pogledajte kako Half-Half Man razmišlja.',
            subtitle: 'Praktični tekstovi o bezbednosti, arhitekturi i isporuci stvarnih proizvoda — bez pompe.',
            button: 'Pročitajte blog'
        },
        projects: {
            title: 'Dokazi, ne obećanja.',
            subtitle: 'Istražite stvarne proizvode koje je Half-Half Man osmislio, obezbedio i isporučio.',
            button: 'Pogledajte radove'
          },
        stack: {
            title: 'Pravi alati, korišćeni na pravi način.',
            subtitle: 'Pogledajte tehnologije iza bezbednih i brzih rešenja Half-Half Man-a.',
            button: 'Istražite tehnologije'
        },
        services: {
            title: 'Od ideje do bezbednog, isporučenog proizvoda.',
            subtitle: 'Veb, mobilne aplikacije, backend i bezbednost — prilagođeni onome što vašem poslovanju zaista treba.',
            button: 'Pogledajte usluge'
        },
        about: {
            title: 'Ko je Half Half Man?',
            subtitle: 'Programer. Plivač. Kreator koji živi ono što programira.',
            button: 'Pročitajte moju priču'
        }
    },
    blog: {
        title: 'Uvidi i refleksije',
        description: 'Praktični tekstovi o inženjerstvu, bezbednosti i isporuci stvarnih proizvoda — jasno razmišljanje, bez pompe.',
        readMore: 'Pročitajte više',
        backToBlog: 'Nazad na blog',
        publishedOn: 'Objavljeno',
        by: 'autor',
        loading: 'Učitavanje blog postova...',
        error: {
            title: 'Greška pri učitavanju blog postova',
            fetchError: 'Neuspešno učitavanje blog postova. Pokušajte ponovo kasnije.',
            tryAgain: 'Pokušajte ponovo'
        },
        featuredImageAlt: 'Istaknuta slika za',
        noPosts: {
            message: 'Trenutno nema dostupnih blog postova.',
            checkBack: 'Proverite kasnije za novi sadržaj.'
        },
        comments: {
            title: 'Komentari',
            leave: 'Ostavite komentar',
            name: 'Ime',
            message: 'Poruka',
            submit: 'Pošalji',
            success: 'Komentar je uspešno poslat',
            error: 'Greška pri slanju komentara'
        },
        share: {
            title: 'Podelite ovaj post',
            twitter: 'Podeli na X (Twitter)',
            facebook: 'Podeli na Facebook',
            linkedin: 'Podeli na LinkedIn',
            copyLink: 'Kopiraj link',
            copied: 'Link je kopiran!'
        },
        meta: {
            title: 'Uvidi i refleksije',
            description: 'Praktični tekstovi o inženjerstvu, bezbednosti i isporuci stvarnih proizvoda — jasno razmišljanje, bez pompe.'
        },
        blog: [
            'Svaki red koji je napisan ima svoje značenje.',
            'Blog je mesto gde Half Half Man deli misli, lekcije i priče iz iskustva građenja i stvaranja.',
            'Ako želite da razumete kako Half Half Man razmišlja, ovo je idealno mesto za početak.',
            'Zaronite i otkrijte perspektive o tehnologiji, kreativnosti i rastu.'
        ]
    },
    services: {
        title: 'Usluge',
        subtitle: 'Kompletna rešenja — bezbedno projektovana, napravljena da rastu sa vašim poslovanjem.',
        webDev: {
            title: 'Veb i mobilni razvoj',
            description: 'Brze i bezbedne veb i mobilne aplikacije napravljene oko vaših ciljeva — od prezentacionog sajta do potpunog cross-platform proizvoda.'
        },
        security: {
            title: 'Sajber bezbednost',
            description: 'Penetraciono testiranje i hardening koji pronalaze propuste pre napadača — čuvajući vaše podatke i korisnike.'
        },
        tools: {
            title: 'Alati i automatizacija',
            description: 'Prilagođeni alati koji uklanjaju ponavljajući posao, da vaš tim isporučuje brže i gubi manje vremena.'
        },
        maintenance: {
            title: 'Održavanje',
            description: 'Kontinuirana ažuriranja i nadzor koji održavaju vašu platformu stabilnom, aktuelnom i dostupnom.'
        },
        performance: {
            title: 'Optimizacija performansi',
            description: 'Analize i ispravke koje ubrzavaju vašu aplikaciju — brže učitavanje, glatkije iskustvo, bolja konverzija.'
        },
        consulting: {
            title: 'Tehnički konsalting',
            description: 'Jasne smernice o arhitekturi, tehnologijama i bezbednosti — prave odluke dok su još jeftine.'
        },
        services: [
            'Pružamo sveobuhvatna digitalna rešenja prilagođena vašim potrebama.',
            'Svaka usluga je podržana godinama iskustva i dokazanom stručnošću.',
            'Naš fokus je na kreiranju sigurnih, skalabilnih i održivih rešenja.'
        ],
        mentorship: {
          title: "Mentorstvo i coaching",
          description: "Individualno i grupno mentorstvo za sve koji žele da uđu u svet IT-a, programiranja ili sajber bezbednosti, i za profesionalce koji žele da prodube znanje o određenoj tehnologiji.",
        }
    },
    projects: {
        meta: {
            title: 'Projekti - Half Half Man',
            description: 'Istražite naš portfelj inovativnih web aplikacija i rešenja.'
        },
        title: 'Dokaz, u produkciji',
        subtitle: 'Stvarni projekti koji pokazuju kako Half-Half Man projektuje, obezbeđuje i isporučuje.',
        featured: 'Istaknuti projekat',
        viewDetails: 'Pogledaj detalje',
        backToProjects: '← Nazad na projekte',
        projectNotFound: 'Projekat nije pronađen',
        list: {
            searchLabel: 'Pretraži projekte',
            searchPlaceholder: 'Pretraži projekte…',
            clearAll: 'Obriši sve',
            filters: {
                technology: 'Tehnologija',
                projectType: 'Tip projekta'
            },
            pagination: {
                pageOf: 'Strana {{page}} od {{total}}'
            },
            noResults: "Nijedan projekat ne odgovara ovim filterima."
        },
        detail: {
            technologiesUsed: 'Korišćene tehnologije',
            keyFeatures: 'Ključne karakteristike',
            challenges: 'Izazovi',
            solutions: 'Rešenja',
            projectGallery: 'Galerija projekta',
            viewImage: 'Pogledaj sliku',
            visitGithub: 'Pogledaj Github repozitorijum',
            visitDemo: 'Pogledaj demo',
            ...PROJECT_DETAIL_EXTRAS.sr,
            closeImage: "Zatvori sliku",
            previousImage: "Prethodna slika",
            nextImage: "Sledeća slika",
        },
        items: {
            ...MINIVOD_ITEMS.sr,
            portfolio: {
                title: 'Unutar Half Half Man portfolija',
                summary: 'Bezbedan, full-stack sajt u React-u, Tailwind-u i Sanity-ju — dokaz čiste arhitekture, brzine i višejezičnog dometa.',
                description: 'Sveobuhvatan portfolio sajt izgrađen sa React i Tailwind CSS, sa glatkim animacijama, internacionalizacijom i virtuelnim asistentom.',
                features: [
                    'Responzivan dizajn sa modernim UI/UX',
                    'Podrška za internacionalizaciju (i18n)',
                    'Interaktivne animacije sa Framer Motion',
                    'Integracija virtuelnog asistenta',
                    'SEO optimizacija',
                    'Kontakt forma sa Formspree',
                    'Integracija sa Calendly za zakazivanje'
                ],
                challenges: [
                    'Implementacija glatkih prelaza između stranica',
                    'Upravljanje višejezičnim prevodima',
                    'Optimizacija performansi za različite uređaje',
                    'Integracija više trećih servisa'
                ],
                solutions: [
                    'Korišćenje Framer Motion za fluidne animacije',
                    'Implementacija i18next za upravljanje prevodima',
                    'Optimizacija slika i podela koda',
                    'Kreiranje modularnog sistema za integraciju servisa'
                ]
            },
            welearngreek: {
                title: 'Gramatika, inženjerski',
                summary: 'Veb aplikacija koja složenu grčku gramatiku pretvara u intuitivne alate — kako Half-Half Man pravi prave proizvode oko stvarnih korisnika.',
                description: 'Neformalni alat za učenje napravljen da podrži studente i ljubitelje jezika u sticanju grčke gramatike na prirodan način. Platforma uključuje alate kao što su deklinacija imenica, konjugacija glagola, pametno beleženje vokabulara i jedinstveni etimološki analizator za reči grčkog porekla u stranim jezicima. Trenutno u aktivnom razvoju. Očekuje se da preraste u potpuno upotrebljivu aplikaciju koja podržava studente i nastavnike grčkog i drugih jezika.',
                features: [
                    'Deklinator imenica – generiše oblike imenica po padežima na grčkom jeziku.',
                    'Konjugator glagola – prikazuje konjugacije po vremenima i licima.',
                    'Alat za vokabular – beleži nove grčke reči onako kako se izgovaraju, sa prevodom na maternjem jeziku.',
                    'Transparent Words Engine – prikazuje i objašnjava reči grčkog porekla u različitim jezicima.',
                    'Fokus na praktičnu primenu – dizajniran da podrži stvarno učenje i zadržavanje kroz interakciju, a ne samo pasivno čitanje.'
                ],
                challenges: [
                    'Dizajniranje alata koji je pedagoški ispravan, ali neformalan i prijateljski.',
                    'Rukovanje složenim jezičkim pravilima (deklinacije, vremena) kroz dinamički UI.',
                    'Obezbeđivanje višejezične prilagodljivosti (skalabilno za druge jezike u budućnosti).',
                    'Integracija Transparent Words modula (osetljivost na intelektualnu svojinu).'
                ],
                solutions: [
                    'Modularni Django backend koji svaki alat tretira kao poseban API servis.',
                    'React frontend za responzivnu interakciju i dinamičko prikazivanje gramatike.',
                    'PostgreSQL za upravljanje vokabularom i pravilima.',
                    'Implementirano sigurno skladištenje i preuzimanje podataka',
                    'Napredni regex i modeli podataka za morfologiju glagola/imenica.',
                    'Čisti UX obrasci za pojednostavljenje interakcije sa složenom gramatikom.'
                ]
            },
            secureaccess: {
                title: 'Dekodiranje OAuth toka',
                summary: 'Jasan prikaz OAuth 2.0 toka — bezbedna autentikacija, osmišljena i objašnjena na pravi način.',
                description: 'Sveobuhvatna frontend simulacija savremenih autentifikacionih tokova koristeći OAuth 2.0 protokol. Ovaj projekat demonstrira kako se bezbedan pristup omogućava kroz razmenu tokena, preusmeravanje i autorizaciju korisnika — bez oslanjanja na treće strane. Uvodi kontrolu pristupa zasnovanu na ulogama (RBAC) i prikazuje kako se logika dozvola strukturira i sprovodi u aplikaciji. Dizajniran za jasnoću i prilagodljivost, ovaj showcase služi kao vodič za izgradnju sigurnih i skalabilnih sistema za prijavu koji daju prioritet zaštiti podataka korisnika i integritetu sistema.',
                features: [
                    'Sigurna Google OAuth 2.0 autentifikacija',
                    'Klijent/šifra čuvani kao promenljive okruženja',
                    'Odvojena podešavanja za razvoj i produkciju',
                    'Čist i minimalistički ekran za uspešnu prijavu',
                    'Potpuno implementiran i funkcionalan produkcioni endpoint',
                    'Preusmeravanja potpuno autorizovana i testirana',
                    'Korišćenje SECURE_SSL_REDIRECT, ALLOWED_HOSTS i odgovarajuće CSRF zaštite'
                ],
                challenges: [
                    'OAuth 401 / 400 greške zbog: obrisanog ili neusklađenog ID-a, pogrešnog ili nedostajućeg redirect URI-ja, quoted dictionary u .env, promenljive okruženja nisu sinhronizovane između .env i Railway',
                    'Railway automatski dodaje navodnike u promenljive',
                    'Error tracebacks ne prikazuju pun kontekst u produkciji',
                    'Nejasan AuthCanceled traceback iz social-auth-a'
                ],
                solutions: [
                    'Pažljivo usklađen GOOGLE_OAUTH2_CLIENT_ID i šifra između GCP i .env',
                    'Ispravljeni svi Redirect URI-jevi u Google Cloud Console',
                    'Korišćen json.loads() sa pravilno formatiranim JSON stringom (samo dvostruki navodnici)',
                    'Ručno proverene Railway promenljive okruženja putem Raw Editora',
                    'Pokrenut novi deploy nakon izmena umesto oslanjanja na implicitna ažuriranja',
                    'Tailwind isključen radi jasnoće i kontrole (klasično HTML/CSS templating)',
                    'Svi odgovori logovani i provereni putem Railway logova za finalni debugging'
                ]
            },
            bughunters: {
                title: 'Simulacija lova',
                summary: 'Kontrolisano okruženje koje demonstrira logiku penetracionog testiranja i etičku, odgovornu bezbednosnu praksu.',
                description: 'Kontrolisano okruženje koje replicira realne bezbednosne scenarije — izgrađeno za demonstraciju logike penetracionog testiranja, procesa odgovornog prijavljivanja i etičkog bug hunta.',
                features: [
                    'Simulirano Nmap skeniranje portova - emulira Nmap CLI izlaz radi demonstracije osnova mrežnog izviđanja u sigurnom okruženju.',
                    'HTTP Header Inspector - preuzima i prikazuje response header-e sa pravih sajtova, nudeći uvid u ponašanje i konfiguraciju servera.',
                    'Simulacija brute force napada - demonstrira dictionary napad na fiktivnu metu sa lažnim odgovorima — isključivo u edukativne svrhe.',
                    'Izvoz izveštaja - sve simulacije mogu se izvesti kao .txt fajlovi za dokumentaciju ili edukativnu referencu.',
                    'Eticki disclaimer uključen - Jasne poruke kroz aplikaciju naglašavaju njenu edukativnu prirodu, sa linkovima ka najboljim praksama i etičkim smernicama.'
                ],
                challenges: [
                    'Platforma za deploy (Nixpacks) nije automatski prepoznala Django, pa je bilo potrebno ručno konfigurisati Procfile, requirements.txt i runtime.txt.',
                    'Django ORM ograničenja zahtevala su lažnu konfiguraciju baze, iako aplikacija nije perzistentna.',
                    'Posebna pažnja da projekat ne može biti pogrešno shvaćen ili zloupotrebljen kao pravi alat za napad.'
                ],
                solutions: [
                    'Custom build pipeline za Railway deploy, uključujući minimalne Django zahteve.',
                    'Migracije zadovoljene korišćenjem mock šema da bi se ispunila Django očekivanja bez čuvanja pravih podataka.',
                    'Eticki aspekti implementirani kroz statične disclaimere i reference na najbolje prakse — naglašavajući da je alat kontrolisana simulacija, a ne platforma za eksploataciju.'
                ]
            },
            webflow: {
                title: 'Od Webflow-a do workflow-a',
                summary: 'No-code Webflow projekat refaktorisan uz pomoć AI u čist, semantički, produkcijski kod — spoj brzine i kvaliteta.',
                description: 'Vizuelni koncept izgrađen u Webflow-u, zatim doveden do produkcijskog koda. Korišćenjem AI refaktorisanja kroz Cursor IDE, izvezeni layout je transformisan u čist, skalabilan i pristupačan kod — spajajući brzinu no-code pristupa sa kvalitetom full-code rešenja.',
                features: [
                    'AI refaktorisanje koda - transformiše Webflow-ov izvezeni HTML/CSS u čist, semantički, produkcioni kod koristeći GPT u Cursor IDE',
                    'Semantička HTML5 struktura - zamenjuje generički div-based layout semantičkim tagovima (section, main, article, itd.) radi pristupačnosti i SEO-a.',
                    'Optimizovan i očišćen CSS - refaktorisani stilovi za bolju čitljivost, održavanje i konzistentnost dizajna i razmaka.',
                    'Optimizovan copy za konverziju - prepravljeni hero sekcije, CTA i mikrocopy za veću jasnoću, ton i angažovanje korisnika',
                    'Python-powered local preview - Python-powered local preview',
                    'Verziona kontrola putem GitHub-a - sve izmene u kodu prate commit istoriju, branch-eve i spremne su za saradnju.',
                    'Brz deploy putem Netlify-a - finalni build hostovan na Netlify-u sa instant deploy-om sa GitHub-a, podržava CI tokove.'
                ],
                challenges: [
                    'Webflow eksportuje kod sa nesemantičkim <div> strukturama i viškom klasa.',
                    'Staticki resursi (slike, fontovi) ponekad nisu pravilno mapirani tokom lokalnog pregleda',
                    'Nema direktne podrške za HTML import nazad u Webflow što ograničava round-tripping',
                ],
                solutions: [
                    'Refaktorisana HTML struktura korišćenjem GPT-a za primenu semantičkih tagova (section, main, article)',
                    'Očišćen i grupisan CSS za bolju održivost i čitljivost',
                    'Prepravljeni heading-i i CTA za ubedljiviju, UX-driven poruku.',
                    'Python za lokalni prikaz statičkih fajlova i ispravnu mapu resursa',
                    'Sve izmene verzionisane putem GitHub-a za praćenje, a deploy besprekorno odrađen putem Netlify-a',
                ]
            }
        }
    },
    contact: {
        meta: {
            title: 'Kontakt - Half Half Man',
            description: 'Zakažite poziv ili pošaljite poruku Half-Half Man-u — i počnite da gradite svoj projekat na pravi način.'
        },
        title: 'Recite Half-Half Man-u o svom projektu — zakažite poziv ili pošaljite poruku, i dobićete odgovor ubrzo.',
        calendly: {
            title: 'Zakažite 30-minutni poziv',
            beforeYouBook: 'Pre nego što zakažete:',
            bullets: {
                whatHappensLabel: 'Šta se dešava na pozivu:',
                whatHappens: 'kratak uvod, vaši ciljevi, obim i sledeći koraci.',
                whoForLabel: 'Za koga jeste / nije:',
                whoFor: 'novi projekti, provere ili poboljšanja — ne hitni zahtevi tipa „popravi za 5 minuta“.'
            },
            error: {
                title: 'Zakažite poziv',
                description: 'Nije moguće učitati widget za zakazivanje. Koristite kontakt formu ispod ili zakažite direktno.',
                button: 'Zakažite na Calendly-ju'
            }
        },
        form: {
            title: 'Pošaljite poruku',
            name: {
                label: 'Vaše ime',
                placeholder: 'Unesite vaše puno ime'
            },
            email: {
                label: 'Email adresa',
                placeholder: 'vas@email.com'
            },
            subject: {
                label: 'Tema',
                placeholder: 'Tema ili pitanje'
            },
            message: {
                label: 'Poruka',
                placeholder: 'Napišite vašu poruku ovde...'
            },
            submit: 'Pošalji poruku',
            sending: 'Slanje...',
            success: 'Poruka je uspešno poslata!',
            error: 'Nešto nije u redu. Pokušajte ponovo.',
            back: "Nazad",
            next: "Dalje",
            budget: {
              label: "Okvirni budžet",
            },
            projectType: {
              label: "Za šta vam je potrebna pomoć?",
              options: {
                new_website: "Novi sajt",
                redesign: "Redizajn sajta",
                security_review: "Bezbednosna provera",
                course_mentoring: "Kurs / mentorstvo",
                other: "Nešto drugo",
              },
            },
            timeline: {
              label: "Kada biste želeli da počnete?",
              options: {
                asap: "Što pre (1–4 nedelje)",
                quarter: "Ovog kvartala (1–3 meseca)",
                flexible: "Fleksibilno (3+ meseca)",
              },
            },
            step2Hint: "Okvirni iznosi su sasvim u redu – samo pomažu da uskladimo očekivanja.",
            step3Hint: "Podelite malo konteksta: trenutno stanje, ciljeve i šta bi ovaj projekat činilo uspešnim.",
            nextSteps: "Sledeći koraci:",
            nextStepsScheduleLabel: "Termin:",
            nextStepsSchedule: "zakažite poziv od 30 minuta ako želite da krenemo brže.",
            nextStepsEmailLabel: "Email:",
            nextStepsEmail: "odgovoriću na adresu koju ste naveli.",
            nextStepsFaqLabel: "Česta pitanja:",
            nextStepsFaq: "u međuvremenu pogledajte česta pitanja.",
            scheduleButton: "Zakaži poziv",
            faqButton: "Pročitaj česta pitanja",
            sendAnother: "Pošalji još jednu poruku",
            errors: {
              nameRequired: "Ime je obavezno",
              nameInvalid: "Unesite ispravno ime",
              emailRequired: "Email je obavezan",
              emailInvalid: "Unesite ispravnu email adresu",
              subjectRequired: "Naslov je obavezan",
              subjectInvalid: "Unesite ispravan naslov",
              messageRequired: "Poruka je obavezna",
              messageTooShort: "Poruka mora imati najmanje 10 karaktera",
              projectTypeRequired: "Izaberite vrstu projekta",
              budgetRangeRequired: "Izaberite okvirni budžet",
              timelineRequired: "Izaberite vremenski okvir",
            },
            validationError: "Ispravite označena polja.",
            rateLimit: "Sačekajte malo pre nego što pokušate ponovo.",
            blocked: "Slanje je blokirano. Sačekajte trenutak i pokušajte ponovo."
        },
        contact: [
            'Half Half Man je uvek spreman za razgovor. Ako želite da stupite u kontakt, možete poslati poruku ili zakazati poziv sa Half Half Man-om!'
        ],
        info: {
          title: "Više volite email?",
          location: "Sedište u Grčkoj, sarađujemo sa klijentima širom sveta.",
          replyTime: "Odgovaramo u roku od 24 sata radnim danima.",
        }
    },
    faq: {
        meta: {
            title: 'Česta pitanja - Half Half Man',
            description: 'Pronađite odgovore na najčešća pitanja o našim uslugama.'
        },
        title: 'Često postavljana pitanja',
        items: [
            {
                id: 'services',
                question: 'Koje usluge nudite?',
                answer: 'Nudimo full-stack web razvoj, konsalting iz sajber bezbednosti i tehničko održavanje. Naša ekspertiza uključuje React, Node.js, Python i testiranje bezbednosti.'
            },
            {
                id: 'process',
                question: 'Kako izgleda vaš razvojni proces?',
                answer: 'Pratimo agilnu metodologiju sa redovnom komunikacijom sa klijentima. Svaki projekat počinje detaljnim prikupljanjem zahteva, zatim sledi iterativni razvoj sa kontinuiranim povratnim informacijama i testiranjem.'
            },
            {
                id: 'security',
                question: 'Kako obezbeđujete sigurnost u projektima?',
                answer: 'Bezbednost je integrisana od samog početka. Primenujemo najbolje prakse kao što su OWASP smernice, redovne bezbednosne provere i penetraciono testiranje kako bismo osigurali zaštitu vaše aplikacije od uobičajenih ranjivosti.'
            },
            {
                id: 'timeline',
                question: 'Koliko traje izrada projekta?',
                answer: 'Vreme izrade zavisi od složenosti i zahteva. Tipična web aplikacija traje 2-3 meseca od koncepta do lansiranja, uz kontinuiranu podršku i održavanje nakon toga.'
            },
            {
                id: 'contact',
                question: 'Kako mogu da vas kontaktiram?',
                answer: 'Možete nas kontaktirati putem forme na sajtu ili zakazati 30-minutni konsultativni poziv. Obično odgovaramo u roku od 24 sata tokom radnih dana.'
            },
            {
                id: 'maintenance',
                question: 'Da li nudite stalno održavanje?',
                answer: 'Da, nudimo sveobuhvatne pakete održavanja koji uključuju redovna ažuriranja, bezbednosne zakrpe, praćenje performansi i tehničku podršku kako bi vaša aplikacija radila besprekorno.'
            }
        ]
    },
    privacy: {
        meta: {
            title: 'Politika privatnosti - Half Half Man',
            description: 'Saznajte kako pažljivo i odgovorno postupamo sa vašim ličnim podacima.'
        },
        title: 'Politika privatnosti',
        lastUpdated: 'Poslednje ažuriranje: {{date}}',
        sections: [
          {
            id: "who-we-are",
            title: "1. Ko smo mi",
            content: "Ovim sajtom (half-half-man.com) upravlja Half Half Man, studio za veb razvoj i sajber bezbednost sa sedištem u Grčkoj. Half Half Man je rukovalac podacima o ličnosti opisanim u ovoj politici. Za sva pitanja i zahteve u vezi sa privatnošću pišite na contact@half-half-man.com.",
          },
          {
            id: "data-we-collect",
            title: "2. Koje podatke prikupljamo",
            content: "Prikupljamo samo ono što nam je potrebno. Kontakt forma: ime, email adresa, naslov, vrsta projekta, okvirni budžet, rok i poruka, kao i tehnički podaci koji se šalju sa formom (vreme slanja, vrsta pregledača i stranica sa koje ste došli). Zakazivanje poziva: podaci koje unosite u Calendly kalendar, kao što su ime, email i odgovori na pitanja pri zakazivanju. Analitika, samo ako prihvatite analitičke kolačiće: posećene stranice, približna lokacija, vrsta uređaja i pregledača i način na koji ste pronašli sajt, povezani sa nasumičnim identifikatorom. Tehnički podaci: kao i kod svakog sajta, naš hosting provajder obrađuje vašu IP adresu i podatke o zahtevu kako bi prikazao stranice i zaštitio sajt od zloupotrebe.",
          },
          {
            id: "purposes",
            title: "3. Zašto ih koristimo (pravni osnov)",
            content: "Da bismo odgovorili na vaš upit i pripremili ili pružili naše usluge (čl. 6(1)(b) GDPR: radnje pre zaključenja ugovora na vaš zahtev i izvršenje ugovora). Da bismo razumeli kako se sajt koristi i unapredili ga, isključivo uz vašu saglasnost (čl. 6(1)(a) GDPR), koju možete povući u svakom trenutku. Da bismo bezbedno vodili sajt i sprečili zloupotrebe (čl. 6(1)(f) GDPR: naš legitimni interes). Ne prodajemo vaše podatke, ne koristimo ih za oglašavanje i ne donosimo automatizovane odluke o vama.",
          },
          {
            id: "providers",
            title: "4. Pružaoci usluga",
            content: "Koristimo pouzdane pružaoce usluga koji obrađuju podatke u naše ime: Cloudflare (hosting, isporuka sadržaja i bezbednost), Formspree (prosleđuje poruke sa kontakt forme), Calendly (zakazivanje poziva), Google Analytics (statistika sajta, samo uz vašu saglasnost) i Sanity (sadržaj bloga). Svaki pružalac dobija samo podatke koji su mu potrebni za njegov zadatak.",
          },
          {
            id: "transfers",
            title: "5. Prenos podataka van EU",
            content: "Neki od ovih pružalaca usluga imaju sedište ili servere u Sjedinjenim Američkim Državama. Kada se podaci o ličnosti prenose van Evropskog ekonomskog prostora, prenos se zasniva na Okviru za privatnost podataka EU–SAD ili na standardnim ugovornim klauzulama Evropske komisije.",
          },
          {
            id: "retention",
            title: "6. Koliko dugo čuvamo podatke",
            content: "Upiti i povezani emailovi: onoliko koliko je potrebno da se obradi vaš zahtev, i do 2 godine nakon poslednjeg kontakta, osim ako ugovor ne zahteva duže (na primer zbog fakturisanja i knjigovodstva). Analitički podaci: automatski se brišu posle 14 meseci. Podaci o zakazivanju: čuvaju se u Calendly-ju samo dok su potrebni za sastanak i dalju komunikaciju.",
          },
          {
            id: "cookies",
            title: "7. Kolačići i slične tehnologije",
            content: "Sajt u vašem pregledaču čuva dva mala podatka koja su mu potrebna za rad: vaš izbor u vezi sa kolačićima i željeni jezik. Kolačići Google Analytics-a (_ga, _ga_*) postavljaju se samo ako prihvatite analitiku. Calendly kalendar na stranici za kontakt obezbeđuje Calendly i on prilikom učitavanja može postaviti sopstvene kolačiće. Svoj izbor možete promeniti u svakom trenutku preko „Podešavanja kolačića“ na dnu svake stranice.",
          },
          {
            id: "your-rights",
            title: "8. Vaša prava",
            content: "Prema GDPR-u imate pravo na pristup svojim podacima, njihovu ispravku ili brisanje, ograničenje obrade i prigovor na obradu, prenosivost podataka i pravo da u svakom trenutku povučete saglasnost, bez uticaja na raniju obradu. Da biste ostvarili ova prava, pišite na contact@half-half-man.com; odgovaramo u roku od mesec dana. Takođe možete podneti pritužbu Helenskom organu za zaštitu podataka (www.dpa.gr).",
          },
          {
            id: "security",
            title: "9. Bezbednost",
            content: "Sajt se isporučuje isključivo preko HTTPS-a uz stroga bezbednosna zaglavlja, prikupljamo što manje podataka, a pristup upitima imaju samo osobe koje ih obrađuju.",
          },
          {
            id: "updates",
            title: "10. Izmene ove politike",
            content: "Ovu politiku možemo ažurirati kada se promene naše usluge ili propisi. Datum na vrhu pokazuje važeću verziju, a značajne izmene biće istaknute na ovoj stranici.",
          },
        ],
        footer: {
          overview: "Ova politika jednostavnim rečima objašnjava koje podatke o ličnosti ovaj sajt obrađuje i zašto.",
          contact: "Pitanja o privatnosti? Pišite na contact@half-half-man.com.",
        }
    },
    comingSoon: COMING_SOON.sr,
    chatbot: {
        title: 'Teo',
        welcome: 'Zdravo! Moje ime je Teo. Ja sam vaš virtuelni vodič na ovom sajtu. Ako imate pitanja o projektima, uslugama i načinu rada Half Half Man-a — tu sam da pomognem. Bez žurbe. Bez buke. Samo odgovori koji su vam potrebni.',
        about: [
            'Half Half Man je filozofija ravnoteže — između tehnologije i čovečnosti, logike i kreativnosti.',
            'Naša misija je da kreiramo digitalna rešenja koja ne samo da besprekorno funkcionišu, već i inspirišu i povezuju ljude.',
            'Verujemo da prava inovacija nastaje kada se svrha spoji sa strašću, a svaki projekat je prilika za stvaranje značajnog uticaja.',
            'Vizija nije samo gledanje u budućnost, već njeno oblikovanje — red po red promišljenog koda.'
        ],
        services: 'Naše usluge su pažljivo osmišljene sa preciznošću i svrhom. Od web razvoja do sajber bezbednosti, svako rešenje je dizajnirano da služi višoj viziji uz tehničku izvrsnost.',
        projects: 'Naši projekti pokazuju kako tehnička stručnost može stvoriti značajan uticaj. Svaka implementacija nosi funkcionalnu izvrsnost i promišljenu posvećenost širem cilju.',
        options: {
            about: 'Reci mi više o Half Half Man-u',
            services: 'Koje usluge nudi Half Half Man?',
            blog: 'Mogu li da pročitam neka razmišljanja i uvide Half Half Man-a?',
            projects: 'Možeš li mi pokazati primere rada Half Half Man-a?',
            contact: 'Želim da stupim u kontakt - Kako mogu kontaktirati Half Half Man?',
            continue: 'Nastavi',
            restart: 'Počni iznova'
        },
        flow: {
            about: {
                0: 'Half Half Man je filozofija ravnoteže — između tehnologije i čovečnosti, logike i kreativnosti.',
                1: 'Naša misija je da kreiramo digitalna rešenja koja ne samo da besprekorno funkcionišu, već i inspirišu i povezuju ljude.',
                2: 'Verujemo da prava inovacija nastaje kada se svrha spoji sa strašću, a svaki projekat je prilika za stvaranje značajnog uticaja.',
                3: 'Vizija nije samo gledanje u budućnost, već njeno oblikovanje — red po red promišljenog koda.'
            },
            services: {
                0: 'Half Half Man nudi niz usluga osmišljenih da unaprede vaše digitalno putovanje.',
                1: 'Od prilagođenog web razvoja do robusne sajber bezbednosti, svako rešenje je prilagođeno vašim jedinstvenim potrebama.',
                2: 'Naš pristup kombinuje tehničku izvrsnost sa dubokim razumevanjem vaših poslovnih ciljeva.',
                3: 'Otkrijte kako naše usluge mogu pomoći da postignete trajne rezultate.'
            },
            blog: {
                0: 'Svaki red koji je napisan ima svoje značenje.',
                1: 'Blog je mesto gde Half Half Man deli misli, lekcije i priče iz iskustva građenja i stvaranja.',
                2: 'Ako želite da razumete kako Half Half Man razmišlja, ovo je idealno mesto za početak.',
                3: 'Zaronite i otkrijte perspektive o tehnologiji, kreativnosti i rastu.'
            },
            projects: {
                0: 'Istražite pažljivo odabrane projekte koji prikazuju tehničke veštine i kreativno rešavanje problema.',
                1: 'Svaki projekat je izgrađen sa pažnjom, stručnošću i fokusom na stvarni uticaj.',
                2: 'Pogledajte kako ideje postaju stvarnost kroz promišljen dizajn i robusni razvoj.'
            },
            contact: {
                0: 'Half Half Man je uvek spreman za razgovor. Ako želite da stupite u kontakt, možete poslati poruku ili zakazati poziv sa Half Half Man-om!'
            }
        }
    },
    footer: {
        slogan: "Sinteza koda i vode",
        navigationTitle: "Navigacija",
        connectTitle: "Povežite se",
        copyright: "Sva prava zadržana.",
        links: {
            home: "Početna",
            techstack: "Tehnološki stack",
            projects: "Projekti",
            blog: "Blog",
            contact: "Kontakt",
            faq: "Često Postavljana Pitanja",
            privacypolicy: "Politika Privatnosti"
        },
        cookieSettings: "Podešavanja kolačića"
    },
    cookies: {
      title: "Kolačići i privatnost",
      intro: "Koristimo neophodne kolačiće za rad sajta. Uz vašu saglasnost koristimo i analitičke kolačiće (Google Analytics) da bismo razumeli kako se sajt koristi.",
      readMore: "Više informacija u",
      privacyPolicy: "Politici privatnosti",
      customize: "Prilagodi",
      hideOptions: "Sakrij opcije",
      rejectNonEssential: "Odbij neobavezne",
      acceptAll: "Prihvati sve",
      necessary: "Neophodni",
      necessaryDescription: "Uvek uključeni. Potrebni za osnovne funkcije.",
      analytics: "Analitika",
      analyticsDescription: "Pomažu nam da razumemo korišćenje i unapredimo sajt.",
      enableAnalytics: "Uključi analitičke kolačiće",
      savePreferences: "Sačuvaj podešavanja",
    },
    notFound: {
      title: "Stranica nije pronađena",
      description: "Stranica koju tražite ne postoji (ili je premeštena).",
      goHome: "Na početnu",
      viewProjects: "Pogledaj projekte",
    },
    blogPost: {
      loading: "Učitavanje članka...",
      errorTitle: "Greška pri učitavanju članka",
      tryAgain: "Pokušaj ponovo",
      backToBlog: "Nazad na blog",
      byAuthor: "Autor: {{name}}",
      share: "Podeli:",
      shareOn: "Podeli na {{network}}",
      copyLink: "Kopiraj link",
      linkCopied: "Link je kopiran",
      errors: {
        timeout: "Članak se učitava duže nego što je očekivano. Pokušajte ponovo.",
        generic: "Došlo je do greške pri učitavanju članka. Pokušajte ponovo.",
        unavailable: "Ovaj sadržaj nije dostupan ili nije ispravno formatiran.",
      },
    },
    seo: {
      home: {
        title: "Half Half Man | Studio za veb razvoj i bezbednost",
        description: "Half Half Man pravi brze i bezbedne sajtove, veb i mobilne aplikacije za osnivače i timove: React, Django i bezbednost urađeni kako treba. Zakažite besplatan poziv.",
      },
      techStack: {
        title: "Tehnološki stek: alati sa kojima radimo",
        description: "Frejmvorci, platforme i bezbednosne prakse koje Half Half Man koristi za brze veb i mobilne proizvode koje je lako održavati.",
      },
      techStackDetail: {
        title: "{{category}}: tehnološki stek",
      },
      projects: {
        title: "Projekti i studije slučaja",
        description: "Studije slučaja veb aplikacija, mobilnih aplikacija i bezbednosnih alata koje je izradio Half Half Man, od striming platformi do alata za učenje jezika.",
      },
      projectDetail: {
        title: "{{title}}: studija slučaja",
      },
      blog: {
        title: "Blog: razvoj, bezbednost i proizvodi",
        description: "Praktični tekstovi o razvoju softvera, bezbednosti i isporuci pravih proizvoda. Jasno razmišljanje, bez prenaduvavanja.",
      },
      contact: {
        title: "Kontakt: zakažite besplatan poziv od 30 min",
        description: "Recite Half Half Man-u o svom projektu ili zakažite besplatan poziv od 30 minuta. Sajtovi, veb i mobilne aplikacije, bezbednosne provere.",
      },
      faq: {
        title: "Česta pitanja",
        description: "Odgovori na česta pitanja o saradnji sa Half Half Man-om: proces, rokovi, tehnologije i podrška.",
      },
      privacy: {
        title: "Politika privatnosti",
        description: "Kako Half Half Man prikuplja, koristi i štiti vaše lične podatke, uključujući analitiku i poruke sa kontakt forme.",
      },
      notFound: {
        title: "Stranica nije pronađena",
        description: "Stranica koju tražite ne postoji ili je premeštena.",
      },
      thankYou: {
        title: "Hvala",
        description: "Vaša poruka je poslata. Half Half Man će odgovoriti u roku od 24 sata radnim danima.",
      },
    },
    servicePages: {
      common: {
        allServices: "← Sve usluge",
        learnMore: "Saznaj više",
        whatYouGet: "Šta dobijate",
        goodFitFor: "Idealno za",
        howItWorks: "Kako radimo",
        relatedWork: "Povezani projekti",
        faqTitle: "Pitanja",
        process: [
          {
            title: "Besplatan uvodni poziv",
            text: "Poziv od 30 minuta da razumemo vaše ciljeve, ograničenja i rokove.",
          },
          {
            title: "Obim i plan",
            text: "Jasan pisani obim sa fazama, rizicima i procenom, pre nego što rad počne.",
          },
          {
            title: "Izrada i pregled",
            text: "Rad u kratkim iteracijama sa redovnim izveštajima, da vidite napredak i na vreme korigujete pravac.",
          },
          {
            title: "Pokretanje i podrška",
            text: "Pažljivo puštanje u rad, jasna primopredaja i podrška nakon pokretanja.",
          },
        ],
        topics: "Teme",
      },
      webDev: {
        intro: "Sajtovi, veb i mobilne aplikacije koje su brze, bezbedne i lake za proširivanje: od fokusiranog prezentacionog sajta do kompletnog proizvoda za sve platforme.",
        deliverables: [
          "Responsivni sajt ili veb aplikacija u React-u sa Django ili Node backend-om",
          "iOS i Android aplikacije iz jednog React Native koda, spremne za prodavnice",
          "Bezbedno urađena prijava, plaćanja i pretplate (Stripe, kupovine u aplikaciji)",
          "SEO, pristupačnost i performanse ugrađeni od prve verzije",
        ],
        goodFor: [
          "Osnivače koji žele da ideju ili prototip pretvore u pravi proizvod",
          "Mala preduzeća kojima treba profesionalan i brz sajt",
          "Timove kojima treba dodatni razvojni kapacitet za novu funkcionalnost ili aplikaciju",
        ],
        faq: [
          {
            question: "Koliko traje tipičan projekat?",
            answer: "Fokusiran sajt obično traje nekoliko nedelja. Tipična veb aplikacija traje 2–3 meseca od ideje do pokretanja, u zavisnosti od obima.",
          },
          {
            question: "Možete li da radite na postojećem kodu?",
            answer: "Da. Počinjemo kratkim pregledom postojećeg koda i arhitekture, a zatim se dogovaramo šta zadržavamo, unapređujemo ili pravimo iznova.",
          },
          {
            question: "Radite li i veb i mobilne aplikacije?",
            answer: "Da. Veb aplikacije radimo u React-u, a mobilne u React Native-u, sa istim backend-om i često velikim delom zajedničke logike.",
          },
        ],
      },
      security: {
        intro: "Penetraciono testiranje, bezbednosne provere i ojačavanje sistema koji pronalaze propuste pre napadača, uz jasne ispravke koje vaš tim može da primeni.",
        deliverables: [
          "Penetraciono testiranje veb aplikacija na osnovu OWASP Top 10",
          "Bezbednosna provera koda, autentifikacije i konfiguracije infrastrukture",
          "Izveštaj sa prioritetima i jasnim, praktičnim ispravkama",
          "Pomoć pri primeni ispravki i ponovno testiranje nakon toga",
        ],
        goodFor: [
          "Proizvode pred pokretanje ili one koji rade sa osetljivim podacima",
          "Timove koji se pripremaju za bezbednosni upitnik ili reviziju klijenta",
          "Firme koje posle incidenta žele da znaju gde stoje",
        ],
        faq: [
          {
            question: "Šta obuhvata bezbednosna provera?",
            answer: "Testiranje autentifikacije, kontrole pristupa, obrade unosa, sesija i konfiguracije po OWASP smernicama, kao i proveru kako se čuvaju tajni podaci i lozinke.",
          },
          {
            question: "Da li će testiranje uticati na sajt koji radi?",
            answer: "Testiranje se unapred dogovara i ograničava da ne bi bilo prekida. Kad god je moguće, radi se na test (staging) okruženju.",
          },
          {
            question: "Da li samo prijavljujete probleme ili ih i ispravljate?",
            answer: "Oboje. Dobijate izveštaj sa prioritetima, a ispravke možemo da uradimo mi ili zajedno sa vašim timom.",
          },
        ],
      },
      tools: {
        intro: "Alati po meri i automatizacija koji uklanjaju ponavljajući posao, povezuju vaše sisteme i vraćaju vreme vašem timu.",
        deliverables: [
          "Interni alati i kontrolne table prilagođeni načinu rada vašeg tima",
          "Skripte i integracije koje povezuju servise koje već koristite",
          "Automatizovani tokovi za izveštaje, obradu podataka i objavljivanje",
          "Dokumentacija kako bi tim mogao da koristi i prilagođava alate",
        ],
        goodFor: [
          "Timove koji svake nedelje gube sate na ručne, ponavljajuće zadatke",
          "Firme čiji alati ne komuniciraju međusobno",
          "Proizvode kojima treba pouzdan proces izrade i objavljivanja",
        ],
        faq: [
          {
            question: "Šta može da se automatizuje?",
            answer: "Većina ponavljajućeg posla sa jasnim pravilima: prenos podataka između sistema, izveštaji, obrada fajlova, obaveštenja i objavljivanje.",
          },
          {
            question: "Da li moram da zamenim postojeće alate?",
            answer: "Najčešće ne. Automatizacija najbolje radi preko alata koje već koristite, povezujući ih kroz njihove API-je.",
          },
          {
            question: "Ko održava alate posle?",
            answer: "Dobijate dokumentovan, čitljiv kod koji možete sami da održavate, ili to možemo mi kroz plan održavanja.",
          },
        ],
      },
      maintenance: {
        intro: "Stalna ažuriranja, nadzor i ispravke koji drže vaš sajt ili aplikaciju stabilnim, bezbednim i ažurnim, tako da se problemi uoče pre nego što ih korisnici primete.",
        deliverables: [
          "Redovna ažuriranja zavisnosti, frejmvorka i bezbednosne zakrpe",
          "Nadzor dostupnosti i grešaka uz brzu reakciju",
          "Rezervne kopije i testiran plan oporavka",
          "Manja unapređenja i ispravke kako se vaše potrebe menjaju",
        ],
        goodFor: [
          "Firme koje se svakodnevno oslanjaju na svoj sajt ili aplikaciju",
          "Proizvode koje je napravio neko ko više nije dostupan",
          "Timove koji žele da se fokusiraju na nove funkcionalnosti, a ne na održavanje",
        ],
        faq: [
          {
            question: "Šta obuhvata plan održavanja?",
            answer: "Redovna ažuriranja i bezbednosne zakrpe, nadzor, rezervne kopije, tehničku podršku i određeno vreme za manja unapređenja.",
          },
          {
            question: "Možete li da održavate projekat koji niste vi napravili?",
            answer: "Da. Počinjemo pregledom da bismo razumeli projekat i njegove rizike, a zatim preuzimamo ažuriranja i podršku.",
          },
          {
            question: "Koliko brzo reagujete na probleme?",
            answer: "Rokovi za odgovor se dogovaraju u planu. Okvirno odgovaramo u roku od 24 sata radnim danima, a brže kod kritičnih problema.",
          },
        ],
      },
      performance: {
        intro: "Analize i ciljana unapređenja koja ubrzavaju učitavanje vašeg sajta ili aplikacije i čine ih glađim za korišćenje, za bolje rangiranje i više konverzija.",
        deliverables: [
          "Analiza performansi sa Core Web Vitals pokazateljima i podacima stvarnih korisnika",
          "Brže učitavanje kroz optimizaciju slika, koda i keširanja",
          "Optimizacija backend-a i upita ka bazi tamo gde je važno",
          "Merenja pre i posle da biste videli efekat",
        ],
        goodFor: [
          "Sajtove sa sporim stranicama ili lošim Core Web Vitals rezultatima",
          "Prodavnice i landing stranice gde brzina utiče na prodaju",
          "Aplikacije koje su postale spore kako su rasle",
        ],
        faq: [
          {
            question: "Zašto je brzina stranice važna?",
            answer: "Brze stranice zadržavaju posetioce, bolje konvertuju i bolje se rangiraju: Google koristi Core Web Vitals kao signal za rangiranje.",
          },
          {
            question: "Kako merite poboljšanje?",
            answer: "Merimo pre i posle laboratorijskim alatima i podacima stvarnih korisnika i rezultate delimo u kratkom izveštaju.",
          },
          {
            question: "Da li sajt mora da se pravi iznova?",
            answer: "Retko. Najveći deo poboljšanja dolazi od ciljanih izmena slika, učitavanja koda, keširanja i sporih upita.",
          },
        ],
      },
      consulting: {
        intro: "Jasni, nezavisni saveti o arhitekturi, tehnologiji i bezbednosti, da se važne odluke donesu rano, dok ih je još jeftino menjati.",
        deliverables: [
          "Izbor arhitekture i tehnologija za novi proizvod",
          "Pregled postojećeg sistema sa planom prioriteta",
          "Smernice za bezbednost i skalabilnost pre pokretanja",
          "Drugo mišljenje o ponudama, procenama i dobavljačima",
        ],
        goodFor: [
          "Netehničke osnivače kojima treba pouzdan tehnički partner",
          "Timove pred velikom odlukom: prepisati, migrirati ili skalirati",
          "Firme koje procenjuju ponudu ili predračun neke agencije",
        ],
        faq: [
          {
            question: "Kako izgleda konsultantska saradnja?",
            answer: "Obično počinje pozivom i analizom vaše situacije, zatim sledi pisana preporuka i, po potrebi, naredni sastanci.",
          },
          {
            question: "Možete li da mi pomognete da izaberem tehnologije?",
            answer: "Da. Preporučujemo tehnologije prema vašim ciljevima, timu, budžetu i rokovima, a ne prema trendovima.",
          },
          {
            question: "Može li konsalting da se nastavi razvojem?",
            answer: "Da. Mnogi projekti počinju konsaltingom i nastavljaju se razvojem, ali plan slobodno možete dati bilo kom timu.",
          },
        ],
        seeAlso: "Želite da obučite svoj tim za novu tehnologiju ili bezbedno programiranje?",
      },
      mentorship: {
        intro: "Lično mentorstvo, individualno ili u malim grupama, za one koji počinju u IT-u, programiranju ili sajber bezbednosti, i za profesionalce koji žele da savladaju određenu tehnologiju.",
        deliverables: [
          "Individualni ili grupni časovi od 60 do 90 minuta, onlajn ili uživo",
          "Lični plan učenja, kratkoročni ili dugoročni, prilagođen vašim ciljevima",
          "Praktične vežbe i pravi projekti, ne samo teorija",
          "Iskrene povratne informacije o vašem kodu, projektima i sledećim koracima u karijeri",
        ],
        goodFor: [
          "Početnike koji prave prve korake u IT-u i programiranju",
          "One koji menjaju karijeru i prelaze u razvoj softvera ili sajber bezbednost",
          "Profesionalce koji žele da prodube znanje o određenoj tehnologiji",
          "Ljubitelje tehnologije kojima treba strukturisano, lično vođenje",
        ],
        topics: [
          {
            title: "Osnove informacionih tehnologija",
            text: "Kako rade računari, mreže, internet i operativni sistemi, i alati koje koristi svaki IT profesionalac.",
          },
          {
            title: "Osnove programiranja i softverskog inženjerstva",
            text: "Rešavanje problema, čist kod, verzionisanje uz Git, testiranje i kako se pravi pravi softver.",
          },
          {
            title: "Programski jezici",
            text: "Naučite novi jezik ili produbite onaj koji koristite, od prvih koraka do čistog, profesionalnog koda.",
          },
          {
            title: "Veb i mobilni frejmvorci",
            text: "Savremeni frejmvorci kao što su React, React Native i Django, kroz izradu pravih projekata.",
          },
          {
            title: "Sajber bezbednost",
            text: "Osnove bezbednosti, česte ranjivosti, bezbedno programiranje i uvod u penetraciono testiranje.",
          },
        ],
        process: [
          {
            title: "Besplatan uvodni poziv",
            text: "Poziv od 30 minuta o vašem iskustvu, ciljevima i formatu koji vam odgovara.",
          },
          {
            title: "Vaš plan učenja",
            text: "Kratkoročni ili dugoročni plan, napravljen na osnovu toga gde ste sada i gde želite da stignete.",
          },
          {
            title: "Časovi",
            text: "Redovni časovi od 60 do 90 minuta, individualno ili u grupi, onlajn ili uživo.",
          },
          {
            title: "Vežba i povratne informacije",
            text: "Vežbe i projekti između časova, uz povratne informacije i prilagođavanja kako napredujete.",
          },
        ],
        faq: [
          {
            question: "Da li mi je potrebno prethodno iskustvo?",
            answer: "Ne. Mentorstvo se planira prema vašem polaznom nivou, od potpunog početnika do iskusnog profesionalca.",
          },
          {
            question: "Da li su časovi onlajn ili uživo?",
            answer: "Moguće je i jedno i drugo. Časovi su najčešće onlajn, a časovi uživo se dogovaraju pojedinačno.",
          },
          {
            question: "Na kom jeziku se održavaju časovi?",
            answer: "Na engleskom ili grčkom. Srpski je moguć na zahtev.",
          },
          {
            question: "Koliko traje mentorstvo?",
            answer: "Zavisi od vaših ciljeva. Nekima je dovoljno nekoliko ciljanih časova, a neki prate dugoročni plan nekoliko meseci. Učestalost, trajanje i uslovi se dogovaraju posle uvodnog poziva.",
          },
        ],
        closingTitle: "Spremni da počnete da učite?",
        closingText: "Zakažite besplatan uvodni poziv od 30 minuta. Razgovaraćemo o tome gde ste sada, gde želite da stignete i kako da najbolje dođete do toga.",
      },
    },
    thankYou: {
      title: "Hvala! Vaša poruka je poslata.",
      text: "Odgovaramo u roku od 24 sata radnim danima, na email adresu koju ste naveli.",
    },
};

export default { translation };