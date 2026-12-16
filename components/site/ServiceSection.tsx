import Link from "next/link";
import { reviewMailto } from "@/lib/contact";

const STEPS = [
  {
    title: "Alcance y autorización por escrito",
    text: "Acordamos qué se prueba, cómo y cuándo. Sin la autorización escrita del dueño de la app no hago ninguna prueba. NDA si lo piden.",
  },
  {
    title: "Reconocimiento",
    text: "Mapeo lo que la app deja ver desde afuera: páginas, rutas de la API, subdominios y tecnologías.",
  },
  {
    title: "Pruebas",
    text: "Busco las fallas más comunes y graves de la web (OWASP Top 10): accesos indebidos, inyecciones, sesiones débiles y datos expuestos. Cada falla se confirma con una prueba controlada.",
  },
  {
    title: "Informe",
    text: "Cada hallazgo con su gravedad, la evidencia, el impacto y cómo corregirlo, ordenado por prioridad, más una llamada de 30 minutos para repasarlo.",
  },
  {
    title: "Corrección y verificación",
    text: "Te ayudo a corregir y vuelvo a probar que cada falla quedó cerrada.",
  },
];

export default function ServiceSection() {
  return (
    <section className="sec band" id="servicio" aria-labelledby="t-servicio">
      <div className="wrap sv">
        <div className="sv-head">
          <p className="folio" aria-hidden="true">
            Fs. 2 · Servicios
          </p>
          <h2 className="h2" id="t-servicio">
            Prueba de penetración web
          </h2>
          <p className="sv-lead">
            Pongo a prueba tu app web con técnicas de hacking ético y te entrego cada falla con su solución. El informe llega en 7
            días hábiles.
          </p>
          <p className="sv-sample">
            <strong>Desarrollo seguro.</strong> También construyo apps con Next.js, FastAPI y Supabase, con la seguridad pensada
            desde el diseño: inicio de sesión, permisos por rol y datos protegidos.
          </p>
          <p className="sv-sample">Pruebo solo lo que está dentro del alcance acordado, y nunca sobre sistemas sin permiso de su dueño.</p>
          <div className="acts">
            <a className="btn" href={reviewMailto()}>
              Contame tu proyecto
            </a>
            <Link className="lnk" href="/informe-de-muestra">
              Ver informe de muestra
            </Link>
          </div>
        </div>
        <ol className="steps" role="list">
          {STEPS.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="n" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
