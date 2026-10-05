import { MINIVOD_ITEMS, PROJECT_DETAIL_EXTRAS, COMING_SOON } from '../minivodLocales.js';

const translation = {
  nav: {
    home: 'Inicio',
    about: 'Sobre Mí',
    services: 'Servicios',
    techStack: 'Stack Técnico',
    projects: 'Proyectos',
    blog: 'Blog',
    contact: 'Contacto',
    more: 'Más',
    toggleMenu: 'Alternar menú',
    dropdown: {
      faq: 'Preguntas Frecuentes',
      privacy: 'Política de Privacidad'
    },
    bookCall: "Reservar llamada"
  },
  hero: {
    title: 'Conectando Tecnología e Innovación',
    subtitle: 'Desarrollador Full-Stack y Especialista en Seguridad',
    cta: 'Ver Proyectos'
  },
  techStack: {
    meta: {
      title: "Stack Técnico - Half Half Man",
      description: "Explora las tecnologías y herramientas que utilizamos para construir aplicaciones de alto rendimiento.",
      categoryDescription: "Explora herramientas y tecnologías relacionadas con {{category}}."
    },
    systemMap: {
      title: "Mapa del sistema",
      subtitle: "Cómo se conecta el stack entre frontend, backend, seguridad y ops.",
      groups: {
        frontend: "Frontend",
        backend: "Backend",
        security: "Seguridad",
        ops: "Ops"
      },
      nodes: {
        reactTailwindVite: "React, Tailwind, Vite",
        webflow: "Webflow",
        djangoNode: "Django / Node",
        xano: "Xano",
        penTesting: "Pentesting",
        secureCoding: "Código seguro",
        deployment: "Despliegue",
        monitoring: "Monitoreo"
      }
    },
    bestForLabel: "Ideal para:",
    bestFor: {
      mvp: "Lanzamiento MVP",
      educational: "Plataforma educativa",
      internalTools: "Herramientas internas",
      marketingSite: "Sitio de marketing",
      securityAudits: "Auditorías de seguridad",
      securityAutomation: "Automatización de seguridad",
      performance: "Mejoras de rendimiento",
      stability: "Estabilidad y uptime",
      securityHardening: "Endurecimiento de seguridad"
    },
    related: {
      projectsLabel: "Proyectos de ejemplo",
      postsLabel: "Publicaciones relevantes",
      seeAllPosts: "Ver todas las publicaciones",
      noneYet: "Próximamente."
    },
    title: "El stack detrás del trabajo",
    subtitle: "Herramientas con propósito, ejecución precisa, sistemas hechos para durar — elegidos según tus objetivos, no por moda.",
    seeFullStack: "Ver Stack Completo",
    backToTechStack: "Volver al Stack Técnico",
    categoryNotFound: "Categoría no encontrada.",
    penetrationTesting: {
      name: "Pruebas de Penetración",
      description: "Simulación de ataques antes de que ocurran — identificando vulnerabilidades que los escáneres no detectan, mediante pruebas manuales y automatizadas basadas en experiencia."
    },
    securityConsulting: {
      name: "Consultoría de Seguridad",
      description: "La seguridad no es un producto — es un proceso. Desde la evaluación de riesgos hasta el cumplimiento, recibirás asistencia para tomar decisiones informadas y resilientes."
    },
    secureCodingAudits: {
      name: "Codificación Segura y Auditorías",
      description: "Cada línea de código se revisa bajo el lente de la seguridad, usando análisis estático, buenas prácticas y auditorías para eliminar puntos ciegos antes de que se conviertan en amenazas."
    },
    performanceOptimization: {
      name: "Optimización de Rendimiento",
      description: "Desde el renderizado frontend hasta los tiempos de respuesta del servidor, cada milisegundo se ajusta para experiencias fluidas e ininterrumpidas."
    },
    uptimeStability: {
      name: "Disponibilidad y Estabilidad",
      description: "Half-Half Man monitorea, parchea y mantiene los sistemas para que tu plataforma siga en línea y resiliente — día tras día."
    },
    technicalLongevity: {
      name: "Longevidad Técnica",
      description: "Con mantenimiento proactivo y una arquitectura escalable, tu solución evoluciona con tu negocio—sin interrupciones."
    },
    categories: {
      code: {
        title: "Ingeniería de Código",
        description: "Código elaborado con precisión y arquitectura bien pensada — creados para crecer con tu negocio, no en su contra."
      },
      nocode: {
        title: "Soluciones No-Code/Low-Code",
        description: "Cuando la velocidad importa, las herramientas no-code adecuadas lanzan tu idea rápido — sin sacrificar la calidad."
      },
      security: {
        title: "Ciberseguridad",
        description: "La seguridad no es una capa que se añade después — está integrada en cada línea, protegiendo tus datos desde el primer día."
      },
      optimization: {
        title: "Optimización y Mantenimiento",
        description: "Rendimiento y estabilidad por diseño — para que tu producto siga siendo rápido y en línea mucho después del lanzamiento."
      },
      backend: {
        title: "Desarrollo Backend",
        description: "Tecnologías utilizadas para el lado del servidor de las aplicaciones."
      },
      frontend: {
        title: "Desarrollo Frontend",
        description: "Tecnologías utilizadas para la interfaz de usuario de las aplicaciones."
      },
      maintenance: {
        title: "Mantenimiento y Optimización",
        description: "Herramientas utilizadas para mantener y mejorar el rendimiento y la disponibilidad."
      },
      penetrationTesting: {
        name: "Pruebas de Penetración",
        description: "Simulación de ataques antes de que ocurran — identificando vulnerabilidades que los escáneres no detectan, mediante pruebas manuales y automatizadas basadas en experiencia."
      },
      securityConsulting: {
        name: "Consultoría de Seguridad",
        description: "La seguridad no es un producto — es un proceso. Desde la evaluación de riesgos hasta el cumplimiento, recibirás asistencia para tomar decisiones informadas y resilientes."
      },
      secureCodingAudits: {
        name: "Codificación Segura y Auditorías",
        description: "Cada línea de código se revisa bajo el lente de la seguridad, usando análisis estático, buenas prácticas y auditorías para eliminar puntos ciegos antes de que se conviertan en amenazas."
      }
    },
    backendSystems: {
      name: "Sistemas Backend",
      description: "Lógica limpia, alto rendimiento: la columna vertebral de aplicaciones seguras y escalables. Tech: Python, Node.js, Express."
    },
    frontendEngineering: {
      name: "Ingeniería Frontend",
      description: "Desarrollo de interfaces interactivas e intuitivas con arquitectura de componentes escalable. Tech: JavaScript, React, Tailwind, Vite"
    },
    apiIntegration: {
      name: "API e Integración",
      description: "Comunicación fiable entre sistemas mediante endpoints RESTful limpios. Tech: REST API, Axios, Postman"
    },
    databasesPersistence: {
      name: "Bases de Datos y Persistencia",
      description: "Datos estructurados, consultas optimizadas y almacenamiento fiable para sistemas en crecimiento. Tech: PostgreSQL, MySQL, SQLite, Django ORM"
    },
    deploymentArchitecture: {
      name: "Despliegue y Arquitectura",
      description: "Desde entornos locales hasta sistemas listos para la nube: despliega, monitoriza y escala. Tech: Heroku, Netlify, Vercel, GitHub Actions"
    },
    architectureSystemsThinking: {
      name: "Arquitectura y Pensamiento Sistémico",
      description: "Desde la estructura fundamental hasta los principios de código limpio: las soluciones están diseñadas para ser escalables, mantenibles y duraderas."
    },
    tools: {
      python: {
        name: "Python",
        description: "Un lenguaje de programación potente y versátil."
      },
      django: {
        name: "Django",
        description: "Un framework web de Python de alto nivel para desarrollo rápido."
      },
      restApi: {
        name: "API REST",
        description: "Un estilo arquitectónico para construir servicios web escalables."
      },
      nodejs: {
        name: "Node.js",
        description: "Un entorno de ejecución de JavaScript construido sobre el motor V8 de Chrome."
      },
      express: {
        name: "Express",
        description: "Un framework de aplicación web Node.js minimalista y flexible."
      },
      postgresql: {
        name: "PostgreSQL",
        description: "Un potente sistema de base de datos objeto-relacional de código abierto."
      },
      react: {
        name: "React",
        description: "Una biblioteca JavaScript para construir interfaces de usuario."
      },
      nextjs: {
        name: "Next.js",
        description: "Un framework React con renderizado híbrido estático y del servidor."
      },
      tailwind: {
        name: "Tailwind CSS",
        description: "Un framework CSS basado en utilidades para desarrollo rápido de UI."
      },
      burpSuite: {
        name: "Burp Suite",
        description: "Un potente kit de herramientas para pruebas de seguridad de aplicaciones web."
      },
      metasploit: {
        name: "Metasploit",
        description: "Un framework de pruebas de penetración para explotar vulnerabilidades."
      },
      nmap: {
        name: "Nmap",
        description: "Un escáner de red utilizado para descubrimiento de red y auditoría de seguridad."
      },
      docker: {
        name: "Docker",
        description: "Una plataforma para desarrollar, enviar y ejecutar aplicaciones en contenedores."
      },
      kubernetes: {
        name: "Kubernetes",
        description: "Un sistema de código abierto para automatizar el despliegue y gestión de aplicaciones en contenedores."
      },
      git: {
        name: "Git",
        description: "Un sistema de control de versiones distribuido para rastrear cambios en el código."
      }
    },
    webflowMastery: {
      name: "Dominio de Webflow",
      description: "Interfaces perfectas, diseño responsivo y animaciones fluidas — todo construido visualmente, listo para producción a escala."
    },
    xanoBackend: {
      name: "Backend Xano",
      description: "Un potente backend no-code que se integra perfectamente con Webflow. APIs seguras, autenticación de usuarios y lógica de base de datos — sin escribir código del lado del servidor."
    },
    wizedIntegrations: {
      name: "Integraciones Wized",
      description: "Conecta Webflow a datos dinámicos con Wized. Crea aplicaciones reales con lógica condicional, flujos de usuario e interactividad en vivo — todo sin un framework frontend tradicional."
    }
  },
  slider: {
    ideas: {
      title: 'Half-Half Man crea el software seguro del que depende tu negocio.',
      subtitle: 'Ingeniería, arquitectura y seguridad — entregadas como un único sistema responsable.',
      button: 'Inicia tu proyecto'
    },
    blog: {
      title: 'Descubre cómo piensa Half-Half Man.',
      subtitle: 'Textos prácticos sobre seguridad, arquitectura y cómo lanzar productos reales — sin exageraciones.',
      button: 'Lee el blog'
    },
    projects: {
      title: 'Pruebas, no promesas.',
      subtitle: 'Explora productos reales que Half-Half Man ha diseñado, asegurado y lanzado.',
      button: 'Ver el trabajo'
    },
    stack: {
      title: 'Las herramientas correctas, usadas correctamente.',
      subtitle: 'Conoce el stack detrás de los desarrollos seguros y de alto rendimiento de Half-Half Man.',
      button: 'Explora el stack técnico'
    },
    services: {
      title: 'De la idea a un producto seguro y lanzado.',
      subtitle: 'Web, móvil, backend y seguridad — adaptados a lo que tu negocio realmente necesita.',
      button: 'Ver servicios'
    },
    about: {
      title: '¿Quién es Half Half Man?',
      subtitle: 'Desarrollador. Nadador. Creador que vive lo que codifica',
      button: 'Leer mi historia'
    }
  },
  testimonials: {
    title: 'Clientes reales. Proyectos reales. Resultados reales.',
    items: {
      giota: {
        name: 'dr.Giota Gatsi',
        company: 'Educadora @ Escuela de Lengua Griega Moderna en la Universidad Aristóteles de Tesalónica ; SEP @ Universidad Abierta de Grecia',
        feedback: `Tuve el placer de colaborar con Half Half Man en el diseño y desarrollo del sitio web oficial para nuestra conferencia — y el resultado superó realmente todas las expectativas.
Abordó el proyecto con un profesionalismo, creatividad y comprensión profunda de las necesidades específicas de un evento académico excepcionales. El sitio web capturó perfectamente el espíritu y el alcance de la conferencia, ofreciendo a los participantes una experiencia de usuario fluida, intuitiva y atractiva.
Desde la publicación del programa hasta la gestión de envíos de resúmenes y registros, la plataforma fue robusta, segura y sorprendentemente fácil de usar.
Aprecio sinceramente su dedicación, capacidad de respuesta y experiencia técnica, y recomiendo de todo corazón a Half Half Man a cualquier institución u organización que busque una presencia digital de primer nivel.`
      },
      rastko: {
        name: 'Rastko Vićić',
        company: 'Freelance Framer Developer & Digital Marketing Specialist',
        feedback: `He visto de primera mano la profundidad de la experiencia detrás de Half Half Man — desde el desarrollo full-stack y el diseño de sistemas hasta su meticuloso enfoque en el rendimiento y la seguridad. Su capacidad para traducir requisitos complejos en soluciones simples y escalables es rara. No es solo un desarrollador — es un ingeniero con ojo de diseñador y mentalidad de estratega.`
      }
    }
  },
  about: {
    title: 'Sobre Half-Half Man',
    subtitle: 'Más que una marca — una forma disciplinada de construir en la que tu negocio puede confiar.',
    blocks: {
      code: {
        title: 'Propósito en cada línea',
        description: 'Half-Half Man escribe código con intención — soluciones creadas para resolver tu problema real, no solo para pasar una demo.'
      },
      athlete: {
        title: 'Disciplina de un atleta',
        description: 'Años de natación competitiva forjaron la disciplina detrás de cada proyecto: precisión, constancia y un progreso constante con el que puedes contar.'
      },
      design: {
        title: 'Diseño centrado en la función',
        description: 'Interfaces limpias y realmente usables — para que tus usuarios tengan una experiencia que funciona, no solo que se ve bien.'
      },
      security: {
        title: 'Seguridad por defecto',
        description: 'La seguridad se integra desde el primer commit, no se añade antes del lanzamiento — protegiendo tus datos y tus usuarios desde el primer día.'
      },
      communication: {
        title: 'Comunicación clara',
        description: 'Siempre sabes en qué punto está tu proyecto — actualizaciones en lenguaje claro, sin jerga, sin sorpresas.'
      },
      brand: {
        title: 'Dos mitades, un sistema',
        description: 'Profundidad de ingeniería y disciplina deportiva como una sola — el equilibrio que convierte las buenas intenciones en software entregado y fiable.'
      }
    },
    profileAlt: "Foto de perfil de Half Half Man"
  },
  meta: {
    title: 'Sobre mí - Half Half Man',
    description: 'Descubre mi enfoque en desarrollo, seguridad e innovación.'
  },
  
  services: {
    title: 'Servicios',
    subtitle: 'Soluciones integrales — diseñadas con seguridad, creadas para crecer con tu negocio.',
    webDev: {
      title: 'Desarrollo Web y Móvil',
      description: 'Aplicaciones web y móviles rápidas y seguras creadas en torno a tus objetivos — desde un sitio de marketing hasta un producto multiplataforma completo.'
    },
    security: {
      title: 'Ciberseguridad',
      description: 'Pruebas de penetración y hardening que encuentran las brechas antes que los atacantes — protegiendo tus datos y usuarios.'
    },
    tools: {
      title: 'Herramientas y automatización',
      description: 'Herramientas a medida que eliminan el trabajo repetitivo, para que tu equipo entregue más rápido y pierda menos tiempo.'
    },
    maintenance: {
      title: 'Mantenimiento',
      description: 'Actualizaciones y monitoreo continuos que mantienen tu plataforma estable, al día y en línea.'
    },
    performance: {
      title: 'Optimización de rendimiento',
      description: 'Auditorías y mejoras que aceleran tu app — tiempos de carga más rápidos, una experiencia más fluida, mejores conversiones.'
    },
    consulting: {
      title: 'Consultoría técnica',
      description: 'Orientación clara sobre arquitectura, stack y seguridad — las decisiones correctas mientras aún son baratas.'
    },
    services: [
      "Ofrezco soluciones digitales completas, adaptadas a tus necesidades.",
      "Cada servicio refleja mi experiencia práctica y enfoque profesional.",
      "Mi prioridad es crear soluciones seguras, escalables y fáciles de mantener."
    ],
    mentorship: {
      title: "Mentoría y coaching",
      description: "Mentoría individual y en grupo para quienes quieren entrar en el mundo de la informática, la programación o la ciberseguridad, y para profesionales que quieren profundizar en una tecnología concreta.",
    }
  }, 
  
  projects: {
    meta: {
      title: "Proyectos - Half Half Man",
      description: "Explora mi portafolio de aplicaciones web innovadoras y soluciones digitales."
    },
    title: "Pruebas, en producción",
    subtitle: "Proyectos reales que muestran cómo Half-Half Man diseña, asegura y entrega.",
    featured: "Proyecto Destacado",
    viewDetails: "Ver Detalles",
    backToProjects: "← Volver a Proyectos",
    projectNotFound: "Proyecto no encontrado",
    list: {
      searchLabel: "Buscar proyectos",
      searchPlaceholder: "Buscar proyectos…",
      clearAll: "Borrar todo",
      filters: {
        technology: "Tecnología",
        projectType: "Tipo de proyecto"
      },
      pagination: {
        pageOf: "Página {{page}} de {{total}}"
      },
      noResults: "Ningún proyecto coincide con estos filtros."
    },
    detail: {
      technologiesUsed: "Tecnologías Utilizadas",
      keyFeatures: "Características Principales",
      challenges: "Desafíos",
      solutions: "Soluciones",
      projectGallery: "Galería del Proyecto",
      viewImage: "Ver Imagen",
      visitGithub: "Ver Repositorio en GitHub",
      visitDemo: "Ver Demo en Vivo",
      ...PROJECT_DETAIL_EXTRAS.es,
      closeImage: "Cerrar imagen",
      previousImage: "Imagen anterior",
      nextImage: "Imagen siguiente",
    },
    items: {
      ...MINIVOD_ITEMS.es,
      portfolio: {
        title: "Dentro del Portafolio de Half Half Man",
        summary: "Un sitio full-stack seguro en React, Tailwind y Sanity — prueba de arquitectura limpia, velocidad y alcance multilingüe.",
        description: "Un sitio web de portafolio completo construido con React y Tailwind CSS, con animaciones fluidas, internacionalización y un asistente virtual.",
        features: [
          "Diseño responsivo con UI/UX moderna",
          "Soporte para internacionalización (i18n)",
          "Animaciones interactivas con Framer Motion",
          "Integración de asistente virtual",
          "Optimización SEO",
          "Formulario de contacto con Formspree",
          "Integración de Calendly para programación"
        ],
        challenges: [
          "Implementación de transiciones suaves entre páginas",
          "Gestión de múltiples traducciones de idiomas",
          "Optimización del rendimiento para varios dispositivos",
          "Integración de múltiples servicios de terceros"
        ],
        solutions: [
          "Uso de Framer Motion para animaciones fluidas",
          "Implementación de i18next para gestión de traducciones",
          "Optimización de imágenes y división de código",
          "Creación de un sistema modular de integración de servicios"
        ]
      },
      welearngreek: {
        title: "Gramática, Ingeniería",
        summary: "Una app web que convierte la compleja gramática griega en herramientas intuitivas — cómo Half-Half Man diseña productos reales en torno a usuarios reales.",
        description: "Una herramienta de aprendizaje no formal construida para apoyar a estudiantes y entusiastas del idioma en la adquisición natural de la gramática griega. La plataforma incluye utilidades como un declinador de sustantivos, conjugador de verbos, grabación inteligente de vocabulario y un analizador etimológico único para palabras de raíz griega en idiomas extranjeros. Actualmente en desarrollo activo. Se espera que evolucione hacia una aplicación completamente funcional que apoye a estudiantes y educadores en estudios de griego y posiblemente otros idiomas.",
        features: [
          "Declinador de Sustantivos – genera formas de sustantivos basadas en casos en griego.",
          "Conjugador de Verbos – presenta conjugaciones basadas en tiempo y persona.",
          "Herramienta de Vocabulario Personalizado – registra nuevas palabras griegas como se pronuncian, con traducción al idioma nativo",
          "Motor de Palabras Transparentes – muestra y explica palabras de origen griego en diferentes idiomas.",
          "Enfocado en aplicación real – diseñado para apoyar el aprendizaje y retención real a través de la interacción del usuario, no solo lectura pasiva."
        ],
        challenges: [
          "Diseñar una herramienta que sea pedagógicamente sólida pero informal y amigable.",
          "Manejar reglas lingüísticas complejas (declinaciones, tiempos) a través de UI dinámica.",
          "Asegurar adaptabilidad multilingüe (escalable a otros idiomas en el futuro).",
          "Integrar el módulo de Palabras Transparentes (sensibilidad de propiedad intelectual)."
        ],
        solutions: [
          "Backend Django modular manejando cada herramienta como un servicio API separado.",
          "Frontend React para interacción responsiva y renderizado dinámico de gramática.",
          "PostgreSQL para gestionar vocabulario de usuario y conjuntos de reglas.",
          "Implementación de almacenamiento y recuperación segura de datos",
          "Regex avanzado y modelos de datos para morfología de verbos/sustantivos.",
          "Patrones UX limpios para simplificar interacciones con gramática compleja."
        ]
      },
      secureaccess: {
        title: "Descifrando el Flujo OAuth",
        summary: "Una demo clara del flujo OAuth 2.0 — autenticación segura, diseñada y explicada como corresponde.",
        description: "Una simulación frontend completa de flujos de trabajo modernos de autenticación utilizando el protocolo OAuth 2.0. Este proyecto demuestra cómo se otorga el acceso seguro a través del intercambio de tokens, redirección y autorización de usuario — sin depender de proveedores de terceros. Introduce control de acceso basado en roles (RBAC) y muestra cómo se estructura y aplica la lógica de permisos dentro de una aplicación. Diseñado para claridad y adaptabilidad, esta demostración sirve como un modelo para construir sistemas de inicio de sesión seguros y escalables que priorizan la protección de datos del usuario y la integridad del sistema.",
        features: [
          "Autenticación segura con Google OAuth 2.0",
          "Cliente/secreto almacenado como variables de entorno",
          "Configuraciones separadas para desarrollo y producción",
          "Pantalla de éxito de inicio de sesión limpia y minimalista",
          "Endpoint de producción completamente desplegado y funcional",
          "URIs de redirección completamente autorizadas y probadas",
          "Usa SECURE_SSL_REDIRECT, ALLOWED_HOSTS y protección CSRF adecuada"
        ],
        challenges: [
          "Errores OAuth 401/400 debido a: ID eliminado o no coincidente, URIs de redirección incorrectas o faltantes, diccionario entre comillas en .env, variables de entorno desincronizadas entre .env y Railway",
          "Railway inyectando automáticamente comillas en variables",
          "Traces de error no mostrando contexto completo en producción",
          "Traceback vago de AuthCanceled de social-auth"
        ],
        solutions: [
          "Coincidencia cuidadosa de GOOGLE_OAUTH2_CLIENT_ID y secreto entre GCP y .env",
          "Corrección de todas las URIs de redirección en Google Cloud Console",
          "Uso de json.loads() con una cadena JSON correctamente formateada (solo comillas dobles)",
          "Verificación manual de variables de entorno de Railway vía Editor Raw",
          "Activación de despliegue fresco después de ediciones en lugar de confiar en actualizaciones implícitas",
          "Mantenimiento de Tailwind fuera para claridad y control (plantillas HTML/CSS clásicas)",
          "Registro e inspección de todas las rutas de respuesta vía logs de Railway para depuración final"
        ]
      },
      bughunters: {
        title: "Simulando la Caza",
        summary: "Un entorno controlado que demuestra la lógica de las pruebas de penetración y una práctica de seguridad ética y responsable.",
        description: "Un entorno controlado que replica escenarios de seguridad del mundo real—construido para mostrar lógica de pruebas de penetración, flujos de trabajo de divulgación responsable y prácticas éticas de caza de bugs.",
        features: [
          "Simulación de Escaneo de Puertos Nmap - Emula la salida CLI de Nmap para demostrar los fundamentos de reconocimiento de red en un entorno seguro y aislado.",
          "Inspector de Cabeceras HTTP - Obtiene y muestra cabeceras de respuesta de sitios web reales, ofreciendo información sobre comportamiento y configuración del servidor.",
          "Simulación de Fuerza Bruta - Demuestra un ataque de diccionario en un objetivo ficticio con respuestas de credenciales simuladas—puramente con fines educativos.",
          "Informes Exportables - Todas las simulaciones pueden exportarse como archivos .txt para documentación o referencia educativa.",
          "Incluye Descargo Ético - Mensajes claros a lo largo de la aplicación enfatizan su naturaleza educativa, con enlaces a mejores prácticas de seguridad y pautas de hacking ético."
        ],
        challenges: [
          "La plataforma de despliegue (Nixpacks) no detectó automáticamente Django, requiriendo aprovisionamiento manual usando Procfile personalizado, requirements.txt y runtime.txt.",
          "Restricciones de Django ORM requirieron configuraciones de base de datos simuladas, a pesar de que la aplicación no es persistente.",
          "Se tomó precaución extra para asegurar que el proyecto no pudiera ser malinterpretado o mal utilizado como una herramienta de ataque real."
        ],
        solutions: [
          "Pipeline de construcción personalizado añadido para despliegue en Railway, incluyendo requisitos mínimos de Django.",
          "Las migraciones se satisfacieron usando esquemas simulados para cumplir las expectativas de Django sin almacenar datos reales.",
          "Consideraciones éticas implementadas vía descargos estáticos y referencias a mejores prácticas—reforzando que el kit de herramientas es una simulación controlada, no una plataforma de explotación."
        ]
      },
      webflow: {
        title: "De Webflow a Flujo de Trabajo",
        summary: "Un proyecto no-code de Webflow refactorizado con IA en código limpio, semántico y listo para producción — velocidad y calidad a la vez.",
        description: "Un concepto visual construido en Webflow, luego refinado en código de calidad de producción. Usando refactorización con IA vía Cursor IDE, el diseño exportado se transformó en una base de código limpia, escalable y accesible—uniendo la velocidad no-code con la calidad full-code.",
        features: [
          "Refactorización de código impulsada por IA - Transforma el HTML/CSS exportado de Webflow en código limpio, semántico y listo para producción usando GPT en Cursor IDE",
          "Estructura HTML5 semántica - Reemplaza el diseño basado en divs genéricos con etiquetas semánticas (section, main, article, etc.) para accesibilidad y SEO",
          "CSS limpiado y optimizado - Hojas de estilo refactorizadas para mejor legibilidad, mantenibilidad y consistencia en tokens de diseño y espaciado",
          "Copia optimizada para conversión - Secciones hero, CTAs y microcopia reescritas para mejorar claridad, tono y compromiso del usuario",
          "Vista previa local con Python",
          "Control de versiones vía GitHub - Todos los cambios de código rastreados con historial de commits, ramas y configuración lista para colaboración",
          "Despliegue rápido vía Netlify - Build final alojado en Netlify con despliegue instantáneo desde GitHub, soportando flujos de trabajo CI"
        ],
        challenges: [
          "Webflow exporta código con anidamiento de <div> no semántico y desorden de clases",
          "Assets estáticos (imágenes, fuentes) a veces se desalinean durante vistas previas locales",
          "Falta de soporte directo para importación HTML de vuelta a Webflow limita el ciclo completo"
        ],
        solutions: [
          "Estructura HTML refactorizada usando GPT para aplicar etiquetas semánticas (section, main, article)",
          "CSS limpiado y agrupado para mejor mantenibilidad y legibilidad",
          "Encabezados y CTAs reescritos para mensajes más persuasivos y orientados a UX",
          "Uso de Python para servir archivos estáticos localmente y asegurar mapeo correcto de assets",
          "Todos los cambios versionados vía GitHub para trazabilidad, y desplegados sin problemas con Netlify"
        ]
      }
    }
  },
  
  blog: {
    loading: 'Cargando artículos...',
    error: {
      title: 'Error al cargar los artículos',
      fetchError: 'No se pudieron cargar los artículos. Inténtalo de nuevo más tarde.',
      tryAgain: 'Intentar de nuevo'
    },
    featuredImageAlt: 'Imagen destacada de',
    title: 'Perspectivas y Reflexiones',
    description: 'Textos prácticos sobre ingeniería, seguridad y cómo lanzar productos reales — ideas claras, sin exageraciones.',
    readMore: 'Leer Más',
    backToBlog: 'Volver al Blog',
    publishedOn: 'Publicado el',
    by: 'por',
    comments: {
      title: 'Comentarios',
      leave: 'Dejar un Comentario',
      name: 'Nombre',
      message: 'Mensaje',
      submit: 'Enviar',
      success: 'Comentario enviado con éxito',
      error: 'Error al enviar el comentario'
    },
    share: {
      title: 'Compartir esta publicación',
      twitter: 'Compartir en X (Twitter)',
      facebook: 'Compartir en Facebook',
      linkedin: 'Compartir en LinkedIn',
      copyLink: 'Copiar Enlace',
      copied: '¡Enlace copiado!'
    },
    meta: {
      title: 'Perspectivas y Reflexiones',
      description: 'Textos prácticos sobre ingeniería, seguridad y cómo lanzar productos reales — ideas claras, sin exageraciones.'
    },
    blog: [
      "Cada línea escrita tiene su significado.",
      "El blog es donde Half Half Man comparte pensamientos, lecciones e historias del camino de crear y construir.",
      "Si quieres entender cómo piensa Half Half Man, este es el lugar ideal para empezar.",
      "Sumérgete y descubre perspectivas sobre tecnología, creatividad y crecimiento."
    ]
  },
  contact: {
    meta: {
      title: "Contacto - Half Half Man",
      description: 'Agenda una llamada o envía un mensaje a Half-Half Man — y empieza a construir tu proyecto de la forma correcta.'
    },
    title: 'Cuéntale a Half-Half Man sobre tu proyecto — agenda una llamada o envía un mensaje, y recibirás respuesta en breve.',
    calendly: {
      title: "Agendar una llamada de 30 minutos",
      beforeYouBook: 'Antes de reservar:',
      bullets: {
        whatHappensLabel: 'Qué pasa en la llamada:',
        whatHappens: 'una breve presentación, tus objetivos, el alcance y los próximos pasos.',
        whoForLabel: 'Para quién es / no es:',
        whoFor: 'nuevos proyectos, auditorías o mejoras — no solicitudes urgentes de «arréglalo en 5 minutos».'
      },
      error: {
        title: 'Agenda una llamada',
        description: 'No se pudo cargar el widget de programación. Usa el formulario de contacto de abajo o agenda directamente.',
        button: 'Agendar en Calendly'
      }
    },
    form: {
      title: "Enviar un mensaje",
      name: {
        label: "Tu nombre",
        placeholder: "Ingresa tu nombre completo"
      },
      email: {
        label: "Correo electrónico",
        placeholder: "tu@ejemplo.com"
      },
      subject: {
        label: "Asunto",
        placeholder: "Tema o pregunta"
      },
      message: {
        label: "Mensaje",
        placeholder: "Escribe tu mensaje aquí..."
      },
      submit: "Enviar mensaje",
      sending: "Enviando...",
      success: "¡Mensaje enviado con éxito!",
      error: "Hubo un problema. Por favor, intenta nuevamente.",
      back: "Atrás",
      next: "Siguiente",
      budget: {
        label: "Rango de presupuesto (aproximado)",
      },
      projectType: {
        label: "¿En qué necesitas ayuda?",
        options: {
          new_website: "Nuevo sitio web",
          redesign: "Rediseño del sitio",
          security_review: "Revisión de seguridad",
          course_mentoring: "Curso / mentoría",
          other: "Otra cosa",
        },
      },
      timeline: {
        label: "¿Cuándo te gustaría empezar?",
        options: {
          asap: "Lo antes posible (1–4 semanas)",
          quarter: "Este trimestre (1–3 meses)",
          flexible: "Flexible (3+ meses)",
        },
      },
      step2Hint: "Basta con cifras aproximadas: solo sirven para ajustar expectativas.",
      step3Hint: "Comparte algo de contexto: situación actual, objetivos y qué haría que esto fuera un éxito.",
      nextSteps: "Próximos pasos:",
      nextStepsScheduleLabel: "Agenda:",
      nextStepsSchedule: "reserva una llamada de 30 minutos si quieres avanzar más rápido.",
      nextStepsEmailLabel: "Email:",
      nextStepsEmail: "responderé a la dirección que indicaste.",
      nextStepsFaqLabel: "FAQ:",
      nextStepsFaq: "consulta las preguntas frecuentes mientras tanto.",
      scheduleButton: "Reservar una llamada",
      faqButton: "Leer las FAQ",
      sendAnother: "Enviar otro mensaje",
      errors: {
        nameRequired: "El nombre es obligatorio",
        nameInvalid: "Introduce un nombre válido",
        emailRequired: "El email es obligatorio",
        emailInvalid: "Introduce una dirección de email válida",
        subjectRequired: "El asunto es obligatorio",
        subjectInvalid: "Introduce un asunto válido",
        messageRequired: "El mensaje es obligatorio",
        messageTooShort: "El mensaje debe tener al menos 10 caracteres",
        projectTypeRequired: "Selecciona un tipo de proyecto",
        budgetRangeRequired: "Selecciona un rango de presupuesto",
        timelineRequired: "Selecciona un plazo",
      },
      validationError: "Corrige los campos marcados.",
      rateLimit: "Espera un momento antes de volver a intentarlo.",
      blocked: "Envío bloqueado. Espera un momento e inténtalo de nuevo."
    },
    contact: [
      "Me encanta conectar con nuevas personas. Puedes escribirme o agendar una llamada — estaré encantado de conversar contigo."
    ],
    info: {
      title: "¿Prefieres el email?",
      location: "Con sede en Grecia, trabajamos con clientes de todo el mundo.",
      replyTime: "Respondemos en menos de 24 horas en días laborables.",
    }
  },
  common: {
    loading: 'Cargando...',
    error: 'Ha ocurrido un error',
    notFound: 'Página no encontrada',
    backHome: 'Volver al Inicio',
    viewLive: 'Ver en Vivo',
    viewCode: 'Ver Código',
    next: 'Siguiente',
    prev: 'Anterior',
    close: 'Cerrar',
    scrollToExplore: 'Desplázate para explorar',
    logoAlt: 'Logo de Half Half Man',
    skipToContent: "Saltar al contenido"
  },
  faq: {
    meta: {
      title: "Preguntas Frecuentes - Half Half Man",
      description: "Encuentra respuestas a preguntas comunes sobre nuestros servicios."
    },
    title: "Preguntas Frecuentes",
    items: [
      {
        id: "services",
        question: "¿Qué servicios ofrecen?",
        answer: "Ofrecemos desarrollo web full-stack, consultoría en ciberseguridad y servicios de mantenimiento técnico. Nuestra experiencia incluye React, Node.js, Python y pruebas de seguridad."
      },
      {
        id: "process",
        question: "¿Cuál es su proceso de desarrollo?",
        answer: "Seguimos una metodología ágil con comunicación regular con el cliente. Cada proyecto comienza con una recopilación exhaustiva de requisitos, seguida de desarrollo iterativo con retroalimentación y pruebas continuas."
      },
      {
        id: "security",
        question: "¿Cómo aseguran la seguridad en los proyectos?",
        answer: "La seguridad está integrada desde el inicio. Implementamos las mejores prácticas como las directrices OWASP, auditorías de seguridad regulares y pruebas de penetración para asegurar que tu aplicación esté protegida contra vulnerabilidades comunes."
      },
      {
        id: "timeline",
        question: "¿Cuál es el tiempo típico de un proyecto?",
        answer: "Los tiempos de proyecto varían según la complejidad y los requisitos. Una aplicación web típica toma 2-3 meses desde el concepto hasta el lanzamiento, con soporte y mantenimiento continuo después."
      },
      {
        id: "contact",
        question: "¿Cómo puedo ponerme en contacto?",
        answer: "Puedes contactarnos a través del formulario en nuestro sitio web o programar una llamada de consulta de 30 minutos. Normalmente respondemos dentro de 24 horas en días laborables."
      },
      {
        id: "maintenance",
        question: "¿Proporcionan mantenimiento continuo?",
        answer: "Sí, ofrecemos paquetes de mantenimiento integrales que incluyen actualizaciones regulares, parches de seguridad, monitoreo de rendimiento y soporte técnico para mantener tu aplicación funcionando sin problemas."
      }
    ]
  },
  privacy: {
    meta: {
      title: "Política de Privacidad - Half Half Man",
      description: "Aprende cómo manejamos tus datos personales con cuidado y responsabilidad."
    },
    title: "Política de Privacidad",
    lastUpdated: "Última actualización: {{date}}",
    sections: [
      {
        id: "who-we-are",
        title: "1. Quiénes somos",
        content: "Este sitio web (half-half-man.com) lo gestiona Half Half Man, un estudio de desarrollo web y ciberseguridad con sede en Grecia. Half Half Man es el responsable del tratamiento de los datos personales descritos en esta política. Para cualquier pregunta o solicitud sobre privacidad, escribe a contact@half-half-man.com.",
      },
      {
        id: "data-we-collect",
        title: "2. Qué datos recopilamos",
        content: "Solo recopilamos lo necesario. Formulario de contacto: tu nombre, email, asunto, tipo de proyecto, rango de presupuesto, plazo y mensaje, además de datos técnicos enviados con el formulario (hora de envío, tipo de navegador y página de procedencia). Reserva de llamadas: los datos que introduces en el calendario de Calendly, como tu nombre, email y respuestas a las preguntas de reserva. Analítica, solo si aceptas las cookies analíticas: páginas visitadas, ubicación aproximada, tipo de dispositivo y navegador y cómo encontraste el sitio, vinculados a un identificador aleatorio. Datos técnicos: como en cualquier web, nuestro proveedor de alojamiento trata tu dirección IP y los datos de la solicitud para servir las páginas y proteger el sitio frente a abusos.",
      },
      {
        id: "purposes",
        title: "3. Para qué los usamos (base legal)",
        content: "Para responder a tu consulta y preparar o prestar nuestros servicios (art. 6.1.b RGPD: medidas precontractuales a tu solicitud y ejecución de un contrato). Para entender cómo se usa el sitio y mejorarlo, solo con tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento. Para mantener el sitio seguro y evitar abusos (art. 6.1.f RGPD: nuestro interés legítimo). No vendemos tus datos, no los usamos para publicidad ni tomamos decisiones automatizadas sobre ti.",
      },
      {
        id: "providers",
        title: "4. Proveedores de servicios",
        content: "Trabajamos con proveedores de confianza que tratan datos en nuestro nombre: Cloudflare (alojamiento, distribución de contenido y seguridad), Formspree (entrega los mensajes del formulario de contacto), Calendly (reserva de llamadas), Google Analytics (estadísticas del sitio, solo con tu consentimiento) y Sanity (contenido del blog). Cada proveedor solo recibe los datos que necesita para su tarea.",
      },
      {
        id: "transfers",
        title: "5. Transferencias internacionales",
        content: "Algunos de estos proveedores tienen su sede o servidores en Estados Unidos. Cuando los datos personales salen del Espacio Económico Europeo, la transferencia se basa en el Marco de Privacidad de Datos UE-EE. UU. o en las Cláusulas Contractuales Tipo de la Comisión Europea.",
      },
      {
        id: "retention",
        title: "6. Cuánto tiempo conservamos los datos",
        content: "Consultas y emails relacionados: el tiempo necesario para atender tu solicitud y hasta 2 años después del último contacto, salvo que un contrato exija más (por ejemplo, por facturación y contabilidad). Datos analíticos: se eliminan automáticamente a los 14 meses. Datos de reserva: se conservan en Calendly solo el tiempo necesario para la reunión y su seguimiento.",
      },
      {
        id: "cookies",
        title: "7. Cookies y tecnologías similares",
        content: "El sitio guarda en tu navegador dos pequeños datos que necesita para funcionar: tu elección sobre las cookies y tu idioma preferido. Las cookies de Google Analytics (_ga, _ga_*) solo se instalan si aceptas la analítica. El calendario de Calendly de la página de contacto lo proporciona Calendly y puede instalar sus propias cookies al cargarse. Puedes cambiar tu elección en cualquier momento desde «Configuración de cookies», al pie de cada página.",
      },
      {
        id: "your-rights",
        title: "8. Tus derechos",
        content: "Según el RGPD tienes derecho a acceder a tus datos, rectificarlos o suprimirlos, limitar su tratamiento u oponerte a él, a la portabilidad de los datos y a retirar tu consentimiento en cualquier momento, sin que ello afecte al tratamiento anterior. Para ejercer estos derechos escribe a contact@half-half-man.com; respondemos en el plazo de un mes. También puedes presentar una reclamación ante la Autoridad Helénica de Protección de Datos (www.dpa.gr).",
      },
      {
        id: "security",
        title: "9. Seguridad",
        content: "El sitio se sirve solo mediante HTTPS con cabeceras de seguridad estrictas, recopilamos el mínimo de datos posible y el acceso a las consultas se limita a las personas que las gestionan.",
      },
      {
        id: "updates",
        title: "10. Cambios en esta política",
        content: "Podemos actualizar esta política cuando cambien nuestros servicios o la ley. La fecha de arriba indica la versión vigente y los cambios importantes se destacarán en esta página.",
      },
    ],
    footer: {
      overview: "Esta política explica, con palabras sencillas, qué datos personales trata este sitio y por qué.",
      contact: "¿Preguntas sobre tu privacidad? Escribe a contact@half-half-man.com.",
    }
  },
  footer: {
    slogan: "Síntesis de Código y Agua",
    navigationTitle: "Navegación",
    connectTitle: "Conectar",
    copyright: "Todos los derechos reservados.",
    links: {
      home: "Inicio",
      techstack: "Stack Técnico",
      projects: "Proyectos",
      blog: "Blog",
      contact: "Contacto",
      faq: "Preguntas Frecuentes",
      privacypolicy: "Política de Privacidad"
    },
    cookieSettings: "Configuración de cookies"
  },
  comingSoon: COMING_SOON.es,
  chatbot: {
    title: 'Theo',
    welcome: "¡Hola! Mi nombre es Theo. Soy tu guía virtual en este sitio web. Si tienes preguntas sobre proyectos, servicios o la forma de trabajar de Half Half Man, estoy aquí para ayudarte. Sin prisa. Sin ruido. Solo las respuestas que necesitas.",
    about: [
      "Half Half Man es una filosofía de equilibrio: entre tecnología y humanidad, lógica y creatividad.",
      "Nuestra misión es crear soluciones digitales que no solo funcionen perfectamente, sino que también inspiren y conecten a las personas.",
      "Creemos que la verdadera innovación surge cuando el propósito se encuentra con la pasión, y cada proyecto es una oportunidad para generar un impacto significativo.",
      "La visión no es solo ver el futuro, sino darle forma: una línea de código reflexiva a la vez."
    ],
    services: 'Nuestros servicios están diseñados con precisión y propósito. Desde desarrollo web hasta ciberseguridad, cada solución está pensada para servir a una visión más grande mientras mantiene la excelencia técnica.',
    projects: 'Nuestros proyectos demuestran cómo la experiencia técnica puede crear un impacto significativo. Cada implementación combina excelencia funcional y consideración reflexiva de su propósito más amplio.',
    options: {
      about: 'Háblame de Half Half Man',
      services: '¿Qué servicios ofrece Half Half Man?',
      blog: "¿Puedo leer algunos pensamientos y reflexiones de Half Half Man?",
      projects: "¿Puedes mostrarme ejemplos del trabajo de Half Half Man?",
      contact: "Me gustaría ponerme en contacto - ¿Cómo puedo contactar a Half Half Man?",
      continue: 'Continuar',
      restart: 'Empezar de nuevo'
    },
    flow: {
      about: {
        0: 'Half Half Man es una filosofía de equilibrio: entre tecnología y humanidad, lógica y creatividad.',
        1: 'Nuestra misión es crear soluciones digitales que no solo funcionen perfectamente, sino que también inspiren y conecten a las personas.',
        2: 'Creemos que la verdadera innovación surge cuando el propósito se encuentra con la pasión, y cada proyecto es una oportunidad para generar un impacto significativo.',
        3: 'La visión no es solo ver el futuro, sino darle forma: una línea de código reflexiva a la vez.'
      },
      services: {
        0: 'Half Half Man ofrece una gama de servicios diseñados para potenciar tu viaje digital.',
        1: 'Desde desarrollo web a medida hasta ciberseguridad robusta, cada solución se adapta a tus necesidades únicas.',
        2: 'Nuestro enfoque combina excelencia técnica con una profunda comprensión de tus objetivos empresariales.',
        3: 'Descubre cómo nuestros servicios pueden ayudarte a lograr resultados duraderos.'
      },
      blog: {
        0: "Cada línea escrita tiene su significado.",
        1: 'El blog es donde Half Half Man comparte pensamientos, lecciones e historias del camino de crear y construir.',
        2: 'Si quieres entender cómo piensa Half Half Man, este es el lugar ideal para empezar.',
        3: 'Sumérgete y descubre perspectivas sobre tecnología, creatividad y crecimiento.'
      },
      projects: {
        0: 'Explora una selección de proyectos que muestran habilidad técnica y creatividad en la resolución de problemas.',
        1: 'Cada proyecto está construido con cuidado, experiencia y un enfoque en el impacto real.',
        2: 'Mira cómo las ideas se convierten en realidad a través de un diseño reflexivo y un desarrollo robusto.'
      },
      contact: {
        0: 'Half Half Man está muy dispuesto a conversar. Si quieres ponerte en contacto, puedes enviar un mensaje o programar una llamada con Half Half Man!'
      }
    }
  },
  home: {
    hero: {
      primaryCta: "Reserva una llamada gratuita de 30 min",
      secondaryCta: "Ver el trabajo",
    },
    featured: {
      readCaseStudy: "Leer el caso de estudio",
    },
    closing: {
      title: "¿Tienes un proyecto en mente?",
      subtitle: "Cuéntale a Half Half Man qué estás construyendo. Una llamada gratuita de 30 minutos basta para definirlo, detectar los riesgos y acordar los siguientes pasos.",
      secondaryCta: "Enviar un mensaje",
    },
    mentorship: {
      title: "¿Quieres entrar en el mundo IT o subir de nivel?",
      text: "Mentoría individual y en grupo en programación, desarrollo web y móvil y ciberseguridad, para principiantes, personas que cambian de carrera y profesionales.",
      cta: "Descubre la mentoría y el coaching",
    },
  },
  cookies: {
    title: "Cookies y privacidad",
    intro: "Usamos cookies necesarias para el funcionamiento del sitio. Con tu consentimiento, también usamos cookies analíticas (Google Analytics) para entender cómo se usa el sitio.",
    readMore: "Más información en la",
    privacyPolicy: "Política de privacidad",
    customize: "Personalizar",
    hideOptions: "Ocultar opciones",
    rejectNonEssential: "Rechazar las no esenciales",
    acceptAll: "Aceptar todas",
    necessary: "Necesarias",
    necessaryDescription: "Siempre activas. Imprescindibles para las funciones básicas.",
    analytics: "Analíticas",
    analyticsDescription: "Nos ayudan a entender el uso y mejorar el sitio.",
    enableAnalytics: "Activar cookies analíticas",
    savePreferences: "Guardar preferencias",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe (o se ha movido).",
    goHome: "Ir al inicio",
    viewProjects: "Ver proyectos",
  },
  blogPost: {
    loading: "Cargando el artículo...",
    errorTitle: "Error al cargar el artículo",
    tryAgain: "Reintentar",
    backToBlog: "Volver al blog",
    byAuthor: "Por {{name}}",
    share: "Compartir:",
    shareOn: "Compartir en {{network}}",
    copyLink: "Copiar enlace",
    linkCopied: "Enlace copiado",
    errors: {
      timeout: "El artículo está tardando más de lo esperado en cargar. Inténtalo de nuevo.",
      generic: "Algo salió mal al cargar este artículo. Inténtalo de nuevo.",
      unavailable: "Este contenido no está disponible o no tiene el formato correcto.",
    },
  },
  seo: {
    home: {
      title: "Half Half Man | Estudio de desarrollo web y seguridad",
      description: "Half Half Man crea sitios web, aplicaciones web y móviles rápidas y seguras para fundadores y equipos: React, Django y seguridad bien hechos. Reserva una llamada gratuita.",
    },
    techStack: {
      title: "Stack tecnológico: nuestras herramientas",
      description: "Los frameworks, plataformas y prácticas de seguridad que Half Half Man usa para crear productos web y móviles rápidos y mantenibles.",
    },
    techStackDetail: {
      title: "{{category}}: stack tecnológico",
    },
    projects: {
      title: "Proyectos y casos de estudio",
      description: "Casos de estudio de aplicaciones web, apps móviles y herramientas de seguridad creadas por Half Half Man, desde plataformas de streaming hasta herramientas para aprender idiomas.",
    },
    projectDetail: {
      title: "{{title}}: caso de estudio",
    },
    blog: {
      title: "Blog: ingeniería, seguridad y producto",
      description: "Artículos prácticos sobre ingeniería, seguridad y lanzamiento de productos reales. Ideas claras, sin humo.",
    },
    contact: {
      title: "Contacto: reserva una llamada gratuita de 30 min",
      description: "Cuéntale tu proyecto a Half Half Man o reserva una llamada gratuita de 30 minutos. Sitios web, aplicaciones web y móviles, y revisiones de seguridad.",
    },
    faq: {
      title: "Preguntas frecuentes",
      description: "Respuestas a las preguntas más comunes sobre trabajar con Half Half Man: proceso, plazos, tecnologías y soporte continuo.",
    },
    privacy: {
      title: "Política de privacidad",
      description: "Cómo Half Half Man recopila, usa y protege tus datos personales, incluidas la analítica y los envíos del formulario de contacto.",
    },
    notFound: {
      title: "Página no encontrada",
      description: "La página que buscas no existe o se ha movido.",
    },
    thankYou: {
      title: "Gracias",
      description: "Tu mensaje se ha enviado. Half Half Man responderá en menos de 24 horas en días laborables.",
    },
  },
  servicePages: {
    common: {
      allServices: "← Todos los servicios",
      learnMore: "Más información",
      whatYouGet: "Qué obtienes",
      goodFitFor: "Ideal para",
      howItWorks: "Cómo funciona",
      relatedWork: "Trabajos relacionados",
      faqTitle: "Preguntas",
      process: [
        {
          title: "Llamada inicial gratuita",
          text: "Una llamada de 30 minutos para entender tus objetivos, limitaciones y plazos.",
        },
        {
          title: "Alcance y plan",
          text: "Un alcance por escrito, claro, con hitos, riesgos y una estimación, antes de empezar a trabajar.",
        },
        {
          title: "Desarrollo y revisión",
          text: "Trabajo en iteraciones cortas con actualizaciones frecuentes, para que veas el avance y puedas reorientar a tiempo.",
        },
        {
          title: "Lanzamiento y soporte",
          text: "Un lanzamiento cuidadoso, una entrega fácil de seguir y soporte después del lanzamiento.",
        },
      ],
      topics: "Temas",
    },
    webDev: {
      intro: "Sitios web, aplicaciones web y móviles rápidas, seguras y fáciles de escalar: desde una web corporativa enfocada hasta un producto multiplataforma completo.",
      deliverables: [
        "Un sitio o aplicación web responsive con React y backend en Django o Node",
        "Apps para iOS y Android desde una sola base de código React Native, listas para las tiendas",
        "Autenticación, pagos y suscripciones implementados de forma segura (Stripe, compras in-app)",
        "SEO, accesibilidad y rendimiento integrados desde la primera versión",
      ],
      goodFor: [
        "Fundadores que quieren convertir una idea o prototipo en un producto real",
        "Pequeñas empresas que necesitan una web profesional y rápida",
        "Equipos que necesitan más capacidad de desarrollo para una nueva función o app",
      ],
      faq: [
        {
          question: "¿Cuánto dura un proyecto típico?",
          answer: "Un sitio web enfocado suele llevar unas semanas. Una aplicación web típica lleva 2–3 meses desde la idea hasta el lanzamiento, según el alcance.",
        },
        {
          question: "¿Podéis trabajar con un código existente?",
          answer: "Sí. Empezamos con una breve revisión del código y la arquitectura actuales y luego acordamos qué mantener, mejorar o reconstruir.",
        },
        {
          question: "¿Desarrolláis tanto web como móvil?",
          answer: "Sí. Las aplicaciones web se hacen con React y las móviles con React Native, compartiendo el mismo backend y a menudo gran parte de la lógica.",
        },
      ],
    },
    security: {
      intro: "Pruebas de penetración, revisiones de seguridad y bastionado que encuentran los fallos antes que los atacantes, con soluciones claras que tu equipo puede aplicar.",
      deliverables: [
        "Pruebas de penetración de aplicaciones web basadas en el OWASP Top 10",
        "Revisión de seguridad del código, la autenticación y la configuración de la infraestructura",
        "Un informe priorizado con soluciones claras y prácticas",
        "Ayuda para aplicar las correcciones y nueva prueba posterior",
      ],
      goodFor: [
        "Productos a punto de lanzarse o que manejan datos sensibles",
        "Equipos que preparan un cuestionario o auditoría de seguridad de un cliente",
        "Empresas que quieren saber dónde están tras un incidente",
      ],
      faq: [
        {
          question: "¿Qué incluye una revisión de seguridad?",
          answer: "Pruebas de autenticación, control de acceso, gestión de entradas, sesiones y configuración según las guías de OWASP, además de revisar cómo se gestionan los secretos y los datos.",
        },
        {
          question: "¿Las pruebas afectarán a mi web en producción?",
          answer: "Las pruebas se acuerdan de antemano y se acotan para evitar interrupciones. Siempre que es posible se hacen en un entorno de staging.",
        },
        {
          question: "¿Solo informáis de los problemas o también los corregís?",
          answer: "Ambas cosas. Recibes un informe priorizado y podemos aplicar las correcciones o trabajar junto a tu equipo.",
        },
      ],
    },
    tools: {
      intro: "Herramientas a medida y automatizaciones que eliminan el trabajo repetitivo, conectan tus sistemas y devuelven tiempo a tu equipo.",
      deliverables: [
        "Herramientas internas y paneles adaptados a cómo trabaja tu equipo",
        "Scripts e integraciones que conectan los servicios que ya usas",
        "Flujos automatizados para informes, procesamiento de datos y despliegues",
        "Documentación para que tu equipo pueda usar y ajustar las herramientas",
      ],
      goodFor: [
        "Equipos que pierden horas cada semana en tareas manuales y repetitivas",
        "Empresas cuyas herramientas no se comunican entre sí",
        "Productos que necesitan un proceso de compilación y publicación fiable",
      ],
      faq: [
        {
          question: "¿Qué se puede automatizar?",
          answer: "La mayor parte del trabajo repetitivo con reglas claras: mover datos entre sistemas, generar informes, procesar archivos, notificaciones y despliegues.",
        },
        {
          question: "¿Tengo que sustituir mis herramientas actuales?",
          answer: "Normalmente no. La automatización funciona mejor sobre las herramientas que ya usas, conectándolas mediante sus API.",
        },
        {
          question: "¿Quién mantiene las herramientas después?",
          answer: "Recibes código documentado y legible que puedes mantener tú mismo, o podemos encargarnos dentro de un plan de mantenimiento.",
        },
      ],
    },
    maintenance: {
      intro: "Actualizaciones, monitorización y correcciones continuas que mantienen tu web o app estable, segura y al día, detectando problemas antes de que los noten tus usuarios.",
      deliverables: [
        "Actualizaciones periódicas de dependencias, frameworks y seguridad",
        "Monitorización de disponibilidad y errores con respuesta rápida",
        "Copias de seguridad y un plan de recuperación probado",
        "Pequeñas mejoras y correcciones a medida que cambian tus necesidades",
      ],
      goodFor: [
        "Empresas que dependen de su web o app cada día",
        "Productos lanzados por alguien que ya no está disponible",
        "Equipos que quieren centrarse en nuevas funciones, no en el mantenimiento",
      ],
      faq: [
        {
          question: "¿Qué incluye un plan de mantenimiento?",
          answer: "Actualizaciones y parches de seguridad periódicos, monitorización, copias de seguridad, soporte técnico y un tiempo fijo para pequeñas mejoras.",
        },
        {
          question: "¿Podéis mantener un proyecto que no habéis desarrollado?",
          answer: "Sí. Empezamos con una revisión para entender el proyecto y sus riesgos y luego nos encargamos de las actualizaciones y el soporte.",
        },
        {
          question: "¿Con qué rapidez respondéis a los problemas?",
          answer: "Los tiempos de respuesta se acuerdan en el plan. Como referencia, solemos responder en menos de 24 horas en días laborables, y antes en incidencias críticas.",
        },
      ],
    },
    performance: {
      intro: "Auditorías y correcciones específicas que hacen que tu web o app cargue más rápido y se sienta más fluida, para mejorar el posicionamiento y las conversiones.",
      deliverables: [
        "Una auditoría de rendimiento con Core Web Vitals y datos reales de usuarios",
        "Carga más rápida gracias a mejoras en imágenes, código y caché",
        "Optimización del backend y de las consultas a la base de datos donde importa",
        "Mediciones de antes y después para ver el impacto",
      ],
      goodFor: [
        "Webs con páginas lentas o malas puntuaciones en Core Web Vitals",
        "Tiendas y landing pages donde la velocidad influye en las ventas",
        "Aplicaciones que se han vuelto lentas al crecer",
      ],
      faq: [
        {
          question: "¿Por qué importa la velocidad de la página?",
          answer: "Las páginas rápidas retienen visitantes, convierten mejor y posicionan mejor: Google usa los Core Web Vitals como señal de posicionamiento.",
        },
        {
          question: "¿Cómo medís la mejora?",
          answer: "Medimos antes y después con herramientas de laboratorio y datos reales de usuarios, y compartimos los resultados en un breve informe.",
        },
        {
          question: "¿Hay que rehacer mi web?",
          answer: "Rara vez. La mayoría de las mejoras vienen de cambios concretos en imágenes, carga de código, caché y consultas lentas.",
        },
      ],
    },
    consulting: {
      intro: "Asesoramiento claro e independiente sobre arquitectura, tecnología y seguridad, para tomar las decisiones importantes pronto, cuando cambiarlas aún es barato.",
      deliverables: [
        "Elección de arquitectura y tecnología para un nuevo producto",
        "Revisión de un sistema existente con un plan priorizado",
        "Orientación sobre seguridad y escalabilidad antes del lanzamiento",
        "Una segunda opinión sobre propuestas, presupuestos y proveedores",
      ],
      goodFor: [
        "Fundadores no técnicos que necesitan un socio técnico de confianza",
        "Equipos ante una gran decisión: reescribir, migrar o escalar",
        "Empresas que evalúan la propuesta o el presupuesto de una agencia",
      ],
      faq: [
        {
          question: "¿Cómo funciona una consultoría?",
          answer: "Suele empezar con una llamada y una revisión de tu situación, seguida de una recomendación por escrito y, si es útil, sesiones de seguimiento.",
        },
        {
          question: "¿Podéis ayudarme a elegir el stack tecnológico?",
          answer: "Sí. Recomendamos un stack según tus objetivos, equipo, presupuesto y plazos, no según las modas.",
        },
        {
          question: "¿La consultoría puede continuar con el desarrollo?",
          answer: "Sí. Muchos proyectos empiezan con consultoría y siguen con el desarrollo, pero eres libre de llevar el plan a cualquier equipo.",
        },
      ],
      seeAlso: "¿Quieres formar a tu equipo en una nueva tecnología o en programación segura?",
    },
    mentorship: {
      intro: "Mentoría personal, individual o en grupos pequeños, para quienes empiezan en la informática, la programación o la ciberseguridad, y para profesionales que quieren dominar una tecnología concreta.",
      deliverables: [
        "Sesiones individuales o en grupo de 60–90 minutos, online o presenciales",
        "Un plan de aprendizaje personal, a corto o largo plazo, basado en tus objetivos",
        "Ejercicios prácticos y proyectos reales, no solo teoría",
        "Feedback sincero sobre tu código, tus proyectos y tus próximos pasos profesionales",
      ],
      goodFor: [
        "Principiantes que dan sus primeros pasos en la informática y la programación",
        "Personas que cambian de carrera hacia el desarrollo de software o la ciberseguridad",
        "Profesionales que quieren profundizar en una tecnología concreta",
        "Entusiastas de la tecnología que buscan una guía estructurada y personal",
      ],
      topics: [
        {
          title: "Fundamentos de informática",
          text: "Cómo funcionan los ordenadores, las redes, internet y los sistemas operativos, y las herramientas que usa todo profesional IT.",
        },
        {
          title: "Fundamentos de programación e ingeniería de software",
          text: "Resolución de problemas, código limpio, control de versiones con Git, pruebas y cómo se construye software real.",
        },
        {
          title: "Lenguajes de programación",
          text: "Aprende un lenguaje nuevo o profundiza en el que usas, desde los primeros pasos hasta un código limpio y profesional.",
        },
        {
          title: "Frameworks web y móviles",
          text: "Frameworks modernos como React, React Native y Django, aprendidos construyendo proyectos reales.",
        },
        {
          title: "Ciberseguridad",
          text: "Fundamentos de seguridad, vulnerabilidades comunes, programación segura e introducción a las pruebas de penetración.",
        },
      ],
      process: [
        {
          title: "Llamada inicial gratuita",
          text: "Una llamada de 30 minutos sobre tu experiencia, tus objetivos y el formato que mejor te encaja.",
        },
        {
          title: "Tu plan de aprendizaje",
          text: "Un plan a corto o largo plazo basado en dónde estás ahora y adónde quieres llegar.",
        },
        {
          title: "Sesiones",
          text: "Sesiones periódicas de 60–90 minutos, individuales o en grupo, online o presenciales.",
        },
        {
          title: "Práctica y feedback",
          text: "Ejercicios y proyectos entre sesiones, con feedback y ajustes a medida que avanzas.",
        },
      ],
      faq: [
        {
          question: "¿Necesito experiencia previa?",
          answer: "No. La mentoría se planifica según tu punto de partida, desde principiante absoluto hasta profesional con experiencia.",
        },
        {
          question: "¿Las sesiones son online o presenciales?",
          answer: "Ambas opciones son posibles. Normalmente las sesiones son online; las presenciales se acuerdan en cada caso.",
        },
        {
          question: "¿En qué idiomas son las sesiones?",
          answer: "En inglés o en griego. El serbio es posible bajo petición.",
        },
        {
          question: "¿Cuánto dura la mentoría?",
          answer: "Depende de tus objetivos. Algunas personas necesitan unas pocas sesiones concretas y otras siguen un plan a largo plazo durante varios meses. La frecuencia, la duración y las condiciones se acuerdan tras la llamada inicial.",
        },
      ],
      closingTitle: "¿Listo para empezar a aprender?",
      closingText: "Reserva una llamada inicial gratuita de 30 minutos. Hablaremos de dónde estás ahora, adónde quieres llegar y la mejor forma de conseguirlo.",
    },
  },
  thankYou: {
    title: "¡Gracias! Tu mensaje está en camino.",
    text: "Respondemos en menos de 24 horas en días laborables, a la dirección de email que indicaste.",
  }
};

export default { translation };
