const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    portfolio: 'Portfolio',
    contact: 'Contact',
  },
  about: {
    title: 'Professional Summary',
    roles: ['Routing Analyst', 'Help Desk · Level 1 Support', 'Data & BI Analyst', 'QA & APIs', 'Digital Content'],
    summary:
      'Software Development Technician with a background in Economics and Administration, focused on Routing Analyst, Help Desk (Level 1 Support) and Data Analysis roles. I have hands-on experience in REST API functional and performance testing (Postman, Swagger), anomaly detection with SQL Server and Python, log analysis, incident management in Jira, and KPI dashboards in Power BI and advanced Excel/Google Sheets. I apply AI (Claude, Gemini) to automate processes and speed up diagnosis. I work autonomously, support users as they adopt new tools, and bring experience in digital communication and video production that helps me explain technical topics clearly.',
  },
  contact: {
    title: 'Contact Information',
    location: 'Córdoba City, Argentina',
    availability: 'Available immediately: on-site in Córdoba City or remote',
  },
  experience: {
    title: 'Work Experience',
    items: [
      {
        align: 'left',
        title: 'Data Analyst, Automation & Digital Communication (Volunteer)',
        company: 'CoderDojo, Córdoba, Argentina | 06/2024 – Present',
        bullets: [
          'BI and KPIs: automated data collection flows (Google Forms/Sheets) connected to Power BI dashboards to monitor management indicators and spot improvements.',
          'Automation: Python scripts (Pandas, BeautifulSoup, Selenium) to extract, clean and structure data from multiple sources.',
          'Applied AI and user support: prompts and assisted workflows with Claude and Gemini for analysis, technical documentation and issue resolution, plus training for the teams.',
          'Infrastructure: basic administration of Linux workstations and network connectivity.',
          'Mentoring: programming and hardware workshops (Scratch, MicroBIT, Web and Mobile development) for children and teenagers.',
          'Digital communication: planning and copywriting for Instagram, TikTok and LinkedIn, video shooting and editing, graphic design (Canva, CapCut, Figma), and tracking of reach and engagement metrics.',
        ],
      },
      {
        align: 'right',
        title: 'IT Analyst, API QA & Data (Professional Internship)',
        company: 'Fabricarg, Córdoba, Argentina | 09/2024 – 11/2024',
        bullets: [
          'Functional and performance testing of RESTful APIs with Postman and Swagger, validating response times, payloads and service continuity.',
          'Anomaly detection and root cause diagnosis through complex SQL Server queries, data integrity audits and server log analysis.',
          'Incident management in Jira: logging, tracking and coordinating resolution under agile methodologies.',
          'Backend component development in C# .NET, requirements gathering (SRS, use cases) and redesign proposals in Figma.',
          'Remote work in secure environments (VPN) with Docker and Git/GitHub.',
        ],
      },
      {
        align: 'left',
        title: 'Independent Practice & Capstone Project',
        company: 'Self-taught | 2022 – 2024',
        bullets: [
          'Process automation and web scraping with Selenium and BeautifulSoup; worked with SQL Server, MySQL and SQLite databases.',
          "6-month capstone project (2024): full-stack 'RootNetwork' blog built with .NET, Entity Framework, React and MySQL.",
        ],
      },
      {
        align: 'right',
        title: 'Level 1 Support, Administration & Cost Control',
        company: 'Local Kleu (Retail), Córdoba, Argentina | 01/2019 – 03/2022',
        bullets: [
          'Level 1 support: resolved first-line software, hardware and connectivity issues.',
          'Omnichannel service for customers and suppliers: in person, by phone, WhatsApp Business and email.',
          'Cost and supplier control: cost updates, price variation analysis and order coordination.',
          'Operated a commercial ERP system: sales, stock, invoicing, credit/debit notes and accounts receivable.',
          'Daily cash management and reconciliation, with payments via card terminal, transfers and QR.',
        ],
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        degree: 'Software Development Technician Degree',
        institution: 'Instituto Técnico Superior Córdoba (ITSC), Córdoba, Argentina | 03/2022 – 07/2025',
        bullets: [
          'Relational databases: modeling, normalization and advanced SQL.',
          'Networking (TCP/IP, DNS, subnets, Ethernet) and Unix/Linux operating systems.',
          'QA/testing, API development (Node.js/Express and .NET/C#) and automation with Python and Selenium.',
          'Systems analysis, modeling and design, software architectures and design patterns.',
        ],
      },
      {
        degree: 'High School Diploma in Economics & Administration',
        institution: 'I.P.E.T.Y.M. 246 Dr. Amadeo Sabattini, Córdoba, Argentina | 2011 – 2017',
        bullets: [],
      },
    ],
    certificationsTitle: 'Certifications & Courses',
    certifications: [
      { name: 'Machine Learning Pipelines (KeyLab)', detail: 'Automated ETL/ELT flows with Kedro, Python and Jupyter Notebooks.' },
      { name: 'Design Sprint (Google Grow)', detail: 'Structured problem analysis, rapid prototyping and user validation.' },
      { name: 'Design Thinking (Futura Camp - MET)', detail: 'Needs assessment and creative problem solving.' },
      { name: 'Web Design & Programming (Agencia Conectividad Córdoba)', detail: 'Visual and functional structuring of digital projects.' },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', detail: 'Native' },
      { name: 'English', detail: 'B2 (Upper-Intermediate)' },
    ],
  },
  skills: {
    title: 'Technical Skills',
    filterAll: 'All',
    categories: {
      routing: 'Traffic & APIs',
      support: 'Help Desk & Systems',
      data: 'Data, BI & AI',
      qa: 'QA & Testing',
      fullstack: 'Development',
      uxui: 'UX/UI',
      content: 'Content & Video',
    },
  },
  portfolio: {
    title: 'Portfolio',
    filterAll: 'All',
    items: [
      {
        id: 'fintech-gamificada',
        title: 'Fintech Gamificada | End-to-End UX/UI Redesign',
        description:
          "A UX/UI case study: full redesign of a digital wallet and investing app (crypto and stocks) for Gen Z. Includes research (a User Persona and User Journey Map with identified pain points), low-fidelity wireframes, a dark-mode high-fidelity UI with neon gradient charts, a complete Design System, and a prototype with real micro-interactions (balance toggle, transfer confirmation).",
        date: 'August, 2026',
      },
      {
        id: 'chopchop-huellitas',
        title: 'ChopChop Huellitas | QA & Test Automation Portfolio',
        description:
          'A QA portfolio project: full documentation under the Agile/IEEE 829 standard (Test Plan, a 16-case test matrix using Equivalence Partitioning and BVA, bug reports and Jira setup) plus a real E2E automation framework with Playwright, TypeScript and Page Object Model. Includes a reference mock app so the 28 tests (14 cases × 2 browsers) actually run on every push, with CI on GitHub Actions.',
        date: 'August, 2026',
      },
      {
        id: 'catalogo-empresas',
        title: 'Company Catalog | Córdoba Province',
        description:
          'An independent web tool that centralizes the job search in Córdoba, Argentina. It catalogs nearly 18,000 companies registered in the province\'s employment programs (Empleo +26, PPP, PIL Turismo), with filters by industry, position and location, plus bulk email copying for job applications. Data is extracted and processed with Python (Playwright and Pandas) and embedded into an HTML/JavaScript interface.',
        date: 'August, 2026',
      },
      {
        id: 'rootnetwork',
        title: 'RootNetwork: Blog for Plant Enthusiasts',
        description:
          '6-month capstone project (2024). A complete blog for plant enthusiasts, with user-facing interfaces and publication management. Full-stack architecture with .NET and Entity Framework on the backend, React on the frontend and MySQL as the database.',
        date: 'May - December, 2024',
      },
      {
        id: 'scraping',
        title: 'Job Market Analysis with Python',
        description:
          'Python web scraping tool built with BeautifulSoup to extract and analyze job postings from CompuTrabajo: roles, salaries and required technologies, to surface IT market trends.',
        date: 'September - November, 2024',
      },
      {
        id: 'management',
        title: 'Staff & Office Management System',
        description:
          'Full-stack application to manage employees and offices, built with Node.js and Express. Full CRUD for both entities and dynamic view rendering with EJS.',
        date: 'September - December, 2023',
      },
      {
        id: 'gifsearch',
        title: 'Gif Search App',
        description: 'A web app to search gifs, built for the Professional Practice I course.',
        date: 'May, 2023 (2 weeks)',
      },
      {
        id: 'calculator',
        title: 'Calculator',
        description: 'A functional calculator with a clean, modern design, built with standard web technologies.',
        date: 'April, 2023 (1 month)',
      },
    ],
  },
  footer: {
    rights: 'All rights reserved.',
  },
};

export default en;
