/**
 * Idiomas del sitio. El español vive en las direcciones de siempre (/, /servicio, …) y el inglés en las mismas bajo
 * /en (/en, /en/servicio, …). Las páginas en español no cambian: los componentes compartidos reciben `lang` y, si no se
 * lo pasan, usan el español.
 */
export type Lang = "es" | "en";

/** Clave de localStorage donde el botón ES/EN guarda el idioma elegido. */
export const LANG_KEY = "lang";

/** Dirección de una página en el idioma pedido. `path` es la dirección en español ("/", "/servicio", "/#proyectos"). */
export function href(lang: Lang, path: string): string {
  if (lang === "es") return path;
  if (path === "/") return "/en";
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  return `/en${path}`;
}

/** Dirección en español de cualquier página del sitio, esté en un idioma o en el otro. */
export function esPath(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

/** Para `alternates` de los metadatos: la dirección canónica en cada idioma y la versión por defecto (español). */
export function languages(path: string) {
  return { es: path, en: href("en", path), "x-default": path };
}

/**
 * Corre en <head> antes de pintar, en todas las páginas:
 * - pone `lang="en"` en <html> en las páginas en inglés (el HTML sale con `lang="es"`);
 * - si la persona eligió un idioma con el botón ES/EN, la lleva a la misma página en ese idioma.
 * Si un enlace llega a la otra versión, se respeta la elección guardada; si nunca tocó el botón, no se mueve nada.
 * La CSP del sitio estático lo permite por su hash (scripts/csp-hashes.mjs lo calcula en cada build).
 */
export const LANG_SCRIPT = `(function(){try{var d=document.documentElement,l=location,p=l.pathname,e=p==="/en"||p.indexOf("/en/")===0;if(e)d.lang="en";var s=localStorage.getItem("${LANG_KEY}"),r=l.search+l.hash;if(s==="en"&&!e)l.replace("/en"+(p==="/"?"":p)+r);else if(s==="es"&&e)l.replace((p.slice(3)||"/")+r)}catch(_){}})();`;

/** Textos de los componentes que comparten las dos versiones. */
export const UI = {
  es: {
    skip: "Ir al contenido",
    socials: "Redes",
    socialsFooter: "Redes, pie de página",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    langSwitch: "Ver el sitio en inglés",
    view: "Ver →",
    vercelNote: "Este sitio usa Vercel Web Analytics para contar visitas.",
    showEmail: "Mostrar mail",
    writeMe: "Escribirme",
    copy: "Copiar",
    copied: "Copiado",
    copyByHand: "Copialo a mano",
  },
  en: {
    skip: "Skip to content",
    socials: "Social links",
    socialsFooter: "Social links, footer",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    langSwitch: "View the site in Spanish",
    view: "View →",
    vercelNote: "This site uses Vercel Web Analytics to count visits.",
    showEmail: "Show email",
    writeMe: "Email me",
    copy: "Copy",
    copied: "Copied",
    copyByHand: "Copy it manually",
  },
} as const;
