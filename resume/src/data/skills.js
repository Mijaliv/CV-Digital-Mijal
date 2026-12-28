import React from 'react';
import {
  FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaNodeJs,
  FaGitAlt, FaDocker, FaDatabase, FaCode, FaCheckCircle, FaClipboardCheck, FaBug, FaGithub,
  FaChartLine, FaChartBar, FaSearch, FaExchangeAlt, FaTachometerAlt, FaFileAlt, FaComments,
  FaHeadset, FaNetworkWired, FaCashRegister, FaFileExcel, FaStream, FaRobot,
  FaVideo, FaFilm, FaPenNib, FaHashtag,
} from 'react-icons/fa';
import {
  SiDotnet, SiSqlite, SiMysql, SiPostgresql, SiExpress, SiSelenium, SiSwagger, SiOdoo,
  SiJira, SiPandas, SiNumpy, SiScikitlearn, SiJupyter, SiGooglecolab, SiGooglegemini,
  SiFigma, SiSketch, SiMiro, SiAdobephotoshop, SiAdobeillustrator, SiPostman, SiTrello,
  SiApachekafka, SiLinux, SiGoogle, SiGooglesheets, SiClaude, SiGithubcopilot, SiFirebase,
  SiCanva, SiAdobepremierepro, SiAdobeaftereffects, SiHootsuite,
} from 'react-icons/si';

// category keys match the filter labels defined in src/i18n/es.js and en.js (skills.categories)
// name is a plain string, or { es, en } when the label needs translation
const skillsData = [
  // Tráfico & APIs
  { name: { es: 'Monitoreo de Tráfico', en: 'Traffic Monitoring' }, icon: <FaChartLine />, category: 'routing' },
  { name: { es: 'Detección de Anomalías', en: 'Anomaly Detection' }, icon: <FaSearch />, category: 'routing' },
  { name: { es: 'APIs REST', en: 'REST APIs' }, icon: <FaExchangeAlt />, category: 'routing' },
  { name: 'Postman', icon: <SiPostman />, category: 'routing' },
  { name: 'Swagger', icon: <SiSwagger />, category: 'routing' },
  { name: { es: 'Pruebas de Performance', en: 'Performance Testing' }, icon: <FaTachometerAlt />, category: 'routing' },
  { name: { es: 'Análisis de Logs', en: 'Log Analysis' }, icon: <FaFileAlt />, category: 'routing' },
  { name: { es: 'Omnicanalidad (SMS, WhatsApp Business, Email)', en: 'Omnichannel (SMS, WhatsApp Business, Email)' }, icon: <FaComments />, category: 'routing' },
  { name: { es: 'Kafka / RabbitMQ (nociones)', en: 'Kafka / RabbitMQ (basics)' }, icon: <SiApachekafka />, category: 'routing' },

  // Help Desk & Sistemas
  { name: { es: 'Soporte Nivel 1', en: 'Level 1 Support' }, icon: <FaHeadset />, category: 'support' },
  { name: { es: 'Jira (gestión de incidentes)', en: 'Jira (incident management)' }, icon: <SiJira />, category: 'support' },
  { name: { es: 'Linux (CLI, bash básico)', en: 'Linux (CLI, basic bash)' }, icon: <SiLinux />, category: 'support' },
  { name: { es: 'Redes (TCP/IP, DNS, VPN)', en: 'Networking (TCP/IP, DNS, VPN)' }, icon: <FaNetworkWired />, category: 'support' },
  { name: { es: 'Sistemas ERP', en: 'ERP Systems' }, icon: <FaCashRegister />, category: 'support' },
  { name: 'Odoo', icon: <SiOdoo />, category: 'support' },
  { name: 'Docker', icon: <FaDocker />, category: 'support' },
  { name: 'Git', icon: <FaGitAlt />, category: 'support' },
  { name: 'GitHub', icon: <FaGithub />, category: 'support' },
  { name: 'Google Workspace', icon: <SiGoogle />, category: 'support' },
  { name: 'Trello', icon: <SiTrello />, category: 'support' },

  // Datos, BI & IA
  { name: 'Power BI', icon: <FaChartBar />, category: 'data' },
  { name: { es: 'Excel Avanzado', en: 'Advanced Excel' }, icon: <FaFileExcel />, category: 'data' },
  { name: { es: 'Google Sheets Avanzado', en: 'Advanced Google Sheets' }, icon: <SiGooglesheets />, category: 'data' },
  { name: 'SQL Server', icon: <FaDatabase />, category: 'data' },
  { name: 'MySQL', icon: <SiMysql />, category: 'data' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, category: 'data' },
  { name: 'Python', icon: <FaPython />, category: 'data' },
  { name: 'Pandas', icon: <SiPandas />, category: 'data' },
  { name: 'NumPy', icon: <SiNumpy />, category: 'data' },
  { name: 'ETL/ELT (Kedro)', icon: <FaStream />, category: 'data' },
  { name: 'Web Scraping', icon: <FaCode />, category: 'data' },
  { name: 'Scikit-learn', icon: <SiScikitlearn />, category: 'data' },
  { name: 'Jupyter', icon: <SiJupyter />, category: 'data' },
  { name: 'Google Colab', icon: <SiGooglecolab />, category: 'data' },
  { name: 'Claude', icon: <SiClaude />, category: 'data' },
  { name: 'Gemini', icon: <SiGooglegemini />, category: 'data' },
  { name: 'Prompt Engineering & LLMs', icon: <FaRobot />, category: 'data' },

  // QA & Testing
  { name: { es: 'Testing Manual', en: 'Manual Testing' }, icon: <FaCheckCircle />, category: 'qa' },
  { name: { es: 'Casos de Prueba', en: 'Test Cases' }, icon: <FaClipboardCheck />, category: 'qa' },
  { name: { es: 'Reporte de Bugs', en: 'Bug Reporting' }, icon: <FaBug />, category: 'qa' },
  { name: 'Selenium', icon: <SiSelenium />, category: 'qa' },

  // Desarrollo
  { name: 'C#', icon: <FaCode />, category: 'fullstack' },
  { name: '.NET', icon: <SiDotnet />, category: 'fullstack' },
  { name: 'JavaScript', icon: <FaJs />, category: 'fullstack' },
  { name: 'React.js', icon: <FaReact />, category: 'fullstack' },
  { name: 'Node.js', icon: <FaNodeJs />, category: 'fullstack' },
  { name: 'Express.js', icon: <SiExpress />, category: 'fullstack' },
  { name: 'HTML5', icon: <FaHtml5 />, category: 'fullstack' },
  { name: 'CSS3', icon: <FaCss3Alt />, category: 'fullstack' },
  { name: 'Bootstrap', icon: <FaBootstrap />, category: 'fullstack' },
  { name: 'SQLite', icon: <SiSqlite />, category: 'fullstack' },
  { name: { es: 'Firebase (nociones)', en: 'Firebase (basics)' }, icon: <SiFirebase />, category: 'fullstack' },
  { name: 'Visual Studio / VS Code', icon: <FaCode />, category: 'fullstack' },
  { name: 'Copilot & Cursor', icon: <SiGithubcopilot />, category: 'fullstack' },

  // UX/UI
  { name: 'Figma', icon: <SiFigma />, category: 'uxui' },
  { name: 'Sketch', icon: <SiSketch />, category: 'uxui' },
  { name: 'Miro', icon: <SiMiro />, category: 'uxui' },
  { name: 'Photoshop', icon: <SiAdobephotoshop />, category: 'uxui' },
  { name: 'Illustrator', icon: <SiAdobeillustrator />, category: 'uxui' },

  // Contenido & Video
  { name: { es: 'Redes Sociales & Métricas', en: 'Social Media & Metrics' }, icon: <FaHashtag />, category: 'content' },
  { name: 'Copywriting', icon: <FaPenNib />, category: 'content' },
  { name: 'Hootsuite', icon: <SiHootsuite />, category: 'content' },
  { name: 'Canva', icon: <SiCanva />, category: 'content' },
  { name: 'CapCut', icon: <FaVideo />, category: 'content' },
  { name: 'Premiere Pro', icon: <SiAdobepremierepro />, category: 'content' },
  { name: 'After Effects', icon: <SiAdobeaftereffects />, category: 'content' },
  { name: 'Final Cut Pro', icon: <FaFilm />, category: 'content' },
];

export default skillsData;
