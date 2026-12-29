import Link from "next/link";
import ProjectGrid from "@/components/site/ProjectGrid";
import RevealEmail from "@/components/site/RevealEmail";

// Portada en inglés: la misma que app/(es)/page.tsx, con los mismos id de bloque (#servicio, #proyectos, #contacto).
export default function HomeEn() {
  return (
    <main id="contenido">
      <section className="hero" aria-labelledby="titulo">
        <p className="eyebrow">Web pentester and full stack developer · Buenos Aires</p>
        <h1 id="titulo">I build secure web applications and offensive and defensive security tools.</h1>
        <p className="avail">Available for projects</p>
      </section>

      <section id="servicio" className="strip" aria-labelledby="servicio-t">
        <div>
          <h2 id="servicio-t">Security review of your web app</h2>
          <p>I test your web app with ethical hacking techniques and deliver every finding with its fix. The report arrives within 7 business days.</p>
        </div>
        <div className="btns">
          <Link className="btn fill" href="/en/servicio">
            See the service
          </Link>
          <Link className="btn" href="/en/informe-de-muestra">
            Sample report
          </Link>
        </div>
      </section>

      <section id="proyectos" className="sec" aria-labelledby="proyectos-t">
        <h2 id="proyectos-t" className="sec-h">
          Projects
        </h2>
        <ProjectGrid lang="en" />
      </section>

      <section id="contacto" className="contact" aria-labelledby="contacto-t">
        <div>
          <h2 id="contacto-t">Want to know how secure your app is?</h2>
          <p>
            Tell me about your project and I&apos;ll send you a written scope proposal. I have 8 years of experience as an auditor.{" "}
            <Link href="/en/section/about">More about me</Link>
          </p>
        </div>
        <div className="contact-a">
          <RevealEmail lang="en" />
          <a className="btn" href="/cv-franco-villagra.pdf" download="CV-Franco-Villagra.pdf">
            Download CV (Spanish)
          </a>
        </div>
      </section>
    </main>
  );
}
