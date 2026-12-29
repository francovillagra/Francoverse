import Link from "next/link";
import ProjectGrid from "@/components/site/ProjectGrid";
import RevealEmail from "@/components/site/RevealEmail";

// Los bloques conservan los id de las portadas anteriores (#servicio, #proyectos, #contacto): los enlaces viejos siguen llegando.
export default function Home() {
  return (
    <main id="contenido">
      <section className="hero" aria-labelledby="titulo">
        <p className="eyebrow">Pentester web y desarrollador full stack · Buenos Aires</p>
        <h1 id="titulo">Construyo aplicaciones web seguras y herramientas de seguridad ofensiva y defensiva.</h1>
        <p className="avail">Disponible para proyectos</p>
      </section>

      <section id="servicio" className="strip" aria-labelledby="servicio-t">
        <div>
          <h2 id="servicio-t">Revisión de seguridad de tu app web</h2>
          <p>Pongo a prueba tu app web con técnicas de hacking ético y te entrego cada falla con su solución. El informe llega en 7 días hábiles.</p>
        </div>
        <div className="btns">
          <Link className="btn fill" href="/servicio">
            Ver el servicio
          </Link>
          <Link className="btn" href="/informe-de-muestra">
            Informe de muestra
          </Link>
        </div>
      </section>

      <section id="proyectos" className="sec" aria-labelledby="proyectos-t">
        <h2 id="proyectos-t" className="sec-h">
          Proyectos
        </h2>
        <ProjectGrid />
      </section>

      <section id="contacto" className="contact" aria-labelledby="contacto-t">
        <div>
          <h2 id="contacto-t">¿Querés saber qué tan segura es tu app?</h2>
          <p>
            Contame tu proyecto y te propongo un alcance por escrito. Tengo 8 años de experiencia como auditor.{" "}
            <Link href="/section/about">Más sobre mí</Link>
          </p>
        </div>
        <div className="contact-a">
          <RevealEmail />
          <a className="btn" href="/cv-franco-villagra.pdf" download="CV-Franco-Villagra.pdf">
            Descargar CV
          </a>
        </div>
      </section>
    </main>
  );
}
