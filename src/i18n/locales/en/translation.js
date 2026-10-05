const translation = {
  // Page <title> and meta description. Titles get " | Half Half Man" appended
  // automatically (keep them under ~44 characters); descriptions ~150 characters.
  seo: {
    home: {
      title: 'Half Half Man | Web Development & Security Studio',
      description: 'Half Half Man builds fast, secure websites, web apps and mobile apps for founders and teams: React, Django and security done right. Book a free call.',
    },
    techStack: {
      title: 'Tech Stack: The Tools We Build With',
      description: 'The frameworks, platforms and security practices Half Half Man uses to build fast, maintainable web and mobile products.',
    },
    techStackDetail: {
      title: '{{category}}: Tech Stack',
    },
    projects: {
      title: 'Projects & Case Studies',
      description: 'Case studies of web apps, mobile apps and security tools built by Half Half Man, from streaming platforms to language-learning tools.',
    },
    projectDetail: {
      title: '{{title}}: Case Study',
    },
    blog: {
      title: 'Blog: Engineering, Security & Shipping',
      description: 'Practical writing on engineering, security, and shipping real products. Clear thinking, no hype.',
    },
    contact: {
      title: 'Contact: Book a Free 30-Minute Call',
      description: 'Tell Half Half Man about your project or book a free 30-minute call. Websites, web apps, mobile apps and security reviews.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      description: 'Answers to common questions about working with Half Half Man: process, timelines, technologies and ongoing support.',
    },
    privacy: {
      title: 'Privacy Policy',
      description: 'How Half Half Man collects, uses and protects your personal data, including analytics and contact form submissions.',
    },
    notFound: {
      title: 'Page Not Found',
      description: 'The page you are looking for does not exist or has moved.',
    },
    thankYou: {
      title: "Thank you",
      description: "Your message has been sent. Half Half Man will reply within 24 hours on business days.",
    },
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    techStack: 'Tech Stack',
    projects: 'Projects',
    blog: 'Blog',
    contact: 'Contact',
    more: 'More',
    toggleMenu: 'Toggle menu',
    dropdown: {
      faq: 'FAQ',
      privacy: 'Privacy Policy'
    },
    bookCall: "Book a call"
  },
  hero: {
    title: 'Bridging Technology and Innovation',
    subtitle: 'Full-Stack Developer & Security Specialist',
    cta: 'View Projects'
  },
  techStack: {
    meta: {
      title: "Tech Stack - Half Half Man",
      description: "Explore the technologies and tools we use to build high-performance applications.",
      categoryDescription: "Explore tools and technologies related to {{category}}."
    },
    systemMap: {
      title: "System map",
      subtitle: "How the stack connects across frontend, backend, security, and ops.",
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
        penTesting: "Pen testing",
        secureCoding: "Secure coding",
        deployment: "Deployment",
        monitoring: "Monitoring"
      }
    },
    bestForLabel: "Best for:",
    bestFor: {
      mvp: "MVP launch",
      educational: "Educational platform",
      internalTools: "Internal tools",
      marketingSite: "Marketing site",
      securityAudits: "Security audits",
      securityAutomation: "Security automation",
      performance: "Performance improvements",
      stability: "Stability & uptime",
      securityHardening: "Security hardening"
    },
    related: {
      projectsLabel: "Example projects",
      postsLabel: "Relevant blog posts",
      seeAllPosts: "See all posts",
      noneYet: "Coming soon."
    },
    title: "The Stack Behind the Work",
    subtitle: "Purposeful tools, precise execution, systems built to last — chosen for your goals, not for hype.",
    seeFullStack: "See Full Stack",
    backToTechStack: "Back to Tech Stack",
    categoryNotFound: "Category not found.",
    categories: {
      code: {
        title: "Code Engineering",
        description: "Precision-crafted code and thoughtful architecture — built to grow with your business, not against it."
      },
      nocode: {
        title: "No-Code/Low-Code Solutions",
        description: "When speed matters, the right no-code tools ship your idea fast — without cutting corners on quality."
      },
      security: {
        title: "Cybersecurity Practices",
        description: "Security isn't a layer added later — it's built into every line, protecting your data from day one."
      },
      optimization: {
        title: "Optimization & Maintenance",
        description: "Performance and stability by design — so your product stays fast and online long after launch."
      }
    },
    backendSystems: {
      name: "Backend Systems",
      description: "Clean logic, fast performance – the backbone of secure, scalable applications.\nTech: Python, Node.js, Express."
    },
    frontendEngineering: {
      name: "Frontend Engineering",
      description: "Interactive and intuitive UI development with scalable component architecture.\nTech: JavaScript, React, Tailwind, Vite"
    },
    apiIntegration: {
      name: "API & Integration",
      description: "Reliable communication between systems through clean, RESTful endpoints. \nTech: REST API, Axios, Postman"
    },
    databasesPersistence: {
      name: "Databases & Persistence",
      description: "Structured data, optimized queries, and reliable storage for growing systems. \nTech: PostgreSQL, MySQL, SQLite, Django ORM"
    },
    deploymentArchitecture: {
      name: "Deployment & Architecture",
      description: "From local builds to cloud-ready systems – deploy, monitor, scale.\nTech: Heroku, Netlify, Vercel, GitHub Actions"
    },
    architectureSystemsThinking: {
      name: "Architecture & Systems Thinking",
      description: "From foundational structure to clean code principles — solutions are designed to be scalable, maintainable, and built with longevity in mind."
    },
    webflowMastery: {
      name: "Webflow Mastery",
      description: "Pixel-perfect interfaces, responsive design, and smooth animations — all built visually, ready for production at scale."
    },
    xanoBackend: {
      name: "Xano Backend",
      description: "A powerful no-code backend that pairs seamlessly with Webflow. Secure APIs, user authentication, and database logic — without writing server-side code."
    },
    wizedIntegrations: {
      name: "Wized Integrations",
      description: "Connect Webflow to dynamic data with Wized. Build real apps with conditional logic, user flows, and live interactivity — all without a traditional frontend framework."
    },
    penetrationTesting: {
      name: "Penetration Testing",
      description: "Simulating attacks before they happen — identifying vulnerabilities that scanners miss, through manual and automated tests rooted in experience."
    },
    securityConsulting: {
      name: "Security Consulting",
      description: "Security is not a product — it's a process. From risk assessment to compliance, you will get assistance to make informed, resilient decisions."
    },
    secureCodingAudits: {
      name: "Secure Coding & Audits",
      description: "Every line of code is reviewed through the lens of security. using static analysis, best practices, and audits to eliminate blind spots before they become threats."
    },
    performanceOptimization: {
      name: "Performance Optimization",
      description: "From front-end rendering to server response times, every millisecond is tuned for smooth, uninterrupted experiences."
    },
    uptimeStability: {
      name: "Uptime & Stability",
      description: "Half-Half Man monitors, patches, and maintains systems so your platform stays online and resilient — day after day."
    },
    technicalLongevity: {
      name: "Technical Longevity",
      description: "With proactive maintenance and scalable architecture, your solution evolves with your business—without breaking down."
    }
  },
  slider: {
    ideas: {
      title: 'Half-Half Man builds the secure software your business depends on.',
      subtitle: 'Engineering, architecture, and security — delivered as one accountable system.',
      button: 'Start your project'
    },
    blog: {
      title: 'See how Half-Half Man thinks.',
      subtitle: 'Practical writing on security, architecture, and shipping real products — no hype.',
      button: 'Read the blog'
    },
    projects: {
      title: 'Proof, not promises.',
      subtitle: 'Explore real products Half-Half Man has designed, secured, and shipped.',
      button: 'View the work'
    },
    stack: {
      title: 'The right tools, used the right way.',
      subtitle: 'See the stack behind Half-Half Man\'s secure, high-performance builds.',
      button: 'Explore the tech stack'
    }, 
    services: {
      title: 'From idea to secure, shipped product.',
      subtitle: 'Web, mobile, backend, and security — tailored to what your business actually needs.',
      button: 'See services'
    },
    about: {
      title: 'Who is Half Half Man?',
      subtitle: 'A developer. A swimmer. Creator who lives what he codes.',
      button: 'Read my story'
    }
  },
  testimonials: {
    title: 'Real clients. Real projects. Real results.',
    items: {
      giota: {
        name: 'dr.Giota Gatsi',
        company: 'Educator @ School of Modern Greek Language at Aristotle University of Thessaloniki ; SEP @ Hellenic Open University',
        feedback: `I had the pleasure of collaborating with the Half Half Man on the design and development of the official website for our conference — and the outcome truly exceeded all expectations.
                  He approached the project with outstanding professionalism, creativity, and a deep understanding of the specific needs of an academic event. The website captured the spirit and scope of the conference beautifully, offering participants a smooth, intuitive, and engaging user experience.
                  From publishing the program to handling abstract submissions and managing registrations, the platform was robust, secure, and remarkably user-friendly.
                I sincerely appreciate his dedication, responsiveness, and technical expertise, and I wholeheartedly recommend Half Half Man to any institution or organization seeking a top-tier digital presence.`
      }, 
      rastko: {
        name: 'Rastko Vićić',
        company: 'Freelance Framer Developer & Digital Marketing Specialist',
        feedback: `I've seen firsthand the depth of expertise behind Half Half Man — from full-stack development and system design 
to his meticulous focus on performance and security. His ability to translate complex requirements into simple, scalable solutions
is rare. He's not just a developer — he's an engineer with a designer's eye and a strategist's mindset.`
      }, 
    }
  },
  about: {
    title: 'About Half-Half Man',
    subtitle: 'More than a brand — a disciplined way of building your business can rely on.',
    blocks: {
      code: {
        title: 'Purpose in Every Line',
        description: 'Half-Half Man writes code with intent — solutions built to solve your real problem, not just pass a demo.'
      },
      athlete: {
        title: 'Discipline of an Athlete',
        description: 'Years of competitive swimming built the discipline behind every project: precision, consistency, and steady progress you can count on.'
      },
      design: {
        title: 'Function-First Design',
        description: 'Interfaces that are clean and genuinely usable — so your users get an experience that works, not just one that looks good.'
      },
      security: {
        title: 'Security by Default',
        description: 'Security is built in from the first commit, not bolted on before launch — protecting your data and your users from day one.'
      },
      communication: {
        title: 'Clear Communication',
        description: 'You always know where your project stands — plain-language updates, no jargon, no surprises.'
      },
      brand: {
        title: 'Two Halves, One System',
        description: 'Engineering depth and athletic discipline, working as one — the balance that turns good intentions into shipped, reliable software.'
      }
    },
    meta: {
      title: 'About - Half Half Man',
      description: 'Learn about Half Half Man\'s approach to development, security, and innovation.'
    },
    profileAlt: "Half Half Man profile photo"
  },
  services: {
    title: 'Services',
    subtitle: 'End-to-end solutions — engineered securely, built to grow with your business.',
    webDev: {
      title: 'Web & Mobile Development',
      description: 'Fast, secure web and mobile apps built around your goals — from a marketing site to a full cross-platform product.'
    },
    security: {
      title: 'Cybersecurity',
      description: 'Penetration testing and hardening that find the gaps before attackers do — keeping your data and users safe.'
    },
    tools: {
      title: 'Tooling & Automation',
      description: 'Custom tools that remove the repetitive work, so your team ships faster and wastes less time.'
    },
    maintenance: {
      title: 'Maintenance',
      description: 'Ongoing updates and monitoring that keep your platform stable, current, and online.'
    },
    performance: {
      title: 'Performance Optimization',
      description: 'Audits and fixes that speed up your app — faster load times, a smoother experience, better conversions.'
    },
    consulting: {
      title: 'Technical Consulting',
      description: 'Clear guidance on architecture, stack, and security — the right calls made while they\'re still cheap to make.'
    },
    services: [
      "We deliver comprehensive digital solutions tailored to your needs.",
      "Each service is backed by years of experience and proven expertise.",
      "Our focus is on creating secure, scalable, and maintainable solutions."
    ],
    mentorship: {
      title: "Mentorship & Coaching",
      description: "One-on-one and group mentoring for anyone entering IT, programming or cybersecurity, and for professionals going deeper into a specific technology.",
    }
  },
  projects: {
    meta: {
      title: "Projects - Half Half Man",
      description: "Explore my portfolio of innovative web applications and solutions."
    },
    title: "Proof, in Production",
    subtitle: "Real builds that show how Half-Half Man designs, secures, and ships.",
    featured: "Featured Project",
    viewDetails: "View Details",
    backToProjects: "← Back to Projects",
    projectNotFound: "Project not found",
    list: {
      searchLabel: "Search projects",
      searchPlaceholder: "Search projects…",
      clearAll: "Clear all",
      filters: {
        technology: "Technology",
        projectType: "Project type"
      },
      pagination: {
        pageOf: "Page {{page}} of {{total}}"
      },
      noResults: "No projects match these filters."
    },
    detail: {
      technologiesUsed: "Technologies Used",
      keyFeatures: "Key Features",
      challenges: "Challenges",
      solutions: "Solutions",
      projectGallery: "Project Gallery",
      viewImage: "View Image",
      visitGithub: "View Github Repository",
      visitDemo: "View Live Demo",
      visitLiveSite: "Visit site",
      downloadAppStore: "Download on the App Store",
      downloadGooglePlay: "Get it on Google Play",
      closeImage: "Close image",
      previousImage: "Previous image",
      nextImage: "Next image"
    },
    items: {
      minivod: {
        title: "Streaming, End to End",
        summary: "A multilingual OTT web app for premium short-form series — React, Django REST, Stripe checkout, and a subscription-ready viewer experience.",
        description: "MiniVod is a commercial video-on-demand product built for ViewMini — premium short-form series and films for English, Greek, and Arabic audiences. What began as an AI-assisted frontend scaffold grew into a production system: a React SPA hosted on Lovable, a Django REST API on Heroku, and a native iOS app with TestFlight beta distribution.",
        features: [
          "Catalog, search, series detail, and episodic playback with embedded streaming (SproutVideo / Bunny CDN).",
          "Full authentication — registration, login, password reset, Google/Facebook/Apple OAuth, and JWT session persistence.",
          "Subscription monetization — Stripe Checkout on web; App Store and Google Play in-app purchases on mobile.",
          "Multilingual UX — English, Greek, and Arabic with RTL layout support.",
          "Account hub — profile editing, watchlist, viewing history, subscription management, and account deletion.",
          "Native iOS client — StoreKit billing, Apple-compliant account deletion, and TestFlight beta distribution.",
          "API-first entitlement model — one backend decides who can play what for web and mobile clients.",
          "Compliance and hardening — cookie consent, security headers, rate limiting, and Apple account-deletion requirements."
        ],
        challenges: [
          "Integrating a UI-first codebase with a Django API built in parallel — replacing mocks with live data incrementally.",
          "Serving the Lovable-hosted web app, local dev, and native iOS clients from one API with correct CORS and per-environment OAuth clients.",
          "Independent release tracks — Lovable web deploys, Heroku API migrations, and iOS builds (Codemagic → TestFlight) ship on separate schedules.",
          "Embedding third-party video instead of self-hosting — playback URLs and gating logic must stay consistent.",
          "JWT security at scale — short-lived access tokens, refresh rotation, blacklist, and hard rejection of deleted accounts."
        ],
        solutions: [
          "Modular Django apps — authentication, content, subscriptions, billing, and engagement behind a versioned REST API.",
          "Typed React client — TanStack Query, Axios interceptors, route guards, lazy-loaded routes, and vendor code splitting.",
          "Unified billing — Stripe on web; StoreKit 2 JWS validation for iOS; shared entitlement helpers across channels.",
          "ActiveUserJWTAuthentication and scoped throttling on auth and payment endpoints.",
          "i18next with RTL document switching; sanitized errors and OWASP-aligned security headers on the Lovable-hosted web app."
        ]
      },
      minivodMobile: {
        title: "Native Streams, Shipped",
        summary: "A cross-platform streaming app for iOS and Android — React Native, native in-app purchases, and store-ready auth in EN, EL, and AR.",
        description: "MiniVod Mobile is the native client for ViewMini's licensed VOD catalog — films and series aimed at Greek, English, and Arabic audiences across 170+ App Store and Play regions. Built in React Native against the same Django REST backend as the web product, it delivers native subscriptions, multi-provider sign-in, and the compliance bar both stores demand.",
        features: [
          "Production streaming client targeting App Store and Google Play with episodic playback and entitlement gating.",
          "Native monetization — auto-renewable subscriptions and one-time access passes via App Store and Play Billing.",
          "Flexible sign-in — email/password, Sign in with Apple, and Google Sign-In on both platforms.",
          "Trilingual, RTL-aware UX — English, Greek, and Arabic with device-locale detection.",
          "Store compliance end-to-end — privacy disclosures, subscription terms, account deletion, and content-rights metadata.",
          "Resilient subscriptions UI — plan cards that never dead-end when the store is slow or unavailable.",
          "Secure sessions — Keychain-backed tokens, refresh rotation with blacklist, and in-app account deletion."
        ],
        challenges: [
          "Independent App Store and Play review gates — account deletion, IAP handling, and subscription disclosures each block launch on their own.",
          "Native IAP only resolves under correct commercial agreements — banking, tax, and Paid Applications setup must be reflected in resilient UI.",
          "Regulatory overhead — EU Digital Services Act trader verification and cross-border legal-entity setup (UAE/Greece).",
          "Shipping without a local native toolchain — signing, versioning, and store uploads must be reproducible through CI/CD.",
          "Arabic RTL plus correct pluralization and locale formatting across navigation, billing, and playback flows."
        ],
        solutions: [
          "React Native (new architecture) with typed React Navigation, Zustand state, and a normalized Axios service layer.",
          "Billing facade abstracting native store, mock, and Stripe modes — unified catalog with backend receipt validation.",
          "Subscriptions screen hardened for review — fetch timeouts, inline retry, and always-visible Privacy/EULA links.",
          "Platform OAuth pipeline for Apple and Google; Keychain token storage with tested account-deletion flow.",
          "i18next with RTL support; Codemagic builds for TestFlight and Google Play closed testing, plus local StoreKit harness."
        ]
      },
      portfolio: {
        title: "Inside the Half Half Man Portfolio",
        summary: "A secure, full-stack site in React, Tailwind, and Sanity — proof of clean architecture, speed, and multilingual reach.",
        description: "A comprehensive portfolio website built with React and Tailwind CSS, featuring smooth animations, internationalization, and a virtual assistant.",
        features: [
          "Responsive design with modern UI/UX",
          "Internationalization support (i18n)",
          "Interactive animations with Framer Motion",
          "Virtual assistant integration",
          "SEO optimization",
          "Contact form with Formspree",
          "Calendly integration for scheduling"
        ],
        challenges: [
          "Implementing smooth page transitions",
          "Managing multiple language translations",
          "Optimizing performance for various devices",
          "Integrating multiple third-party services"
        ],
        solutions: [
          "Used Framer Motion for fluid animations",
          "Implemented i18next for translation management",
          "Optimized images and code splitting",
          "Created a modular service integration system"
        ]
      },
      welearngreek: {
        title: "Grammar, Engineered",
        summary: "A web app that turns complex Greek grammar into intuitive tools — how Half-Half Man designs real products around real users.",
        description: "A non-formal learning tool built to support students and language enthusiasts in acquiring Greek grammar naturally. The platform includes utilities like a noun decliner, verb conjugator, smart vocabulary recording, and a unique etymological analyzer for Greek-rooted words in foreign languages. Currently under active development. Expected to evolve into a fully usable app supporting students and educators in Greek and possibly other language studies.",
        features: [
          "Noun Declinator – generates case-based noun forms in Greek.",
          "Verb Conjugator – presents conjugations based on tense and person.",
          "Custom Vocabulary Tool – records new Greek words as pronounced, with native-language translations.",
          "Transparent Words Engine – displays and explains words of Greek origin across different languages.",
          "Focused on real-world application – designed to support actual learning and retention through user interaction, not just passive reading.",
        ],
        challenges: [
          "Designing a tool that's pedagogically sound but informal and friendly.",
          "Handling complex linguistic rules (declensions, tenses) through dynamic UI.",
          "Ensuring multilingual adaptability (scalable to other languages in the future).",
          "Integrating the Transparent Words module (intellectual property sensitivity)."
        ],
        solutions: [
          "Modular Django backend handling each tool as a separate API-driven service.",
          "React frontend for responsive interaction and dynamic grammar rendering.",
          "PostgreSQL for managing user vocabulary and rulesets.",
          "Implemented secure data storage and retrieval", 
          "Advanced regex and data models for verb/noun morphology.", 
          "Clean UX patterns to simplify grammar-heavy interactions."
        ]
      },
      secureaccess: {
        title: "Decoding OAuth Flow",
        summary: "A clean demo of the OAuth 2.0 flow — secure authentication, designed and explained the right way.",
        description: "A comprehensive frontend simulation of modern authentication workflows using the OAuth 2.0 protocol. This project demonstrates how secure access is granted through token exchange, redirection, and user authorization — without relying on third-party providers. It introduces role-based access control (RBAC) and showcases how permission logic is structured and enforced within an application. Designed for clarity and adaptability, this showcase serves as a blueprint for building secure and scalable login systems that prioritize user data protection and system integrity.",
        features: [
          "Secure Google OAuth 2.0 authentication",
          "Client/secret stored as environment variables",
          "Separate development and production settings",
          "Clean and minimalist login-success screen",
          "Fully deployed and functional production endpoint",
          "Redirect URIs fully authorized and tested",
          "Uses SECURE_SSL_REDIRECT, ALLOWED_HOSTS, and proper CSRF protection"
        ],
        challenges: [
          "OAuth 401 / 400 errors due to: deleted or mismatched ID, incorrect or missing redirect URIs, quoted dictionary in .env, environment variables desynced between .env and Railway",
          "Railway auto-injecting quotes in variables",
          "Error tracebacks not showing full context in production",
          "Social-auth's vague AuthCanceled traceback"
        ],
        solutions: [
          "Carefully matched GOOGLE_OAUTH2_CLIENT_ID and secret between GCP and .env",
          "Corrected all Redirect URIs in Google Cloud Console",
          "Used json.loads() with a properly formatted JSON string (double quotes only)",
          "Manually verified Railway environment variables via Raw Editor", 
          "Triggered fresh deploy after edits instead of relying on implicit updates", 
          "Kept Tailwind out for clarity and control (classic HTML/CSS templating)", 
          "Logged and inspected all response paths via Railway logs for final debugging"
        ]
      },
      bughunters: {
        title: "Simulating the Hunt",
        summary: "A controlled environment demonstrating penetration-testing logic and ethical, responsible security practice.",
        description: "A controlled environment that replicates real-world security scenarios—built for showcasing penetration testing logic, responsible disclosure workflows, and ethical bug hunting practices.",
        features: [
          "Simulated Nmap Port Scanning - Emulates Nmap CLI output to demonstrate the fundamentals of network reconnaissance in a safe, sandboxed environment.",
          "HTTP Header Inspector - Fetches and displays response headers from real-world websites, offering insights into server behavior and configuration.",
          "Brute Force Simulation - Demonstrates a dictionary attack on a fictional target with mock credential responses—purely for educational purposes.",
          "Exportable Reports - All simulations can be exported as .txt files for documentation or educational reference.", 
          "Ethical Disclaimer Included - Clear messaging throughout the app emphasizes its educational nature, with links to best security practices and ethical hacking guidelines.",
        ],
        challenges: [
          "Deployment platform (Nixpacks) failed to auto-detect Django, requiring manual provisioning using custom Procfile, requirements.txt, and runtime.txt.",
          "Django ORM constraints necessitated mock database configurations, despite the app being non-persistent.",
          "Extra caution was taken to ensure the project couldn't be misunderstood or misused as an actual attack tool.",
        ],
        solutions: [
          "Custom build pipeline added for Railway deployment, including minimal Django requirements.",
          "Migrations were satisfied using mock schemas to fulfill Django's expectations without storing real data.",
          "Ethical considerations implemented via static disclaimers and best-practice references—reinforcing that the toolkit is a controlled simulation, not an exploit platform.",
        ]
      },
      webflow: {
        title: "From Webflow to Workflow",
        summary: "A no-code Webflow build refactored with AI into clean, semantic, production-grade code — bridging speed and quality.",
        description: "A visual concept built in Webflow, then refined into production-grade code. Using AI refactoring via Cursor IDE, the exported layout was transformed into a clean, scalable, and accessible codebase—bridging no-code speed with full-code quality.", 
        features: [
          "AI-powered code refactoring - Transforms Webflow's exported HTML/CSS into clean, semantic, production-ready code using GPT in Cursor IDE",
          "Semantic HTML5 structure - Replaces generic div-based layout with semantic tags (section, main, article, etc.) for accessibility and SEO. ",
          "Cleaned and optimized CSS - Refactored style sheets for better readability, maintainability, and consistency in design tokens and spacing.",
          "Conversion-optimized copy - Rewritten hero sections, CTAs, and microcopy to improve clarity, tone, and user engagement ",
          "Python-powered local preview - A lightweight local server to preview the static build and verify asset mapping before deployment.",
          "Version control via GitHub - All code changes tracked with commit history, branches, and collaboration-ready setup.", 
          "Fast deployment via Netlify - Final build hosted on Netlify with instant deployment from GitHub, supporting CI workflows."
        ],
        challenges: [
          "Webflow exports code with non-semantic <div> nesting and class clutter.",
          "Static assets (images, fonts) sometimes misalign during local previews",
          "Lack of direct HTML import support back into Webflow limits round-tripping",
        ],
        solutions: [
          "Refactored HTML structure using GPT to apply semantic tags (section, main, article)",
          "Cleaned and grouped CSS for better maintainability and readability",
          "Rewritten headings and CTAs for more persuasive, UX-driven messaging.", 
          "Used Python to serve the static files locally and ensure correct asset mapping", 
          "Versioned all changes via GitHub for traceability, and deployed seamlessly with Netlify",
        ]
      }, 
    }
  },
  blog: {
    title: 'Insights & Reflections',
    description: 'Practical writing on engineering, security, and shipping real products — clear thinking, no hype.',
    readMore: 'Read More',
    backToBlog: 'Back to Blog',
    publishedOn: 'Published on',
    by: 'by',
    loading: 'Loading blog posts...',
    error: {
      title: 'Error Loading Blog Posts',
      fetchError: 'Failed to load blog posts. Please try again later.',
      tryAgain: 'Try Again'
    },
    featuredImageAlt: 'Featured image for',
    noPosts: {
      message: 'No blog posts available at the moment.',
      checkBack: 'Please check back later for new content.'
    },
    comments: {
      title: 'Comments',
      leave: 'Leave a Comment',
      name: 'Name',
      message: 'Message',
      submit: 'Submit',
      success: 'Comment submitted successfully',
      error: 'Error submitting comment'
    },
    share: {
      title: 'Share this post',
      twitter: 'Share on X (Twitter)',
      facebook: 'Share on Facebook',
      linkedin: 'Share on LinkedIn',
      copyLink: 'Copy Link',
      copied: 'Link copied!'
    },
    meta: {
      title: 'Insights & Reflections',
      description: 'Practical writing on engineering, security, and shipping real products — clear thinking, no hype.',
    },
    blog: [
      "Every row that's written has its meaning.",
      "The Blog is where Half Half Man shares thoughts, lessons, and stories from the journey of building and creating.",
      "If you want to understand how Half Half Man thinks, this is the ideal place to start.",
      "Dive in and discover perspectives on technology, creativity, and growth."
    ]
  },
  contact: {
    meta: {
      title: "Contact - Half Half Man",
      description: 'Schedule a call or send a message to Half-Half Man — and start building your project the right way.'
    },
    title: 'Tell Half-Half Man about your project — book a call or send a message, and you\'ll hear back shortly.',
    calendly: {
      title: "Schedule a 30-Min Call",
      beforeYouBook: 'Before you book:',
      bullets: {
        whatHappensLabel: 'What happens on the call:',
        whatHappens: 'quick intro, your goals, scope, and next steps.',
        whoForLabel: 'Who it\'s for / not for:',
        whoFor: 'new builds, audits, or improvements — not urgent "fix in 5 minutes" requests.'
      },
      error: {
        title: 'Schedule a Call',
        description: 'Unable to load the scheduling widget. Please use the contact form below or schedule directly.',
        button: 'Schedule on Calendly'
      }
    },
    form: {
      title: "Send a Message",
      name: {
        label: "Your Name",
        placeholder: "Enter your full name"
      },
      email: {
        label: "Email Address",
        placeholder: "you@example.com"
      },
      subject: {
        label: "Subject",
        placeholder: "Topic or question"
      },
      message: {
        label: "Message",
        placeholder: "Write your message here..."
      },
      submit: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Something went wrong. Please try again.",
      back: "Back",
      next: "Next",
      budget: {
        label: "Budget range (roughly)",
      },
      projectType: {
        label: "What do you need help with?",
        options: {
          new_website: "New website",
          redesign: "Website redesign",
          security_review: "Security review",
          course_mentoring: "Course / mentoring",
          other: "Something else",
        },
      },
      timeline: {
        label: "When would you like to start?",
        options: {
          asap: "ASAP (1–4 weeks)",
          quarter: "This quarter (1–3 months)",
          flexible: "Flexible (3+ months)",
        },
      },
      step2Hint: "Rough numbers are fine – this just helps set expectations.",
      step3Hint: "Share a bit of context: current state, goals, and what would make this a win.",
      nextSteps: "Next steps:",
      nextStepsScheduleLabel: "Schedule:",
      nextStepsSchedule: "book a 30‑min call if you want to move faster.",
      nextStepsEmailLabel: "Email:",
      nextStepsEmail: "I’ll reply to the address you provided.",
      nextStepsFaqLabel: "FAQ:",
      nextStepsFaq: "check common questions while you wait.",
      scheduleButton: "Schedule a Call",
      faqButton: "Read FAQ",
      sendAnother: "Send Another Message",
      errors: {
        nameRequired: "Name is required",
        nameInvalid: "Please enter a valid name",
        emailRequired: "Email is required",
        emailInvalid: "Please enter a valid email address",
        subjectRequired: "Subject is required",
        subjectInvalid: "Please enter a valid subject",
        messageRequired: "Message is required",
        messageTooShort: "Message must be at least 10 characters long",
        projectTypeRequired: "Please select a project type",
        budgetRangeRequired: "Please select a budget range",
        timelineRequired: "Please select a timeline",
      },
      validationError: "Please fix the highlighted fields.",
      rateLimit: "Please wait a bit before trying again.",
      blocked: "Submission blocked. Please take a moment and try again."
    },
    contact: [
      "Half Half Man is quite eager to talk. If you want to get in touch, you can send a message or schedule a call with Half Half Man!"
    ],
    info: {
      title: "Prefer email?",
      location: "Based in Greece, working with clients worldwide.",
      replyTime: "We reply within 24 hours on business days.",
    }
  },
  comingSoon: {
    title: 'COMING SOON',
    appStoreKicker: 'MiniVod for iOS is in final review — the App Store listing goes live shortly.',
    googlePlayKicker: 'MiniVod for Android is wrapping up release — Google Play availability is just ahead.',
    defaultKicker: 'This download is not available yet. Check back soon.',
    backToProject: 'Back to MiniVod Mobile',
    backToProjects: 'All projects',
  },
  common: {
    loading: 'Loading...',
    error: 'An error occurred',
    notFound: 'Page not found',
    backHome: 'Back to Home',
    viewLive: 'View Live',
    viewCode: 'View Code',
    next: 'Next',
    prev: 'Previous',
    close: 'Close',
    scrollToExplore: 'Scroll to explore',
    skipToContent: 'Skip to content',
    logoAlt: 'Half Half Man Logo'
  },
  faq: {
    meta: {
      title: "FAQ - Half Half Man",
      description: "Find answers to common questions about our services."
    },
    title: "Frequently Asked Questions",
    items: [
      {
        id: "services",
        question: "What services do you offer?",
        answer: "We offer full-stack web development, cybersecurity consulting, and technical maintenance services. Our expertise includes React, Node.js, Python, and security testing."
      },
      {
        id: "process",
        question: "What is your development process?",
        answer: "We follow an agile methodology with regular client communication. Each project starts with thorough requirements gathering, followed by iterative development with continuous feedback and testing."
      },
      {
        id: "security",
        question: "How do you ensure security in projects?",
        answer: "Security is integrated from the start. We implement best practices like OWASP guidelines, regular security audits, and penetration testing to ensure your application is protected against common vulnerabilities."
      },
      {
        id: "timeline",
        question: "What is the typical project timeline?",
        answer: "Project timelines vary based on complexity and requirements. A typical web application takes 2-3 months from concept to launch, with ongoing support and maintenance afterward."
      },
      {
        id: "contact",
        question: "How can I get in touch?",
        answer: "You can reach us through the contact form on our website or schedule a 30-minute consultation call. We typically respond within 24 hours on business days."
      },
      {
        id: "maintenance",
        question: "Do you provide ongoing maintenance?",
        answer: "Yes, we offer comprehensive maintenance packages including regular updates, security patches, performance monitoring, and technical support to keep your application running smoothly."
      }
    ]
  },
  privacy: {
    meta: {
      title: "Privacy Policy - Half Half Man",
      description: "Learn how we handle your personal data with care and responsibility."
    },
    title: "Privacy Policy",
    lastUpdated: "Last updated: {{date}}",
    sections: [
      {
        id: "who-we-are",
        title: "1. Who we are",
        content: "This website (half-half-man.com) is run by Half Half Man, a web development and cybersecurity studio based in Greece. Half Half Man is the controller of the personal data described in this policy. For any privacy question or request, email contact@half-half-man.com.",
      },
      {
        id: "data-we-collect",
        title: "2. What data we collect",
        content: "We only collect what we need. Contact form: your name, email address, subject, project type, budget range, timeline and message, plus technical details sent with the form (time of submission, browser type and the page you came from). Call bookings: the details you enter in the Calendly scheduler, such as your name, email and answers to booking questions. Analytics, only if you accept analytics cookies: pages visited, approximate location, device and browser type, and how you found the site, linked to a random identifier. Technical data: like any website, our hosting provider processes your IP address and request details to deliver pages and protect the site from abuse.",
      },
      {
        id: "purposes",
        title: "3. Why we use it (legal basis)",
        content: "To answer your enquiry and to prepare or provide our services (Art. 6(1)(b) GDPR: steps taken at your request before a contract, and performance of a contract). To understand how the site is used and improve it, only with your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time. To run the site securely and prevent abuse (Art. 6(1)(f) GDPR: our legitimate interest). We do not sell your data, use it for advertising, or make automated decisions about you.",
      },
      {
        id: "providers",
        title: "4. Service providers",
        content: "We use trusted providers that process data on our behalf: Cloudflare (hosting, content delivery and security), Formspree (delivers contact form messages to our inbox), Calendly (call scheduling), Google Analytics (website statistics, only with your consent) and Sanity (blog content). Each provider only receives the data it needs for its task.",
      },
      {
        id: "transfers",
        title: "5. International transfers",
        content: "Some of these providers are based in, or use servers in, the United States. When personal data leaves the European Economic Area, the transfer relies on the EU–US Data Privacy Framework or on the European Commission’s Standard Contractual Clauses.",
      },
      {
        id: "retention",
        title: "6. How long we keep data",
        content: "Enquiries and related emails: as long as needed to handle your request, and up to 2 years after our last contact, unless a contract requires longer (for example for invoicing and accounting). Analytics data: deleted automatically after 14 months. Booking details: kept in Calendly only as long as needed for the meeting and follow-up.",
      },
      {
        id: "cookies",
        title: "7. Cookies and similar technologies",
        content: "The site stores two small items in your browser that it needs to work: your cookie choice and your preferred language. Google Analytics cookies (_ga, _ga_*) are set only if you accept analytics. The Calendly scheduler on the contact page is provided by Calendly and may set its own cookies when it loads. You can change your choice at any time via “Cookie settings” at the bottom of every page.",
      },
      {
        id: "your-rights",
        title: "8. Your rights",
        content: "Under the GDPR you have the right to access your data, to have it corrected or deleted, to restrict or object to its processing, to data portability, and to withdraw consent at any time without affecting earlier processing. To exercise any of these rights, email contact@half-half-man.com; we reply within one month. You can also lodge a complaint with the Hellenic Data Protection Authority (www.dpa.gr).",
      },
      {
        id: "security",
        title: "9. Security",
        content: "The site is served only over HTTPS with strict security headers, we collect as little data as possible, and access to enquiries is limited to the people who handle them.",
      },
      {
        id: "updates",
        title: "10. Changes to this policy",
        content: "We may update this policy when our services or the law change. The date at the top shows the current version, and significant changes will be highlighted on this page.",
      },
    ],
    footer: {
      overview: "This policy explains, in plain language, what personal data this website handles and why.",
      contact: "Questions about your privacy? Email contact@half-half-man.com.",
    }
  },
  footer: {
    slogan: "Synthesis of Code and Water",
    navigationTitle: "Navigation",
    connectTitle: "Connect",
    copyright: "All rights reserved.",
    links: {
      home: "Home",
      techstack: "Tech Stack",
      projects: "Projects",
      blog: "Blog",
      contact: "Contact",
      faq: "FAQ",
      privacypolicy: "Privacy Policy"
    },
    cookieSettings: "Cookie settings"
  },
  chatbot: {
    title: 'Theo',
    welcome: "Hello! My name is Theo. I am your virtual guide on this website. If you have questions on projects, services and Half Half Man's way of work - I am here to help. No rush. No noise. Only the answers you need.",
    about: [
      "Half Half Man is a philosophy of balance—between technology and humanity, logic and creativity.",
      "Our mission is to craft digital solutions that not only function flawlessly, but also inspire and connect people.",
      "We believe true innovation emerges when purpose meets passion, and every project is an opportunity to make a meaningful impact.",
      "Vision is not just about seeing the future, but shaping it—one thoughtful line of code at a time."
    ],
    services: 'Our services are crafted with precision and purpose. From web development to cybersecurity, each solution is designed to serve a greater vision while maintaining technical excellence.',
    projects: 'Our projects demonstrate how technical expertise can create meaningful impact. Each implementation carries both functional excellence and thoughtful consideration of its broader purpose.',
    options: {
      about: 'Tell me more about Half Half Man',
      services: 'What services does Half Half Man offer?',
      blog: "Can I read some of Half Half Man's thoughts and insights?",
      projects: "Can you show me examples of Half Half Man's work?",
      contact: "I'd like to reach out - How can I contact Half Half Man?",
      continue: 'Continue',
      restart: 'Start over'
    },
    flow: {
      about: {
        0: 'Half Half Man is a philosophy of balance—between technology and humanity, logic and creativity.',
        1: 'Our mission is to craft digital solutions that not only function flawlessly, but also inspire and connect people.',
        2: 'We believe true innovation emerges when purpose meets passion, and every project is an opportunity to make a meaningful impact.',
        3: 'Vision is not just about seeing the future, but shaping it—one thoughtful line of code at a time.'
      },
      services: {
        0: 'Half Half Man offers a suite of services designed to empower your digital journey.',
        1: 'From custom web development to robust cybersecurity, every solution is tailored to your unique needs.',
        2: 'Our approach combines technical excellence with a deep understanding of your business goals.',
        3: 'Discover how our services can help you achieve lasting results.'
      },
      blog: {
        0: "Every row that's written has its meaning.",
        1: 'The Blog is where Half Half Man shares thoughts, lessons, and stories from the journey of building and creating.',
        2: 'If you want to understand how Half Half Man thinks, this is the ideal place to start.',
        3: 'Dive in and discover perspectives on technology, creativity, and growth.'
      },
      projects: {
        0: 'Explore a curated selection of projects that showcase technical skill and creative problem-solving.',
        1: 'Each project is built with care, expertise, and a focus on real-world impact.',
        2: 'See how ideas become reality through thoughtful design and robust development.'
      },
      contact: {
        0: 'Half Half Man is quite eager to talk. If you want to get in touch, you can send a message or schedule a call with Half Half Man!'
      }
    }
  },
  home: {
    hero: {
      primaryCta: "Book a free 30-min call",
      secondaryCta: "See the work",
    },
    featured: {
      readCaseStudy: "Read the case study",
    },
    closing: {
      title: "Have a project in mind?",
      subtitle: "Tell Half Half Man what you are building. A free 30-minute call is enough to scope it, spot the risks and agree on next steps.",
      secondaryCta: "Send a message",
    },
    mentorship: {
      title: "Want to break into IT or level up your skills?",
      text: "One-on-one and group mentoring in programming, web and mobile development and cybersecurity, for beginners, career switchers and professionals.",
      cta: "Explore mentorship & coaching",
    },
  },
  cookies: {
    title: "Cookies & privacy",
    intro: "We use necessary cookies for site functionality. With your consent, we also use analytics cookies (Google Analytics) to understand how the site is used.",
    readMore: "Read more in the",
    privacyPolicy: "Privacy Policy",
    customize: "Customize",
    hideOptions: "Hide options",
    rejectNonEssential: "Reject non‑essential",
    acceptAll: "Accept all",
    necessary: "Necessary",
    necessaryDescription: "Always on. Required for core functionality.",
    analytics: "Analytics",
    analyticsDescription: "Helps us understand usage and improve the site.",
    enableAnalytics: "Enable analytics cookies",
    savePreferences: "Save preferences",
  },
  notFound: {
    title: "Page not found",
    description: "The page you’re looking for doesn’t exist (or it was moved).",
    goHome: "Go to Home",
    viewProjects: "View Projects",
  },
  blogPost: {
    loading: "Loading blog post...",
    errorTitle: "Error loading blog post",
    tryAgain: "Try again",
    backToBlog: "Back to Blog",
    byAuthor: "By {{name}}",
    share: "Share:",
    shareOn: "Share on {{network}}",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    errors: {
      timeout: "The post is taking longer than expected to load. Please try again.",
      generic: "Something went wrong while loading this post. Please try again.",
      unavailable: "This content is not available or improperly formatted.",
    },
  },
  servicePages: {
    common: {
      allServices: "← All services",
      learnMore: "Learn more",
      whatYouGet: "What you get",
      goodFitFor: "A good fit for",
      howItWorks: "How it works",
      relatedWork: "Related work",
      faqTitle: "Questions",
      process: [
        {
          title: "Free intro call",
          text: "A 30-minute call to understand your goals, constraints and timeline.",
        },
        {
          title: "Scope & plan",
          text: "A clear written scope with milestones, risks and an estimate, before any work starts.",
        },
        {
          title: "Build & review",
          text: "Work in short iterations with regular updates, so you see progress and steer early.",
        },
        {
          title: "Launch & support",
          text: "A careful release, a handover you can follow, and support after launch.",
        },
      ],
      topics: "Topics",
    },
    webDev: {
      intro: "Websites, web apps and mobile apps built to be fast, secure and easy to grow, from a focused marketing site to a full cross-platform product.",
      deliverables: [
        "A responsive website or web app built with React and a Django or Node backend",
        "iOS and Android apps from one React Native codebase, ready for the stores",
        "Authentication, payments and subscriptions done securely (Stripe, in-app purchases)",
        "SEO, accessibility and performance built in from the first release",
      ],
      goodFor: [
        "Founders turning an idea or prototype into a real product",
        "Small businesses that need a professional, fast website",
        "Teams that need extra engineering capacity for a new feature or app",
      ],
      faq: [
        {
          question: "How long does a typical project take?",
          answer: "A focused website usually takes a few weeks. A typical web application takes 2–3 months from concept to launch, depending on scope.",
        },
        {
          question: "Can you work with an existing codebase?",
          answer: "Yes. We start with a short review of the current code and architecture, then agree on what to keep, improve or rebuild.",
        },
        {
          question: "Do you build both web and mobile?",
          answer: "Yes. Web apps are built with React; mobile apps with React Native, sharing the same backend and often much of the logic.",
        },
      ],
    },
    security: {
      intro: "Penetration testing, security reviews and hardening that find the gaps before attackers do, with clear fixes your team can act on.",
      deliverables: [
        "Web application penetration testing based on the OWASP Top 10",
        "Security review of code, authentication and infrastructure configuration",
        "A prioritised report with clear, practical fixes",
        "Help implementing the fixes and re-testing afterwards",
      ],
      goodFor: [
        "Products about to launch or handle sensitive data",
        "Teams preparing for a client security questionnaire or audit",
        "Businesses that want to know where they stand after an incident",
      ],
      faq: [
        {
          question: "What does a security review include?",
          answer: "Testing of authentication, access control, input handling, session management and configuration, following the OWASP guidelines, plus a review of how secrets and data are handled.",
        },
        {
          question: "Will testing affect my live site?",
          answer: "Testing is agreed in advance and scoped to avoid disruption. Where possible it runs against a staging environment.",
        },
        {
          question: "Do you only report problems or also fix them?",
          answer: "Both. You get a prioritised report, and we can implement the fixes or work alongside your team.",
        },
      ],
    },
    tools: {
      intro: "Custom tools and automation that remove repetitive work, connect your systems and give your team time back.",
      deliverables: [
        "Internal tools and dashboards tailored to how your team works",
        "Scripts and integrations that connect your existing services",
        "Automated workflows for reporting, data processing and deployments",
        "Documentation so your team can run and adjust the tools",
      ],
      goodFor: [
        "Teams losing hours every week to manual, repetitive tasks",
        "Businesses whose tools don’t talk to each other",
        "Products that need a reliable build and release pipeline",
      ],
      faq: [
        {
          question: "What can be automated?",
          answer: "Most repetitive work with clear rules: moving data between systems, generating reports, processing files, notifications and deployments.",
        },
        {
          question: "Do I need to replace my current tools?",
          answer: "Usually not. Automation works best on top of the tools you already use, connecting them through their APIs.",
        },
        {
          question: "Who maintains the tools afterwards?",
          answer: "You get documented, readable code you can maintain yourself, or we can look after it as part of a maintenance plan.",
        },
      ],
    },
    maintenance: {
      intro: "Ongoing updates, monitoring and fixes that keep your website or app stable, secure and up to date, so problems are caught before your users notice.",
      deliverables: [
        "Regular dependency, framework and security updates",
        "Uptime and error monitoring with quick response",
        "Backups and a tested recovery plan",
        "Small improvements and fixes as your needs change",
      ],
      goodFor: [
        "Businesses that rely on their site or app every day",
        "Products launched by someone who is no longer available",
        "Teams that want to focus on new features, not upkeep",
      ],
      faq: [
        {
          question: "What does a maintenance plan include?",
          answer: "Regular updates and security patches, monitoring, backups, technical support and a set amount of time for small improvements.",
        },
        {
          question: "Can you maintain a project you didn’t build?",
          answer: "Yes. We start with a review to understand the project and its risks, then take over updates and support.",
        },
        {
          question: "How quickly do you respond to problems?",
          answer: "Response times are agreed in the plan. As a guide, we typically reply within 24 hours on business days, faster for critical issues.",
        },
      ],
    },
    performance: {
      intro: "Audits and targeted fixes that make your site or app load faster and feel smoother, for better search rankings and more conversions.",
      deliverables: [
        "A performance audit covering Core Web Vitals and real user data",
        "Faster loading through image, code and caching improvements",
        "Backend and database query tuning where it matters",
        "Before-and-after measurements so you can see the impact",
      ],
      goodFor: [
        "Sites with slow pages or poor Core Web Vitals scores",
        "Shops and landing pages where speed affects sales",
        "Apps that slowed down as they grew",
      ],
      faq: [
        {
          question: "Why does page speed matter?",
          answer: "Faster pages keep visitors, convert better and rank better: Google uses Core Web Vitals as a ranking signal.",
        },
        {
          question: "How do you measure the improvement?",
          answer: "We measure before and after with lab tools and real user data, and share the results in a short report.",
        },
        {
          question: "Do you need to rebuild my site?",
          answer: "Rarely. Most gains come from targeted changes to images, code loading, caching and slow queries.",
        },
      ],
    },
    consulting: {
      intro: "Clear, independent advice on architecture, technology and security, so the important decisions are made early, while they are still cheap to change.",
      deliverables: [
        "Architecture and technology choices for a new product",
        "A review of an existing system with a prioritised plan",
        "Security and scalability guidance before launch",
        "A second opinion on proposals, estimates and vendors",
      ],
      goodFor: [
        "Non-technical founders who need a trusted technical partner",
        "Teams facing a big decision: rewrite, migrate or scale",
        "Businesses evaluating an agency proposal or quote",
      ],
      faq: [
        {
          question: "How does a consulting engagement work?",
          answer: "It usually starts with a call and a review of your situation, followed by a written recommendation and, if useful, follow-up sessions.",
        },
        {
          question: "Can you help me choose a technology stack?",
          answer: "Yes. We recommend a stack based on your goals, team, budget and timeline, not on trends.",
        },
        {
          question: "Can consulting continue into development?",
          answer: "Yes. Many projects start with consulting and continue into development, but you are free to take the plan to any team.",
        },
      ],
      seeAlso: "Want your team trained in a new technology or in secure coding?",
    },
    mentorship: {
      intro: "Personal mentoring, one-on-one or in small groups, for people starting out in IT, programming or cybersecurity, and for professionals who want to master a specific technology.",
      deliverables: [
        "Individual or group sessions of 60–90 minutes, online or on-site",
        "A personal learning plan, short-term or long-term, built around your goals",
        "Hands-on exercises and real projects, not just theory",
        "Honest feedback on your code, your projects and your next career steps",
      ],
      goodFor: [
        "Beginners taking their first steps in IT and programming",
        "Career switchers moving into software development or cybersecurity",
        "Professionals who want to go deep into a specific technology",
        "Tech enthusiasts who want structured, personal guidance",
      ],
      topics: [
        {
          title: "Information technology basics",
          text: "How computers, networks, the internet and operating systems work, and the tools every IT professional uses.",
        },
        {
          title: "Programming & software engineering basics",
          text: "Problem solving, clean code, version control with Git, testing and how real software is built.",
        },
        {
          title: "Programming languages",
          text: "Learn a new language or go deeper in one you use, from first steps to clean, professional code.",
        },
        {
          title: "Web & mobile frameworks",
          text: "Modern frameworks such as React, React Native and Django, learned by building real projects.",
        },
        {
          title: "Cybersecurity",
          text: "Security fundamentals, common vulnerabilities, secure coding and an introduction to penetration testing.",
        },
      ],
      process: [
        {
          title: "Free intro call",
          text: "A 30-minute call about your background, your goals and the format that suits you.",
        },
        {
          title: "Your learning plan",
          text: "A short-term or long-term plan built around where you are now and where you want to be.",
        },
        {
          title: "Sessions",
          text: "Regular 60–90 minute sessions, one-on-one or in a group, online or on-site.",
        },
        {
          title: "Practice & feedback",
          text: "Exercises and projects between sessions, with feedback and adjustments as you progress.",
        },
      ],
      faq: [
        {
          question: "Do I need any prior experience?",
          answer: "No. Mentoring is planned around your starting point, from complete beginner to experienced professional.",
        },
        {
          question: "Are sessions online or in person?",
          answer: "Both are possible. Sessions are usually online; on-site sessions can be arranged by agreement.",
        },
        {
          question: "Which languages are sessions held in?",
          answer: "English or Greek. Serbian is possible on request.",
        },
        {
          question: "How long does mentoring last?",
          answer: "It depends on your goals. Some people need a few focused sessions, others follow a long-term plan over several months. Frequency, duration and terms are agreed after the intro call.",
        },
      ],
      closingTitle: "Ready to start learning?",
      closingText: "Book a free 30-minute intro call. We’ll talk about where you are now, where you want to be and the best way to get there.",
    },
  },
  thankYou: {
    title: "Thank you! Your message is on its way.",
    text: "We reply within 24 hours on business days, to the email address you provided.",
  }
};

export default { translation };
