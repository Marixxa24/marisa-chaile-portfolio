// Fuente única de proyectos: la usan el inicio y la página Proyectos.
// Los que tienen featured: true salen en la portada, en este mismo orden.
export const PROJECTS = [
  {
    name: "Fut Rioja",
    featured: true,
    // TODO: completar (mientras estén vacíos no se muestran)
    problem: "",
    role: "",
    challenge: "",
    category: "fullstack",
    badge: "MVP en producción",
    demo: "https://fut-rioja.com.ar/",
    code: null,
    description:
      "Plataforma deportiva de La Rioja para turnos de fútbol y pádel, torneos y equipos. El jugador elige día y hora y paga online el total o una seña con Mercado Pago.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Socket.io",
      "Tailwind CSS",
      "Cloudinary",
      "Mercado Pago",
      "Leaflet / OpenStreetMap",
    ],
    features: [
      "Turnos de fútbol (5, 7 y más) y pádel",
      "Pago total o seña con Mercado Pago, directo a la cuenta del complejo",
      "Reservas sin crear cuenta: nombre y teléfono",
      "Autenticación JWT con 4 roles (Jugador, Dueño de Cancha, Organizador de Torneos y Administrador)",
      "Reservas de canchas en tiempo real con notificaciones dinámicas mediante Socket.io",
      "Generación automática de fixtures, partidos y tablas de posiciones para torneos",
      "Paneles de control (Dashboards) adaptados y diferenciados según el rol del usuario",
      "Subida y gestión multimedia (fotos de perfiles/equipos y videos de canchas) con Cloudinary",
      "Geolocalización e integración interactiva de mapas utilizando Leaflet y OpenStreetMap",
      "Sistema de invitaciones rápidas para unirse a equipos mediante enlaces compartibles",
    ],
    img: "/assets/homee.jpeg",
  },
{
  name: "NorAl",
    featured: true,
    // TODO: completar (mientras estén vacíos no se muestran)
    problem: "",
    role: "",
    challenge: "",
  category: "fullstack",
  badge: "Full Stack · SaaS de gestión",
  demo: null,
  code: null,
  description:
    "Sistema de gestión para comercios de servicios: agenda de turnos, clientes, profesionales, control de stock, gastos y reportes, con reservas online y chatbot para clientes.",
  tech: ["React", "TypeScript", "Node.js", "Express", "tRPC", "MySQL", "Drizzle ORM", "Tailwind CSS", "Docker", "Vitest"],
  // Capturas y video demo: poner los archivos en public/assets/noral/ y listar las rutas
  // Ej.: screenshots: ["/assets/noral/agenda.webp"], video: "/assets/noral/demo.mp4"
  showMedia: true,
  screenshots: [],
  video: null,
  features: [
    "Agenda de turnos con estados, horarios por profesional y recuperación de cancelaciones",
    "Reservas online con enlace público mobile-first y chatbot guiado para clientes",
    "Control de stock con ingresos, egresos e historial de movimientos",
    "Reportes de ingresos, gastos y ganancia operativa, con soporte de 20 monedas latinoamericanas",
    "Pruebas automatizadas de seguridad, autenticación y recuperación de contraseña",
  ],
},
{
  name: "Smart Agenda AI",
    featured: true,
    // TODO: completar (mientras estén vacíos no se muestran)
    problem: "",
    role: "",
    challenge: "",
  category: "fullstack",
  badge: "MERN + Google Gemini",
  demo: "https://smart-agenda-ai.vercel.app/",
  code: "https://github.com/Marixxa24/smart-agenda-ai",
  description:
    "Agenda inteligente que clasifica tus tareas automáticamente con IA. Solo escribís la tarea y Gemini analiza el texto y la categoriza en estudio, trabajo, salud o personal — sin que tengas que elegir nada.",
  tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Google Gemini AI", "Axios"],
  features: [
    "Clasificación automática de tareas con Google Gemini 3 Flash Preview",
    "El backend procesa, clasifica y persiste la tarea estructurada en MongoDB",
    "Interfaz SPA simple: solo escribís y la IA hace el resto",
    "Servicio de IA encapsulado en el backend (el frontend no toca la API key)",
    "En desarrollo: autenticación con Google OAuth 2.0 para agenda privada por usuario",
  ],
  img: "https://github.com/user-attachments/assets/57170496-a355-4b11-acf8-0276b21a4f03",
},
{
  name: "Automatización QA",
    featured: true,
    // TODO: completar (mientras estén vacíos no se muestran)
    problem: "",
    role: "",
    challenge: "",
  category: "qa",
  badge: "QA Testing",
  demo: null,
  code: "https://github.com/Marixxa24/proyecto-final-automation-testing-marisa-chaile",
  preDelivery: "https://github.com/Marixxa24/pre-entrega-automatizacion-qa",
  description:
    "Framework de pruebas automatizadas en Python: interfaz (UI) sobre SauceDemo y API REST sobre JSONPlaceholder. Trabajo final del curso Automatización QA de Talento Tech.",
  tech: ["Python", "Selenium", "Pytest", "Requests", "GitHub Actions"],
  features: [
    "Pruebas de UI y de API con Page Object Model",
    "Datos de prueba leídos desde archivos CSV y JSON",
    "Reporte HTML y capturas de pantalla cuando una prueba falla",
    "Ejecución automática con GitHub Actions en cada push",
  ],
},
{
    name: "Portfolio Personal",
    category: "fullstack",
    demo: "https://marisa-chaile-portfolio.vercel.app/",
    code: "https://github.com/Marixxa24/marisa-chaile-portfolio",
    description:
      "Portfolio interactivo full stack con diseño pastel, tecnologías flotantes animadas y formulario de contacto.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Tecnologías flotantes animadas",
      "Diseño responsive en tonos pastel",
      "Formulario de contacto funcional",
      "Cursor personalizado",
    ],
    img: "/assets/portfolio-2.jpeg",
  },
{
  name: "LogistiTrack",
  category: "fullstack",
  badge: "Full Stack · MERN",
  // TODO: la demo (logisti-track.vercel.app) no carga las órdenes por CORS en su API
  demo: null,
  code: "https://github.com/Marixxa24/LogistiTrack",
  description:
    "Aplicación web para gestión de órdenes logísticas conectada a una API REST propia. Permite crear, editar, eliminar y filtrar órdenes en tiempo real con cálculo automático de costos de envío.",
  tech: ["React", "Node.js", "Express", "MongoDB", "Material UI", "Axios", "Context API"],
  features: [
    "CRUD completo de órdenes conectado a API REST real (sin mocks)",
    "Cálculo automático de costo logístico según provincia y peso en tiempo real",
    "Filtrado dinámico por estado: Pendiente, En tránsito, Entregado",
    "Notificaciones visuales de éxito/error en cada acción",
    "Manejo global de estado con Context API y Custom Hooks",
    "Actualización automática de listados sin recargar la página",
  ],
  img: "https://github.com/user-attachments/assets/c0fb545a-78a9-41d7-847c-db00d9e71997",
},
{
  name: "Atelier Boutique",
  category: "fullstack",
  badge: "E-commerce · MERN",
  // TODO: el repo atelier-boutique-ecommerce da 404; agregar el enlace correcto
  demo: null,
  code: null,
  description:
    "E-commerce de indumentaria con estética editorial, carrito lateral interactivo y gestión de stock por talles y colores.",
  tech: ["React", "Node.js", "Express", "MongoDB"],
  features: [
    "Carrito lateral interactivo",
    "Gestión de stock por talles y colores",
    "Diseño con estética editorial",
  ],
},
{
  name: "Gestión de Inventario",
  category: "fullstack",
  badge: "Full Stack · MERN",
  demo: null,
  code: "https://github.com/Marixxa24/inventario-frontend-MernStack",
  description:
    "Sistema para gestionar el inventario de productos: interfaz web en React conectada a una API REST propia.",
  tech: ["React", "Node.js", "Express", "MongoDB"],
  features: [
    "API REST con CRUD completo de productos",
    "Endpoints de negocio para control de stock",
    "Frontend y backend en repositorios separados",
  ],
},
{
  name: "Ámbar Estética",
  category: "frontend",
  badge: "Trabajo grupal · 19 commits",
  demo: null,
  code: "https://github.com/FLUIDOROSA-GIT/Ambar",
  description:
    "Sitio web de un centro de estética que muestra tratamientos y servicios. Proyecto en equipo con diseño responsive y minimalista.",
  tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Git / GitHub"],
  features: [
    "Secciones de tratamientos, nosotros y contacto",
    "Diseño responsive y minimalista",
    "Trabajo colaborativo con ramas y control de versiones",
  ],
},
];
