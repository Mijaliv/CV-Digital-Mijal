const es = {
  nav: {
    about: 'Resumen',
    experience: 'Experiencia',
    skills: 'Habilidades',
    portfolio: 'Portfolio',
    contact: 'Contacto',
  },
  about: {
    title: 'Resumen Profesional',
    roles: ['Routing Analyst', 'Help Desk · Soporte Nivel 1', 'Analista de Datos & BI', 'QA & APIs', 'Contenido Digital'],
    summary:
      'Técnica Superior en Desarrollo de Software con base en Economía y Administración, orientada a Routing Analyst, Help Desk (Soporte Nivel 1) y Análisis de Datos. Tengo experiencia práctica en testing y performance de APIs REST (Postman, Swagger), detección de anomalías con SQL Server y Python, análisis de logs, gestión de incidentes en Jira y tableros de KPIs en Power BI y Excel/Google Sheets avanzado. Aplico IA (Claude, Gemini) para automatizar procesos y agilizar diagnósticos. Trabajo con autonomía, acompaño a los usuarios en la adopción de herramientas y sumo experiencia en comunicación digital y producción audiovisual para explicar con claridad lo técnico.',
  },
  contact: {
    title: 'Información de Contacto',
    location: 'Córdoba Capital, Argentina',
    availability: 'Disponibilidad inmediata: presencial en Córdoba Capital o remota',
  },
  experience: {
    title: 'Experiencia Laboral',
    items: [
      {
        align: 'left',
        title: 'Analista de Datos, Automatización & Comunicación Digital (Voluntariado)',
        company: 'CoderDojo, Córdoba, Argentina | 06/2024 – Presente',
        bullets: [
          'BI y KPIs: flujos automatizados de recopilación de datos (Google Forms/Sheets) conectados a tableros en Power BI para monitorear indicadores de gestión y detectar mejoras.',
          'Automatización: scripts en Python (Pandas, BeautifulSoup, Selenium) para extraer, limpiar y estructurar datos de múltiples fuentes.',
          'IA aplicada y soporte a usuarios: prompts y flujos asistidos con Claude y Gemini para análisis, documentación técnica y resolución de incidencias, con capacitación a los equipos.',
          'Infraestructura: administración básica de estaciones Linux y conectividad de red.',
          'Mentoría: talleres de programación y hardware (Scratch, MicroBIT, desarrollo Web y Móvil) para niños y adolescentes.',
          'Comunicación digital: planificación y redacción para Instagram, TikTok y LinkedIn, filmación y edición de videos, diseño de piezas (Canva, CapCut, Figma) y seguimiento de métricas de alcance y engagement.',
        ],
      },
      {
        align: 'right',
        title: 'IT Analyst, QA de APIs & Datos (Práctica Profesional)',
        company: 'Fabricarg, Córdoba, Argentina | 09/2024 – 11/2024',
        bullets: [
          'Pruebas de funcionamiento y performance de APIs RESTful con Postman y Swagger, validando tiempos de respuesta, payloads y continuidad del servicio.',
          'Detección de anomalías y diagnóstico de causa raíz mediante consultas complejas en SQL Server, auditorías de integridad de datos y análisis de logs del servidor.',
          'Gestión de incidentes en Jira: registro, seguimiento y coordinación de la resolución bajo metodologías ágiles.',
          'Desarrollo de componentes backend en C# .NET, relevamiento de requerimientos (SRS, casos de uso) y propuestas de rediseño en Figma.',
          'Trabajo remoto en entornos seguros (VPN) con Docker y Git/GitHub.',
        ],
      },
      {
        align: 'left',
        title: 'Prácticas Independientes & Proyecto Integrador',
        company: 'Autodidacta | 2022 – 2024',
        bullets: [
          'Automatización de procesos y web scraping con Selenium y BeautifulSoup; manejo de bases de datos SQL Server, MySQL y SQLite.',
          "Proyecto final de carrera (6 meses, 2024): blog 'RootNetwork' full-stack con .NET, Entity Framework, React y MySQL.",
        ],
      },
      {
        align: 'right',
        title: 'Soporte Nivel 1, Administración & Control de Costos',
        company: 'Local Kleu (Comercio Minorista), Córdoba, Argentina | 01/2019 – 03/2022',
        bullets: [
          'Soporte Nivel 1: resolución de incidencias de primer nivel en software, hardware y conectividad.',
          'Atención omnicanal a clientes y proveedores: presencial, telefónica, WhatsApp Business y correo electrónico.',
          'Control de costos y proveedores: actualización de costos, análisis de variaciones de precios y coordinación de pedidos.',
          'Operación de un sistema ERP comercial: ventas, stock, facturación, notas de crédito/débito y cuentas corrientes.',
          'Gestión y conciliación de caja diaria, con cobros por Posnet, transferencias y QR.',
        ],
      },
    ],
  },
  education: {
    title: 'Formación Académica',
    items: [
      {
        degree: 'Técnica Superior en Desarrollo de Software',
        institution: 'Instituto Técnico Superior Córdoba (ITSC), Córdoba, Argentina | 03/2022 – 07/2025',
        bullets: [
          'Bases de datos relacionales: modelado, normalización y SQL avanzado.',
          'Redes (TCP/IP, DNS, subredes, Ethernet) y sistemas operativos Unix/Linux.',
          'QA/testing, desarrollo de APIs (Node.js/Express y .NET/C#) y automatizaciones con Python y Selenium.',
          'Análisis, modelado y diseño de sistemas, arquitecturas y patrones de diseño de software.',
        ],
      },
      {
        degree: 'Bachiller en Economía y Administración',
        institution: 'I.P.E.T.Y.M. 246 Dr. Amadeo Sabattini, Córdoba, Argentina | 2011 – 2017',
        bullets: [],
      },
    ],
    certificationsTitle: 'Certificaciones y Cursos',
    certifications: [
      { name: 'Machine Learning Pipelines (KeyLab)', detail: 'Flujos ETL/ELT automatizados con Kedro, Python y Jupyter Notebooks.' },
      { name: 'Design Sprint (Google Grow)', detail: 'Análisis estructurado de problemas, prototipado rápido y validación con usuarios.' },
      { name: 'Design Thinking (Futura Camp - MET)', detail: 'Relevamiento de necesidades y resolución creativa de problemas.' },
      { name: 'Diseño Web y Programación (Agencia Conectividad Córdoba)', detail: 'Estructuración estética y funcional de proyectos digitales.' },
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', detail: 'Nativo' },
      { name: 'Inglés', detail: 'B2 (Intermedio-Alto)' },
    ],
  },
  skills: {
    title: 'Habilidades Técnicas',
    filterAll: 'Todas',
    categories: {
      routing: 'Tráfico & APIs',
      support: 'Help Desk & Sistemas',
      data: 'Datos, BI & IA',
      qa: 'QA & Testing',
      fullstack: 'Desarrollo',
      uxui: 'UX/UI',
      content: 'Contenido & Video',
    },
  },
  portfolio: {
    title: 'Portfolio',
    filterAll: 'Todos',
    items: [
      {
        id: 'fintech-gamificada',
        title: 'Fintech Gamificada | Rediseño UX/UI End-to-End',
        description:
          'Caso de estudio de UX/UI: rediseño integral de una app de billetera virtual e inversión (cripto y bolsa) para Generación Z. Incluye investigación (User Persona y User Journey Map con puntos de dolor identificados), wireframes de baja fidelidad, interfaz de alta fidelidad en dark mode con gráficos de gradiente neón, Design System completo y un prototipo con micro-interacciones reales (toggle de saldo, confirmación de transferencia).',
        date: 'Agosto, 2026',
      },
      {
        id: 'chopchop-huellitas',
        title: 'ChopChop Huellitas | Portafolio de QA & Test Automation',
        description:
          'Proyecto de portafolio de QA: documentación completa bajo estándar Agile/IEEE 829 (Test Plan, matriz de 16 casos de prueba con Partición de Equivalencia y BVA, reportes de bugs y organización en Jira) más un framework de automatización E2E real con Playwright, TypeScript y Page Object Model. Incluye una mini aplicación de referencia para que los 28 tests (14 casos × 2 navegadores) corran de verdad en cada push, con CI en GitHub Actions.',
        date: 'Agosto, 2026',
      },
      {
        id: 'catalogo-empresas',
        title: 'Catálogo de Empresas | Provincia de Córdoba',
        description:
          'Herramienta web independiente que centraliza la búsqueda de empleo en Córdoba, Argentina. Cataloga cerca de 18.000 empresas registradas en los programas provinciales de empleo (Empleo +26, PPP, PIL Turismo), con filtros por rubro, puesto y localidad, y copiado masivo de emails para postulaciones. Los datos se extraen y procesan con Python (Playwright y Pandas) y se integran en una interfaz HTML/JavaScript.',
        date: 'Agosto, 2026',
      },
      {
        id: 'rootnetwork',
        title: 'RootNetwork: Blog para Aficionados a las Plantas',
        description:
          'Proyecto final de carrera (6 meses, 2024). Blog completo para entusiastas de la flora, con interfaces para usuarios y gestión de publicaciones. Arquitectura full-stack con .NET y Entity Framework en el backend, React en el frontend y MySQL como base de datos.',
        date: 'Mayo - Diciembre, 2024',
      },
      {
        id: 'scraping',
        title: 'Análisis de Mercado Laboral con Python',
        description:
          'Herramienta de web scraping en Python con BeautifulSoup para extraer y analizar ofertas laborales de CompuTrabajo: roles, salarios y tecnologías requeridas, para detectar tendencias del mercado TI.',
        date: 'Septiembre - Noviembre, 2024',
      },
      {
        id: 'management',
        title: 'Sistema de Gestión de Personal y Oficinas',
        description:
          'Aplicación full-stack para administrar empleados y oficinas, con Node.js y Express. CRUD completo para ambas entidades y renderizado dinámico de vistas con EJS.',
        date: 'Septiembre - Diciembre, 2023',
      },
      {
        id: 'gifsearch',
        title: 'Buscador de Gifs',
        description: 'Aplicación web para buscar gifs, construida para la materia de Práctica Profesionalizante I.',
        date: 'Mayo, 2023 (2 semanas)',
      },
      {
        id: 'calculator',
        title: 'Calculadora',
        description: 'Calculadora funcional con un diseño limpio y moderno, hecha con tecnologías web estándar.',
        date: 'Abril, 2023 (1 mes)',
      },
    ],
  },
  footer: {
    rights: 'Todos los derechos reservados.',
  },
};

export default es;
