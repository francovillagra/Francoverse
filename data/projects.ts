/**
 * Estado de la demo en línea:
 * - "live": funciona hoy; se muestra el botón Ver demo con `liveUrl`.
 * - "paused": existe pero su backend está detenido; se muestra "Demo en pausa" y no se enlaza.
 * - "none": no hay una demo que mostrar.
 * Cambiar el estado en un solo lugar evita que el portfolio prometa algo que no responda.
 *
 * El código de los proyectos no se enlaza: se comparte a pedido, bajo NDA (botón "Pedir acceso al código").
 */
export type DemoStatus = "live" | "paused" | "none";

export interface Project {
  id: string;
  /** Dirección de la página del proyecto: /proyectos/<slug>. */
  slug: string;
  /** Una línea corta para la lista de la portada. */
  line: string;
  title: string;
  description: string;
  /** Texto breve en lenguaje simple: es el que se muestra en la página principal. */
  summary: string;
  technologies: string[];
  featured: boolean;
  completedAt: string; // "YYYY-MM" of last commit
  demo: DemoStatus;
  liveUrl?: string; // solo se enlaza cuando demo === "live"
  /** Comprobaciones verificadas en el código, el CI o producción. Solo lo que hoy se puede demostrar. */
  proofs?: string[];
  image?: string;
  /** Captura de la demo en línea o de la página del proyecto (960 × 600). */
  shot?: { src: string; alt: string };
  /** Página pública del proyecto cuando no hay una demo con pantalla (por ejemplo, una API). */
  site?: { url: string; label: string };
  /** Los mismos textos en inglés, para /en. Lo que no esté acá se muestra igual en los dos idiomas (tecnologías, enlaces). */
  en: { title: string; line: string; summary: string; proofs?: string[]; shotAlt?: string };
}

const projects: Project[] = [
  // Primero y destacado: es la única demo que responde hoy y la puerta de entrada a los servicios.
  {
    id: "p2",
    slug: "escaner",
    line: "Revisión básica de seguridad de un sitio, sin registrarse",
    title: "Escáner de vulnerabilidades web",
    featured: true,
    completedAt: '2026-06',
    description: "Chequeo básico de seguridad para un sitio web, sin registro: HTTPS y certificado TLS, headers, cookies e información expuesta, con recomendaciones en lenguaje claro.",
    summary: "Chequeo básico de seguridad para un sitio web, sin registro: HTTPS y certificado TLS, cabeceras, cookies e información expuesta, con recomendaciones en lenguaje claro.",
    technologies: ["Next.js", "TypeScript", "Axios", "Tailwind CSS", "Zod", "Vitest", "Vercel"],
    demo: "live",
    liveUrl: "https://web-vulnerability-scanner-red.vercel.app",
    proofs: [
      "218 pruebas automáticas",
      "Integración continua con GitHub Actions",
      "Defensa contra SSRF en varias capas, con pruebas de regresión",
    ],
    image: "/projects/vulnerability-scanner.jpeg",
    shot: {
      src: "/projects/scanner-demo.webp",
      alt: "Informe de ejemplo del escáner: el sello CON OBSERVACIONES y el resumen de 6 hallazgos por gravedad.",
    },
    en: {
      title: "Web vulnerability scanner",
      line: "A basic security check of any website, no sign-up needed",
      summary: "A basic security check for a website, no sign-up needed: HTTPS and TLS certificate, headers, cookies and exposed information, with recommendations in plain language.",
      proofs: [
        "218 automated tests",
        "Continuous integration with GitHub Actions",
        "Layered SSRF defense, with regression tests",
      ],
      shotAlt: "Sample scanner report: the “CON OBSERVACIONES” (with findings) stamp and the summary of 6 findings by severity.",
    },
  },
  {
    id: "p3",
    slug: "mapa",
    line: "Qué partes de un sitio quedan expuestas a internet",
    title: "Mapa de superficie de ataque",
    featured: true,
    completedAt: '2026-06',
    description: "Plataforma de reconocimiento automatizado para assessments de seguridad autorizados. Enumera subdominios, escanea puertos y detecta tecnologías con verificación de propiedad de dominio obligatoria antes de cualquier scan.",
    summary: "Mapea qué partes de un sitio están expuestas en Internet, y solo si su dueño lo autoriza: subdominios, puertos y tecnologías.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Supabase", "Railway", "Recharts", "Tailwind CSS"],
    demo: "live", // demo pública con datos de ejemplo, sin cuenta ni base de datos
    liveUrl: "https://recon-scope.vercel.app/demo",
    proofs: [
      "272 pruebas automáticas",
      "Prueba de punta a punta con Docker Compose en el CI",
      "Hallazgos de una revisión propia (SSRF, DoS, dependencias) corregidos y cubiertos por pruebas",
    ],
    image: "/projects/recon_scope_card_v3.svg",
    shot: {
      src: "/projects/recon-scope-demo.webp",
      alt: "Demo del Mapa de superficie de ataque: el informe de un reconocimiento de ejemplo, con los hallazgos por gravedad y los pasos del motor.",
    },
    en: {
      title: "Attack surface map",
      line: "Which parts of a website are exposed to the internet",
      summary: "Maps which parts of a website are exposed on the internet, and only with its owner's authorization: subdomains, ports and technologies.",
      proofs: [
        "272 automated tests",
        "End-to-end test with Docker Compose in CI",
        "Findings from my own review (SSRF, DoS, dependencies) fixed and covered by tests",
      ],
      shotAlt: "Attack surface map demo: the report of a sample reconnaissance, with findings by severity and the engine's steps.",
    },
  },
  {
    id: "p4",
    slug: "detector",
    line: "Alertas en tiempo real a partir de los logs del servidor",
    title: "Detector de ataques web",
    featured: true,
    completedAt: '2026-06',
    description: "Detector de ataques web en registros de acceso: reconoce fuerza bruta, SQLi, XSS, path traversal y escáneres, y muestra las alertas en vivo en un panel. Detecta y avisa; no bloquea.",
    summary: "Lee los registros de acceso de un sitio web y avisa en tiempo real cuando ve patrones de ataque: fuerza bruta, inyección SQL, path traversal, XSS y escáneres. Las alertas llegan a un panel en vivo. Es un proyecto de portfolio: detecta y avisa, no bloquea.",
    demo: "live", // demo pública con un ataque de ejemplo, sin login ni base de datos
    liveUrl: "https://log-sentinel-eta.vercel.app/demo",
    proofs: [
      "760 pruebas automáticas",
      "Hallazgos de una revisión propia (ReDoS, entradas sin límite) corregidos y cubiertos por pruebas",
      "Imagen de contenedor sin root, construida en el CI",
    ],
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "Redis", "Supabase", "WebSocket", "JWT"],
    image: "/images/log-sentinel-banner.svg",
    shot: {
      src: "/projects/log-sentinel-demo.webp",
      alt: "Demo del Detector de ataques web: el registro del servidor con las peticiones de un ataque y las alertas de gravedad alta y media.",
    },
    en: {
      title: "Web attack detector",
      line: "Real-time alerts from server logs",
      summary: "Reads a website's access logs and alerts in real time when it spots attack patterns: brute force, SQL injection, path traversal, XSS and scanners. Alerts show up on a live dashboard. It is a portfolio project: it detects and alerts, it does not block.",
      proofs: [
        "760 automated tests",
        "Findings from my own review (ReDoS, unbounded inputs) fixed and covered by tests",
        "Non-root container image, built in CI",
      ],
      shotAlt: "Web attack detector demo: the server log with the requests of an attack and the high and medium severity alerts.",
    },
  },
  {
    id: "p1",
    slug: "login",
    line: "Registro e inicio de sesión protegidos",
    title: "Login seguro",
    featured: true,
    completedAt: '2026-06',
    description: "API REST con autenticación JWT, rate limiting y bcrypt. Registro, login, logout que revoca la sesión y rutas protegidas por rol. Documentación con ejemplos de uso.",
    summary: "API de registro e inicio de sesión: contraseñas con bcrypt, tokens JWT, límite de pedidos y rutas protegidas por rol. Al cerrar sesión, la sesión se revoca.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "JWT", "Redis", "Zod"],
    demo: "live", // demo para clientes con una tienda inventada, sin cuenta ni base de datos
    liveUrl: "https://auth-api-security.vercel.app/demo",
    proofs: [
      "Refresh tokens con rotación y detección de reuso",
      "RLS activo en las 4 tablas de la base",
      "Pruebas de integración contra PostgreSQL real en el CI",
      "API publicada y respondiendo en línea",
    ],
    image: "/projects/auth-api-card.svg",
    shot: {
      src: "/projects/auth-api-demo.webp",
      alt: "Demo de Login seguro: Ana inicia sesión en una tienda inventada, recibe un pase de 15 minutos y una llave de un solo uso, y al lado se explica qué hizo el sistema.",
    },
    en: {
      title: "Secure login",
      line: "Protected sign-up and sign-in",
      summary: "Sign-up and sign-in API: passwords hashed with bcrypt, JWT tokens, rate limiting and role-protected routes. Logging out revokes the session.",
      proofs: [
        "Refresh tokens with rotation and reuse detection",
        "RLS enabled on all 4 database tables",
        "Integration tests against a real PostgreSQL database in CI",
        "API deployed and responding online",
      ],
      shotAlt: "Secure login demo: Ana signs in to a made-up store, gets a 15-minute pass and a one-time key, and a side panel explains what the system did.",
    },
  },
];

/** El proyecto con sus textos en el idioma pedido. En español devuelve el mismo objeto, sin cambios. */
export function localize(project: Project, lang: "es" | "en"): Project {
  if (lang === "es") return project;
  const { title, line, summary, proofs, shotAlt } = project.en;
  return {
    ...project,
    title,
    line,
    summary,
    proofs: proofs ?? project.proofs,
    shot: project.shot && { ...project.shot, alt: shotAlt ?? project.shot.alt },
  };
}

export default projects;
