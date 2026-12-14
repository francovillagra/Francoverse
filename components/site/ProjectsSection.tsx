import projects, { type Project } from "@/data/projects";
import { codeAccessMailto } from "@/lib/contact";
import { OpenMark, TickMark } from "./Marks";

function ProjectRow({ project, as: Title, annex }: { project: Project; as: "h2" | "h3"; annex: string }) {
  const { title, summary, technologies, proofs = [], demo, liveUrl, shot, site } = project;
  // La captura enlaza a la demo si funciona; si no hay demo, a la página pública del proyecto.
  const demoUrl = demo === "live" ? liveUrl : undefined;
  const shotUrl = demoUrl ?? site?.url;

  return (
    <article className="row">
      <div className="row-name">
        <p className="annex">Anexo {annex}</p>
        <Title>{title}</Title>
        <p className="stack">{technologies.join(", ")}</p>
      </div>
      <div className="row-body">
        <p>{summary}</p>
        <ul className="proofs" role="list">
          {proofs.map((proof) => (
            <li key={proof}>
              <TickMark />
              <span className="sr">Comprobado: </span>
              {proof}
            </li>
          ))}
          {demo === "live" && (
            <li>
              <TickMark />
              <span className="sr">Comprobado: </span>Demo en línea
            </li>
          )}
          {demo === "paused" && (
            <li>
              <OpenMark />
              <span className="sr">No disponible: </span>Demo en pausa: la base de datos de la demo está detenida
            </li>
          )}
        </ul>
        {shotUrl && shot && (
          <a className="shot" href={shotUrl} target="_blank" rel="noopener noreferrer">
            {/* El sitio se exporta como archivos estáticos: no hay optimizador de imágenes, la captura ya va en WebP. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={shot.alt} width={960} height={600} loading="lazy" decoding="async" />
            <span className="sr"> (se abre en una pestaña nueva)</span>
          </a>
        )}
        <div className="acts">
          {demoUrl ? (
            <a className="btn" href={demoUrl} target="_blank" rel="noopener noreferrer">
              Ver demo
              <span className="sr"> (se abre en una pestaña nueva)</span>
            </a>
          ) : (
            site && (
              <a className="btn" href={site.url} target="_blank" rel="noopener noreferrer">
                {site.label}
                <span className="sr"> (se abre en una pestaña nueva)</span>
              </a>
            )
          )}
          <a className="lnk" href={codeAccessMailto(title)}>
            Pedir acceso al código
          </a>
        </div>
      </div>
    </article>
  );
}

/** Los proyectos, uno por fila, cada uno con lo que hoy se puede comprobar. */
export default function ProjectsSection({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section className="sec" id="proyectos" aria-labelledby="t-proyectos">
      <div className="wrap">
        <p className="folio" aria-hidden="true">
          Fs. 3 · Anexos
        </p>
        <Heading className="h2" id="t-proyectos">
          Proyectos
        </Heading>
        <p className="pr-lead">Cada afirmación lleva su comprobación. El código se comparte a pedido, bajo NDA.</p>
        <div className="rows">
          {/* Los títulos de cada proyecto bajan un nivel respecto del de la sección (h1 → h2, h2 → h3). */}
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              as={Heading === "h1" ? "h2" : "h3"}
              annex={String.fromCharCode(65 + index)}
            />
          ))}
        </div>
        <p className="legend">
          <span>
            <TickMark />
            Comprobado en el código o en producción
          </span>
          <span>
            <OpenMark />
            No disponible por ahora
          </span>
        </p>
      </div>
    </section>
  );
}
