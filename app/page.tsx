import Prompt from "@/components/term/Prompt";
import Row from "@/components/term/Row";
import ProjectList from "@/components/term/ProjectList";

// Los bloques conservan los id de la portada anterior (#servicio, #proyectos, #contacto): los enlaces viejos siguen llegando.
export default function Home() {
  return (
    <main id="contenido" className="term">
      <h1 className="sr">Franco Villagra, pentester web y desarrollador full stack</h1>

      <section id="servicio" aria-label="Servicios">
        <Prompt cmd="ls servicios/" />
        <ul className="ls">
          <Row title="Prueba de penetración web" detail="Informe en 7 días hábiles" href="/servicio" top />
        </ul>
      </section>

      <section id="proyectos" aria-label="Proyectos">
        <Prompt cmd="ls proyectos/" />
        <ProjectList />
      </section>

      <section id="contacto" aria-label="Contacto">
        <Prompt cmd="ls contacto/" cursor />
        <ul className="ls">
          <Row title="Contacto" detail="Contame tu proyecto" href="/contacto" />
          <Row title="Sobre mí" detail="Formación y herramientas" href="/section/about" />
          <Row title="CV" detail="Descargar en PDF" href="/cv-franco-villagra.pdf" download="CV-Franco-Villagra.pdf" />
        </ul>
      </section>
    </main>
  );
}
