import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects";

/** Los cuatro proyectos con la captura real de su demo. Cada tarjeta lleva a la página del proyecto. */
export default function ProjectGrid() {
  return (
    <div className="grid">
      {projects.map((p) => (
        <Link key={p.slug} className="card" href={`/proyectos/${p.slug}`}>
          {p.shot && <Image src={p.shot.src} alt={p.shot.alt} width={960} height={600} sizes="(min-width: 1000px) 540px, 100vw" />}
          <span className="card-b">
            <span className="card-t">
              <span>{p.title}</span>
              <span aria-hidden="true">Ver →</span>
            </span>
            <span className="card-l">{p.line}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
