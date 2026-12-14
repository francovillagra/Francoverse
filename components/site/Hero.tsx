import Link from "next/link";
import { reviewMailto } from "@/lib/contact";
import FindingPanel from "./FindingPanel";
import { RoundStamp } from "./Stamp";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="nombre">
      <div className="hero-text">
        {/* La portada como carátula de un legajo: el oficio de auditor puesto en la forma del sitio. */}
        <div className="caratula">
          <p className="exp">Legajo N.º FV-001</p>
          <h1 className="h1" id="nombre">
            Franco Villagra
          </h1>
          <p className="role">Desarrollador orientado a Ciberseguridad</p>
          <dl className="cara-fields">
            <div>
              <dt>Carátula</dt>
              <dd>Villagra, Franco s/ revisión de seguridad de aplicaciones web</dd>
            </div>
            <div>
              <dt>Antecedentes</dt>
              <dd>8 años de auditoría externa en el sector público</dd>
            </div>
            <div>
              <dt>Estado</dt>
              <dd>Disponible para revisiones</dd>
            </div>
          </dl>
          <RoundStamp />
        </div>
        <p className="lead">
          Reviso apps hechas con Next.js, Supabase y Vercel. Cada problema llega con su evidencia y cómo corregirlo, en un informe que
          tu equipo puede usar.
        </p>
        <div className="acts">
          <a className="btn" href={reviewMailto()}>
            Pedir una revisión
          </a>
          <Link className="lnk" href="/#servicio">
            Cómo trabajo
          </Link>
        </div>
        <p className="note">
          Hace 8 años que soy auditor externo en el sector público, y eso me dejó una costumbre: no doy nada por bueno sin evidencia. Hoy estudio la
          Licenciatura en Ciberdefensa (FADENA), practico pentesting web en PortSwigger Web Security Academy y reviso la seguridad de
          mis propios proyectos: lo que encuentro lo corrijo y lo documento, como el hallazgo de este ejemplo.
        </p>
      </div>

      <div className="hero-panel">
        <FindingPanel />
      </div>
    </section>
  );
}
