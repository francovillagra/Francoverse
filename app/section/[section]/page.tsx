import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Back from "@/components/site/Back";
import ProjectGrid from "@/components/site/ProjectGrid";

// Estas direcciones existen desde el portfolio anterior (y están en el mapa del sitio y en enlaces ajenos): se
// mantienen. Las secciones válidas se generan al compilar (necesario para el modo estático) y cualquier otra
// ruta devuelve 404.
const SECTIONS = ["about", "projects", "cv"] as const;
type Section = (typeof SECTIONS)[number];
type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SECTIONS.map((section) => ({ section }));
}

const isSection = (value: string): value is Section => (SECTIONS as readonly string[]).includes(value);

const META: Record<Section, { title: string; description: string; canonical: string }> = {
  about: {
    title: "Sobre mí | Franco Villagra",
    description: "Franco Villagra: pentester web y desarrollador full stack, con 8 años como auditor gubernamental.",
    canonical: "/section/about",
  },
  projects: {
    title: "Proyectos | Franco Villagra",
    description: "Proyectos de seguridad de aplicaciones de Franco Villagra, cada uno con lo que hoy se puede comprobar.",
    canonical: "/proyectos",
  },
  cv: {
    title: "CV | Franco Villagra",
    description: "Currículum de Franco Villagra, pentester web y desarrollador full stack, en PDF.",
    canonical: "/section/cv",
  },
};

// Formación, tomada del CV (public/cv-franco-villagra.pdf). Si cambia el CV, se actualiza acá también.
const EDUCATION = [
  { title: "Diplomatura en Desarrollo Full Stack", where: "Universidad Tecnológica Nacional (UTN) · 2023" },
  { title: "Licenciatura en Ciberdefensa", where: "Facultad de Defensa Nacional (FADENA) · Iniciada en 2025" },
] as const;

// Certificaciones y cursos. Solo se muestran los que tienen `show: true`: los pendientes quedan cargados acá pero no
// salen en la página ni en el HTML. Cuando Franco termine uno, se pone `show: true` y su enlace de verificación en `verifyUrl`
// (el enlace oficial del emisor, para que un cliente pueda comprobarlo).
type Cert = { title: string; where: string; show: boolean; verifyUrl?: string };
const CERTIFICATIONS: Cert[] = [
  { title: "Curso Universitario de Ciberseguridad (Módulo III) y Taller", where: "Facultad de Ingeniería del Ejército (UNDEF) · 2026", show: true },
  { title: "PortSwigger Web Security Academy", where: "Laboratorios prácticos de pentesting web", show: true },
  // Pendientes: se activan cuando llegue la certificación con su enlace.
  { title: "API Security Fundamentals", where: "APIsec University", show: false },
  { title: "OWASP API Security Top 10 and Beyond", where: "APIsec University", show: false },
  { title: "API Penetration Testing", where: "APIsec University", show: false },
  { title: "Certificación ASCP", where: "APIsec University", show: false },
  { title: "Burp Suite Certified Practitioner (BSCP)", where: "PortSwigger", show: false },
];
const SHOWN_CERTS = CERTIFICATIONS.filter((c) => c.show);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  if (!isSection(section)) return {};
  const { title, description, canonical } = META[section];
  return { title, description, alternates: { canonical } };
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();

  if (section === "projects") {
    return (
      <main id="contenido" className="page wide">
        <Back />
        <h1>Proyectos</h1>
        <ProjectGrid />
      </main>
    );
  }

  if (section === "cv") {
    return (
      <main id="contenido" className="page">
        <Back />
        <div>
          <h1>CV</h1>
          <p>Currículum en PDF, de una página.</p>
          <div className="btns">
            <a className="btn fill" href="/cv-franco-villagra.pdf" download="CV-Franco-Villagra.pdf">
              Descargar CV (PDF)
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="contenido" className="page">
      <Back />
      <div>
        <h1>Sobre mí</h1>
        <p>
          Soy pentester web y desarrollador full stack. Pruebo la seguridad de aplicaciones web con técnicas de hacking ético y construyo
          con TypeScript/Next.js y Python/FastAPI, con la seguridad como requisito en todo el ciclo de vida del software (SDLC), y pruebo
          lo que construyo antes de darlo por bueno.
        </p>
        <p>8 años como auditor gubernamental. El código de mis proyectos se comparte a pedido, bajo NDA.</p>
        <p>
          Practico pentesting web en PortSwigger Web Security Academy y reviso la seguridad de mis propios proyectos: corrijo lo que
          encuentro y lo documento, con la prueba que demuestra que quedó resuelto.
        </p>
        <dl className="facts">
          <div>
            <dt>Formación</dt>
            <dd>
              <ul className="edu">
                {EDUCATION.map(({ title, where }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>{where}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Certificaciones</dt>
            <dd>
              <ul className="edu">
                {SHOWN_CERTS.map(({ title, where, verifyUrl }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>
                      {where}
                      {verifyUrl && (
                        <>
                          {" · "}
                          <a href={verifyUrl} target="_blank" rel="noopener noreferrer">
                            Verificar
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>TypeScript y Next.js en web; Python y FastAPI en backend y en herramientas de seguridad.</dd>
          </div>
          <div>
            <dt>Foco</dt>
            <dd>Seguridad de aplicaciones web en todo el SDLC, del diseño al despliegue.</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
