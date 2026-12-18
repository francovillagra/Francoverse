import type { Metadata } from "next";
import Link from "next/link";
import Back from "@/components/term/Back";
import Prompt from "@/components/term/Prompt";

export const metadata: Metadata = {
  title: "Informe de muestra | Franco Villagra",
  description:
    "Informe de muestra de una revisión de seguridad real: una API de autenticación en Next.js y Supabase, con cada hallazgo, su gravedad y cómo corregirlo.",
  alternates: { canonical: "/informe-de-muestra" },
};

// Versión corta del informe de una revisión real de un proyecto propio (Login seguro), revisado por Franco el 16/12/2026.
// Si se corrige un hallazgo, se actualiza acá también.

type Finding = { id: string; sev: "Media" | "Baja"; title: string; fix: string; status: string };

const FINDINGS: Finding[] = [
  {
    id: "H-01",
    sev: "Media",
    title: "Las versiones de prueba usaban las llaves y la base de producción",
    fix: "Se separaron por entorno y se cambiaron las llaves de producción.",
    status: "Corregido",
  },
  {
    id: "H-02",
    sev: "Baja",
    title: "El login tarda distinto si el correo existe o no",
    fix: "Hacer siempre la misma cantidad de consultas a la base.",
    status: "Abierto",
  },
  {
    id: "H-03",
    sev: "Baja",
    title: "La API se conecta a la base con el usuario administrador",
    fix: "Crear un usuario solo para la API, con acceso a sus dos tablas.",
    status: "Abierto",
  },
  {
    id: "H-04",
    sev: "Baja",
    title: "Los roles públicos de la base tenían permisos que no usaban",
    fix: "Se quitaron esos permisos, también para las tablas nuevas.",
    status: "Corregido",
  },
  {
    id: "H-05",
    sev: "Baja",
    title: "La página de inicio permite scripts en línea",
    fix: "Reemplazar esa regla por hashes de los scripts propios.",
    status: "Abierto",
  },
  {
    id: "H-06",
    sev: "Baja",
    title: "Herramientas de desarrollo con avisos y el ORM una versión atrás",
    fix: "Actualizarlas y planificar el salto de versión del ORM.",
    status: "Abierto",
  },
  {
    id: "H-07",
    sev: "Media",
    title: "Next.js con 7 avisos de seguridad moderados",
    fix: "Se actualizó a una versión sin esos avisos.",
    status: "Corregido",
  },
];

export default function InformeDeMuestraPage() {
  return (
    <main id="contenido" className="term">
      <Back />
      <Prompt cmd="cat informe-de-muestra.md" />
      <article className="rep">
        <p className="folio">Informe de muestra</p>
        <h1 className="h2">Revisión de seguridad de una API de autenticación</h1>

        <p className="rep-notice">
          Revisión real de un proyecto propio, autorizada por su dueño. No contiene datos de clientes ni de usuarios reales. Es una versión
          corta: el informe que recibe el cliente trae además la evidencia y los pasos para corregir cada hallazgo.
        </p>

        <dl className="facts">
          <div>
            <dt>Sistema</dt>
            <dd>
              API de registro e inicio de sesión (
              <a className="rep-link" href="https://auth-api-security.vercel.app/demo" target="_blank" rel="noopener noreferrer">
                ver demo
              </a>
              )
            </dd>
          </div>
          <div>
            <dt>Tecnologías</dt>
            <dd>Next.js · Prisma · PostgreSQL en Supabase · Vercel</dd>
          </div>
          <div>
            <dt>Fecha</dt>
            <dd>16 de diciembre de 2026</dd>
          </div>
        </dl>

        <section aria-labelledby="resumen">
          <h2 className="rep-h2" id="resumen">
            Resumen
          </h2>
          <p>
            <strong>La API está lista para lanzarse.</strong> No hay fallas graves, y las dos de gravedad media se corrigieron durante la
            revisión. Los cuatro puntos abiertos son de refuerzo y se cierran en 1 o 2 días de trabajo.
          </p>
        </section>

        <section aria-labelledby="hallazgos">
          <h2 className="rep-h2" id="hallazgos">
            Hallazgos
          </h2>
          <ul className="rep-findings">
            {FINDINGS.map((f) => (
              <li key={f.id}>
                <p className="rep-meta">
                  {f.id} · {f.sev} ·{" "}
                  <span className={f.status === "Corregido" ? "rep-ok" : undefined}>{f.status}</span>
                </p>
                <p className="rep-ftitle">{f.title}</p>
                <p>{f.fix}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bien">
          <h2 className="rep-h2" id="bien">
            Lo que está bien hecho
          </h2>
          <ul className="rep-list">
            <li>Las sesiones se pueden cortar, y reusar un token viejo cierra todas las sesiones de la cuenta.</li>
            <li>Los permisos se leen de la base en cada pedido, así que un cambio de rol vale al instante.</li>
            <li>Cada cambio pasa pruebas contra una base real antes de publicarse.</li>
          </ul>
        </section>

        <section aria-labelledby="alcance">
          <h2 className="rep-h2" id="alcance">
            Alcance
          </h2>
          <p>
            Revisé el código, la configuración de la nube y la base, sin pruebas que pudieran cortar el servicio y sin leer datos de usuarios.
          </p>
        </section>

        <p className="rep-sign">Franco Villagra · Pentester web y desarrollador full stack</p>

        <div className="acts">
          <Link className="btn" href="/contacto">
            Contame tu proyecto
          </Link>
          <Link className="lnk" href="/servicio">
            Volver a Servicios
          </Link>
        </div>
      </article>
    </main>
  );
}
