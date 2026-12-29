/**
 * Formación y certificaciones de "Sobre mí", en español y en inglés. Tomadas del CV (public/cv-franco-villagra.pdf):
 * si cambia el CV, se actualiza acá también, y las dos versiones del sitio quedan iguales.
 */
type Item = { title: string; where: string };

export const EDUCATION: { es: Item; en: Item }[] = [
  {
    es: { title: "Diplomatura en Desarrollo Full Stack", where: "Universidad Tecnológica Nacional (UTN) · 2023" },
    en: { title: "Full Stack Development Diploma", where: "Universidad Tecnológica Nacional (UTN) · 2023" },
  },
  {
    es: { title: "Licenciatura en Ciberdefensa", where: "Facultad de Defensa Nacional (FADENA) · Iniciada en 2025" },
    en: { title: "Bachelor's degree in Cyber Defense", where: "Facultad de Defensa Nacional (FADENA) · Started in 2025" },
  },
];

// Certificaciones y cursos. Solo se muestran los que tienen `show: true`: los pendientes quedan cargados acá pero no
// salen en la página ni en el HTML, en ningún idioma. Cuando Franco termine uno, se pone `show: true` y su enlace de
// verificación en `verifyUrl` (el enlace oficial del emisor, para que un cliente pueda comprobarlo).
type Cert = { es: Item; en: Item; show: boolean; verifyUrl?: string };
const CERTIFICATIONS: Cert[] = [
  {
    es: { title: "Curso Universitario de Ciberseguridad (Módulo III) y Taller", where: "Facultad de Ingeniería del Ejército (UNDEF) · 2026" },
    en: { title: "University Cybersecurity Course (Module III) and Workshop", where: "Facultad de Ingeniería del Ejército (UNDEF) · 2026" },
    show: true,
  },
  {
    es: { title: "PortSwigger Web Security Academy", where: "Laboratorios prácticos de pentesting web" },
    en: { title: "PortSwigger Web Security Academy", where: "Hands-on web pentesting labs" },
    show: true,
  },
  // Pendientes: se activan cuando llegue la certificación con su enlace.
  { es: { title: "API Security Fundamentals", where: "APIsec University" }, en: { title: "API Security Fundamentals", where: "APIsec University" }, show: false },
  {
    es: { title: "OWASP API Security Top 10 and Beyond", where: "APIsec University" },
    en: { title: "OWASP API Security Top 10 and Beyond", where: "APIsec University" },
    show: false,
  },
  { es: { title: "API Penetration Testing", where: "APIsec University" }, en: { title: "API Penetration Testing", where: "APIsec University" }, show: false },
  { es: { title: "Certificación ASCP", where: "APIsec University" }, en: { title: "ASCP certification", where: "APIsec University" }, show: false },
  {
    es: { title: "Burp Suite Certified Practitioner (BSCP)", where: "PortSwigger" },
    en: { title: "Burp Suite Certified Practitioner (BSCP)", where: "PortSwigger" },
    show: false,
  },
];
export const SHOWN_CERTS = CERTIFICATIONS.filter((c) => c.show);
