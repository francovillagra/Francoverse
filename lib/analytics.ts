/**
 * Contador de visitas privado: Cloudflare Web Analytics. No usa cookies ni guarda datos personales, y los números
 * solo se ven en el panel de Cloudflare (Web Analytics), no en la página.
 *
 * El token no es secreto: Cloudflare lo publica en el HTML de cada página para saber a qué sitio sumar la visita.
 * Vacío = no se carga nada.
 */
export const CF_WEB_ANALYTICS_TOKEN = "f1002b050fe44c439688026c5fd86fc7";

export const CF_BEACON_SRC = "https://static.cloudflareinsights.com/beacon.min.js";
