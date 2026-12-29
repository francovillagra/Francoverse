import Image from "next/image";
import Link from "next/link";
import projects, { localize } from "@/data/projects";
import { href, UI, type Lang } from "@/lib/i18n";

/** Los cuatro proyectos con la captura real de su demo. Cada tarjeta lleva a la página del proyecto. */
export default function ProjectGrid({ lang = "es" }: { lang?: Lang }) {
  return (
    <div className="grid">
      {projects.map((project) => {
        const p = localize(project, lang);
        return (
          <Link key={p.slug} className="card" href={href(lang, `/proyectos/${p.slug}`)}>
            {p.shot && <Image src={p.shot.src} alt={p.shot.alt} width={960} height={600} sizes="(min-width: 1000px) 540px, 100vw" />}
            <span className="card-b">
              <span className="card-t">
                <span>{p.title}</span>
                <span aria-hidden="true">{UI[lang].view}</span>
              </span>
              <span className="card-l">{p.line}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
