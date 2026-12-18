import projects from "@/data/projects";
import Row from "./Row";

/** Los cuatro proyectos y el informe de muestra, un renglón cada uno. */
export default function ProjectList() {
  return (
    <ul className="ls">
      {projects.map((p) => (
        <Row key={p.slug} title={p.title} detail={p.line} href={`/proyectos/${p.slug}`} />
      ))}
      <Row title="Informe de muestra" detail="Cómo entrego una revisión de seguridad" href="/informe-de-muestra" />
    </ul>
  );
}
