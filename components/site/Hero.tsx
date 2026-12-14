import Link from "next/link";
import { reviewMailto } from "@/lib/contact";
import FindingPanel from "./FindingPanel";
import { RoundStamp } from "./Stamp";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="nombre">
      <div className="hero-text">
        {/* La portada como carátula de un legajo: cada prueba de seguridad queda documentada con su evidencia. */}
        <div className="caratula">
          <p className="exp">Legajo N.º FV-001</p>
          <h1 className="h1" id="nombre">
            Franco Villagra
          </h1>
          <p className="role">Pentester web y desarrollador full stack</p>
          <dl className="cara-fields">
            <div>
              <dt>Carátula</dt>
              <dd>Villagra, Franco s/ pruebas de penetración y desarrollo seguro de aplicaciones web</dd>
            </div>
            <div>
              <dt>Antecedentes</dt>
              <dd>8 años como auditor gubernamental</dd>
            </div>
            <div>
              <dt>Estado</dt>
              <dd>Disponible para proyectos</dd>
            </div>
          </dl>
          <RoundStamp />
        </div>
        <p className="lead">
          Pruebo la seguridad de tu app web antes que un atacante, te muestro lo que encontré y te ayudo a corregirlo. También
          desarrollo apps seguras con Next.js, FastAPI y Supabase.
        </p>
        <div className="acts">
          <a className="btn" href={reviewMailto()}>
            Contame tu proyecto
          </a>
          <Link className="lnk" href="/#servicio">
            Cómo trabajo
          </Link>
        </div>
        <p className="note">
          8 años como auditor gubernamental. Practico pentesting web en PortSwigger Web Security Academy y
          reviso la seguridad de mis propios proyectos: lo que encuentro lo corrijo y lo documento, como el
          hallazgo de este ejemplo.
        </p>
      </div>

      <div className="hero-panel">
        <FindingPanel />
      </div>
    </section>
  );
}
