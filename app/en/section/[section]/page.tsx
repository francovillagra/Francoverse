import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Back from "@/components/site/Back";
import ProjectGrid from "@/components/site/ProjectGrid";
import { EDUCATION, SHOWN_CERTS } from "@/data/credentials";
import { languages } from "@/lib/i18n";

// Versión en inglés de app/(es)/section/[section]/page.tsx: las mismas tres secciones, bajo /en/section/*.
const SECTIONS = ["about", "projects", "cv"] as const;
type Section = (typeof SECTIONS)[number];
type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SECTIONS.map((section) => ({ section }));
}

const isSection = (value: string): value is Section => (SECTIONS as readonly string[]).includes(value);

// `path` es la dirección en español de la misma página: de ahí salen la canónica en inglés y los hreflang.
const META: Record<Section, { title: string; description: string; path: string }> = {
  about: {
    title: "About me | Franco Villagra",
    description: "Franco Villagra: web pentester and full stack developer, with 8 years as a government auditor.",
    path: "/section/about",
  },
  projects: {
    title: "Projects | Franco Villagra",
    description: "Application security projects by Franco Villagra, each one with what can be verified today.",
    path: "/proyectos",
  },
  cv: {
    title: "CV | Franco Villagra",
    description: "Résumé of Franco Villagra, web pentester and full stack developer, as a PDF (in Spanish).",
    path: "/section/cv",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  if (!isSection(section)) return {};
  const { title, description, path } = META[section];
  return { title, description, alternates: { canonical: `/en${path}`, languages: languages(path) } };
}

export default async function SectionEnPage({ params }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();

  if (section === "projects") {
    return (
      <main id="contenido" className="page wide">
        <Back href="/en" label="Back to home" />
        <h1>Projects</h1>
        <ProjectGrid lang="en" />
      </main>
    );
  }

  if (section === "cv") {
    return (
      <main id="contenido" className="page">
        <Back href="/en" label="Back to home" />
        <div>
          <h1>CV</h1>
          <p>One-page résumé as a PDF, in Spanish.</p>
          <div className="btns">
            <a className="btn fill" href="/cv-franco-villagra.pdf" download="CV-Franco-Villagra.pdf">
              Download CV (PDF)
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="contenido" className="page">
      <Back href="/en" label="Back to home" />
      <div>
        <h1>About me</h1>
        <p>
          I&apos;m a web pentester and full stack developer. I test the security of web applications with ethical hacking techniques and
          build with TypeScript/Next.js and Python/FastAPI, treating security as a requirement across the whole software development life
          cycle (SDLC), and I test what I build before calling it done.
        </p>
        <p>8 years as a government auditor. The code of my projects is shared on request, under NDA.</p>
        <p>
          I practice web pentesting on PortSwigger Web Security Academy and review the security of my own projects: I fix what I find and
          document it, with the test that proves it was resolved.
        </p>
        <dl className="facts">
          <div>
            <dt>Education</dt>
            <dd>
              <ul className="edu">
                {EDUCATION.map(({ en: { title, where } }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>{where}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Certifications</dt>
            <dd>
              <ul className="edu">
                {SHOWN_CERTS.map(({ en: { title, where }, verifyUrl }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>
                      {where}
                      {verifyUrl && (
                        <>
                          {" · "}
                          <a href={verifyUrl} target="_blank" rel="noopener noreferrer">
                            Verify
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
            <dd>TypeScript and Next.js for the web; Python and FastAPI for backends and security tools.</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Web application security across the SDLC, from design to deployment.</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
