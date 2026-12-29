import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import projects, { localize } from "@/data/projects";
import Back from "@/components/site/Back";
import { languages } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

// Una página por proyecto, generada al compilar (necesario para el sitio estático); cualquier otra dirección da 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  return project && localize(project, "en");
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = find(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Franco Villagra`,
    description: project.summary,
    alternates: { canonical: `/en/proyectos/${project.slug}`, languages: languages(`/proyectos/${project.slug}`) },
  };
}

export default async function ProyectoEnPage({ params }: Props) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) notFound();

  const { title, summary, technologies, proofs, shot, demo, liveUrl } = project;

  return (
    <main id="contenido" className="page">
      <Back href="/en#proyectos" label="Back to projects" />
      <h1>{title}</h1>
      <p className="lead">{summary}</p>
      <div className="btns">
        {demo === "live" && liveUrl ? (
          <a className="btn fill" href={liveUrl} target="_blank" rel="noopener noreferrer">
            View demo
          </a>
        ) : demo === "paused" ? (
          <span className="m">Demo paused</span>
        ) : null}
        <Link className="btn" href="/en/contacto">
          Request the code
        </Link>
      </div>
      {demo === "live" && <p className="m demo-lang">The demo is in Spanish.</p>}
      {shot && (
        <figure className="shot">
          <Image src={shot.src} alt={shot.alt} width={960} height={600} sizes="(min-width: 860px) 780px, 100vw" />
        </figure>
      )}
      <ul className="chips" aria-label="Technologies">
        {technologies.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {proofs && proofs.length > 0 && (
        <ul className="proofs" aria-label="What can be verified today">
          {proofs.map((proof) => (
            <li key={proof}>{proof}</li>
          ))}
        </ul>
      )}
      <p className="m">The code is shared on request, under NDA.</p>
    </main>
  );
}
