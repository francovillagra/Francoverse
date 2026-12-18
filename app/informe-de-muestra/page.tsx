import type { Metadata } from "next";
import Link from "next/link";
import Back from "@/components/term/Back";
import Prompt from "@/components/term/Prompt";

export const metadata: Metadata = {
  title: "Informe de muestra | Franco Villagra",
  description:
    "Informe de muestra de una revisión de seguridad real: una API de autenticación en Next.js y Supabase, con cada hallazgo, su evidencia y cómo corregirlo.",
  alternates: { canonical: "/informe-de-muestra" },
};

// Informe de una revisión real de un proyecto propio (Login seguro), tal como se le entrega a un cliente.
// Los textos salen del informe revisado por Franco el 16/12/2026. Si se corrige un hallazgo, se actualiza acá también.

type Finding = { id: string; sev: "Media" | "Baja"; title: string; effort: "S" | "M"; status: string };

const FINDINGS: Finding[] = [
  { id: "H-01", sev: "Media", title: "Los despliegues de prueba usaban los secretos y la base de producción", effort: "S", status: "Corregido el 16/12/2026" },
  { id: "H-02", sev: "Baja", title: "El login tarda distinto si el correo existe o no", effort: "S", status: "Abierto" },
  { id: "H-03", sev: "Baja", title: "La API se conecta a la base con el usuario administrador", effort: "M", status: "Abierto" },
  { id: "H-04", sev: "Baja", title: "Los roles públicos de la base conservaban todos los permisos sobre las tablas", effort: "S", status: "Corregido el 16/12/2026" },
  { id: "H-05", sev: "Baja", title: "La página de inicio permite scripts en línea en su política de contenido", effort: "S", status: "Abierto" },
  { id: "H-06", sev: "Baja", title: "Dependencias de desarrollo con avisos y el ORM una versión mayor atrás", effort: "M", status: "Abierto" },
  { id: "H-07", sev: "Media", title: "Next.js con 7 avisos de seguridad moderados", effort: "S", status: "Corregido el 15/12/2026" },
];

const INDEX = [
  ["resumen", "1. Resumen para quien decide"],
  ["alcance", "2. Alcance y autorización"],
  ["metodologia", "3. Metodología"],
  ["vistazo", "4. Hallazgos de un vistazo"],
  ["detalle", "5. Hallazgos en detalle"],
  ["bien-hecho", "6. Lo que está bien hecho"],
  ["limites", "7. Límites de esta revisión y cómo sigue"],
] as const;

function Meta({ sev, effort, status }: { sev: string; effort: string; status?: string }) {
  return (
    <p className="rep-meta">
      <strong>Severidad:</strong> {sev} · <strong>Esfuerzo:</strong> {effort}
      {status ? (
        <>
          {" "}
          · <strong>Estado:</strong> {status}
        </>
      ) : null}
    </p>
  );
}

export default function InformeDeMuestraPage() {
  return (
    <main id="contenido" className="term">
      <Back />
      <Prompt cmd="cat informe-de-muestra.md" />
      <article className="rep">
        <p className="folio">Anexo · Informe de muestra</p>
        <h1 className="h2">Revisión de seguridad de una API de autenticación</h1>

        <p className="rep-notice">
          <strong>Informe de muestra.</strong> Es una revisión real hecha sobre un proyecto propio del autor, que la autorizó como dueño
          del sistema. Muestra cómo se entrega el trabajo a un cliente. No contiene datos de clientes ni de usuarios reales, y se omiten
          identificadores de la nube y valores de configuración.
        </p>

        <dl className="facts">
          <div>
            <dt>Sistema revisado</dt>
            <dd>&quot;Login seguro&quot;, una API REST de autenticación y autorización (registro, inicio de sesión, sesiones y roles)</dd>
          </div>
          <div>
            <dt>Demo pública</dt>
            <dd>
              <a className="rep-link" href="https://auth-api-security.vercel.app/demo">
                auth-api-security.vercel.app/demo
              </a>
              , con datos inventados
            </dd>
          </div>
          <div>
            <dt>Tecnologías</dt>
            <dd>Next.js 16 · TypeScript · Prisma · PostgreSQL en Supabase · Vercel · Upstash Redis</dd>
          </div>
          <div>
            <dt>Tipo de revisión</dt>
            <dd>Revisión de seguridad antes del lanzamiento, con acceso al código y sin pruebas intrusivas</dd>
          </div>
          <div>
            <dt>Fecha</dt>
            <dd>16 de diciembre de 2026</dd>
          </div>
          <div>
            <dt>Realizada por</dt>
            <dd>Franco Villagra · Pentester web y desarrollador full stack</dd>
          </div>
        </dl>

        <nav className="rep-index" aria-label="Secciones del informe">
          <p className="f-label">Índice</p>
          <ol role="list">
            {INDEX.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 1 */}
        <section aria-labelledby="resumen">
          <h2 className="rep-h2" id="resumen">
            1. Resumen para quien decide
          </h2>
          <p>
            <strong>
              La API está en condiciones de lanzarse: no se encontraron fallas de severidad alta, y las dos de severidad media se
              corrigieron durante la revisión.
            </strong>{" "}
            Las cuentas están bien protegidas. Las contraseñas se guardan cifradas, las sesiones se pueden cerrar y revocar, y los permisos
            de administrador se verifican en cada pedido.
          </p>
          <p>
            Lo más importante era que las versiones de prueba tenían a mano las mismas llaves y la misma base que el sistema real (H-01).
            Se separaron y se cambiaron las llaves de producción el 16/12/2026. Los cuatro puntos abiertos son de endurecimiento: no abren
            una puerta hoy, pero reducen el daño si algo falla mañana.
          </p>
          <div className="rep-scroll">
            <table className="rep-table">
              <thead>
                <tr>
                  <th scope="col">Severidad</th>
                  <th scope="col">Abiertos</th>
                  <th scope="col">Corregidos durante la revisión</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Alta</th>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <th scope="row">Media</th>
                  <td>0</td>
                  <td>2 (H-01, H-07)</td>
                </tr>
                <tr>
                  <th scope="row">Baja</th>
                  <td>4</td>
                  <td>1 (H-04)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Tiempo estimado para cerrar todo lo abierto: entre 1 y 2 días de trabajo de quien conoce el código. El punto que convenía
            resolver antes de lanzar (H-04) se corrigió el 16/12/2026.
          </p>
        </section>

        {/* 2 */}
        <section aria-labelledby="alcance">
          <h2 className="rep-h2" id="alcance">
            2. Alcance y autorización
          </h2>
          <p>
            <strong>Autorización.</strong> El dueño del sistema autorizó la revisión y dio acceso de lectura al código, al proyecto en
            Vercel y a la base en Supabase. Con un cliente, este punto se firma por escrito antes de empezar e indica qué se puede tocar y
            qué no.
          </p>
          <h3 className="rep-h3">Dentro del alcance</h3>
          <ul className="rep-list">
            <li>
              El código de la versión publicada en producción: rutas de la API, autenticación, manejo de sesiones, roles, validación de
              entradas y cabeceras de seguridad.
            </li>
            <li>La configuración de despliegue en Vercel que se puede ver sin leer secretos.</li>
            <li>
              La base PostgreSQL en Supabase: Row Level Security, permisos de los roles y asesor de seguridad, solo con consultas de
              lectura.
            </li>
            <li>Las dependencias declaradas en el proyecto.</li>
            <li>Las respuestas del sitio publicado a pedidos sin credenciales.</li>
          </ul>
          <h3 className="rep-h3">Fuera del alcance</h3>
          <ul className="rep-list">
            <li>Ataques de fuerza bruta, denegación de servicio o cualquier prueba que pudiera cortar el servicio.</li>
            <li>
              Cambios en la base, en la configuración o en el código durante la revisión. La revisión solo lee y recomienda; cada
              corrección la aprueba el dueño.
            </li>
            <li>Datos de usuarios: no se leyeron filas de las tablas de usuarios ni de sesiones.</li>
            <li>El frontend de terceros que consuma la API y la infraestructura propia de Vercel, Supabase y Upstash.</li>
          </ul>
        </section>

        {/* 3 */}
        <section aria-labelledby="metodologia">
          <h2 className="rep-h2" id="metodologia">
            3. Metodología
          </h2>
          <p>
            La revisión sigue los puntos de control de OWASP para APIs (autenticación, autorización por objeto y por función, exposición
            de datos, límites de uso y configuración), adaptados a una app Next.js con Supabase.
          </p>
          <ol className="rep-list rep-ol">
            <li>
              <strong>Lectura del código:</strong> cada ruta de la API, la librería de autenticación, el proxy que aplica el límite de
              intentos y CORS, los esquemas de validación, la configuración de cabeceras, el esquema de la base y los flujos de CI.
            </li>
            <li>
              <strong>Configuración en la nube, en solo lectura:</strong> estado del despliegue en Vercel, Row Level Security y permisos
              de cada rol en la base, y asesor de seguridad de Supabase.
            </li>
            <li>
              <strong>Verificación en el sitio publicado:</strong> pedidos sin credenciales para confirmar cabeceras de seguridad,
              política de caché y respuesta a accesos sin token.
            </li>
            <li>
              <strong>Dependencias:</strong> auditoría de paquetes separando lo que llega a producción de lo que solo se usa al
              desarrollar.
            </li>
            <li>
              <strong>Confirmación de cada hallazgo:</strong> todo lo que figura en el informe se vio en el código, en la configuración o
              en una respuesta real. Lo que depende de un dato que no se pudo ver queda marcado como &quot;a confirmar&quot;.
            </li>
          </ol>
          <h3 className="rep-h3">Cómo leer las severidades</h3>
          <ul className="rep-list">
            <li>
              <strong>Alta:</strong> permite entrar sin autorización o tomar control de datos con poco esfuerzo. Se corrige antes de
              lanzar.
            </li>
            <li>
              <strong>Media:</strong> debilita una defensa importante o expone información. Se corrige antes de lanzar o en la primera
              semana.
            </li>
            <li>
              <strong>Baja:</strong> endurecimiento y buenas prácticas. Reduce el daño si otra defensa falla.
            </li>
          </ul>
          <p>
            <strong>Esfuerzo</strong> (para quien conoce el código): <strong>S</strong> hasta 1 hora · <strong>M</strong> hasta medio
            día · <strong>L</strong> de 1 a 2 días.
          </p>
        </section>

        {/* 4 */}
        <section aria-labelledby="vistazo">
          <h2 className="rep-h2" id="vistazo">
            4. Hallazgos de un vistazo
          </h2>
          <div className="rep-scroll">
            <table className="rep-table">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Severidad</th>
                  <th scope="col">Hallazgo</th>
                  <th scope="col">Esfuerzo</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {FINDINGS.map((f) => (
                  <tr key={f.id}>
                    <th scope="row" className="mono">
                      <a href={`#${f.id.toLowerCase()}`}>{f.id}</a>
                    </th>
                    <td>{f.sev}</td>
                    <td>{f.title}</td>
                    <td>{f.effort}</td>
                    <td className={f.status === "Abierto" ? undefined : "rep-ok"}>{f.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="rep-h3">Plan de corrección priorizado</h3>
          <div className="rep-scroll">
            <table className="rep-table">
              <thead>
                <tr>
                  <th scope="col">Cuándo</th>
                  <th scope="col">Qué hacer</th>
                  <th scope="col">Hallazgos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Antes de lanzar</th>
                  <td>Quitar a los roles públicos los permisos que no usan. Hecho el 16/12/2026.</td>
                  <td>H-04</td>
                </tr>
                <tr>
                  <th scope="row">Primera semana</th>
                  <td>Igualar el tiempo del login y quitar los scripts en línea de la política de contenido.</td>
                  <td>H-02, H-05</td>
                </tr>
                <tr>
                  <th scope="row">Primeras dos semanas</th>
                  <td>
                    Crear un usuario de base con permisos mínimos para la API. Actualizar las herramientas de desarrollo y planificar el
                    salto de versión del ORM.
                  </td>
                  <td>H-03, H-06</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5 */}
        <section aria-labelledby="detalle">
          <h2 className="rep-h2" id="detalle">
            5. Hallazgos en detalle
          </h2>

          <div className="rep-finding" id="h-01">
            <h3 className="rep-h3">H-01 · Los despliegues de prueba usaban los secretos y la base de producción (corregido)</h3>
            <Meta sev="Media" effort="S" status="corregido el 16/12/2026" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> las 7 variables de entorno del proyecto en Vercel, entre ellas los dos secretos de firma
                de tokens, la conexión a la base y el token de Upstash, se aplicaban tanto a producción como al entorno de vista previa
                (Preview). El proyecto tiene un bot de actualizaciones de dependencias, y cada propuesta del bot genera un despliegue de
                vista previa. Además, Vercel instala con <code>npm install</code> en lugar de <code>npm ci</code>.
              </li>
              <li>
                <strong>Por qué importa:</strong> cada despliegue instala paquetes y puede ejecutar sus scripts de instalación. Si una
                dependencia llegara comprometida, ese despliegue tendría a mano las llaves para firmar un token de administrador y la
                conexión a la base con permisos totales (ver H-03). Es poco probable, pero el impacto sería completo.
              </li>
              <li>
                <strong>Evidencia:</strong> panel de variables de entorno de Vercel, revisado por el dueño del sistema el 16/12/2026:
                JWT_SECRET, JWT_REFRESH_SECRET y DATABASE_URL marcadas &quot;Production and Preview&quot;; <code>vercel.json</code> con{" "}
                <code>&quot;installCommand&quot;: &quot;npm install&quot;</code>.
              </li>
              <li>
                <strong>Recomendación:</strong> cargar en Preview secretos propios y una base descartable, o ninguna base. Rotar los
                secretos de producción después de separarlos. Cambiar la instalación a <code>npm ci</code>, que respeta el archivo de
                bloqueo tal cual.
              </li>
              <li>
                <strong>Qué se hizo:</strong> el 16/12/2026 se separaron los secretos de firma por entorno, con valores nuevos para
                producción y otros propios para pruebas, y la conexión a la base quedó solo en producción. Producción se volvió a desplegar
                y la API responde normalmente. Queda pendiente cambiar la instalación a <code>npm ci</code>.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-02">
            <h3 className="rep-h3">H-02 · El login tarda distinto si el correo existe o no</h3>
            <Meta sev="Baja" effort="S" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> el login compara siempre la contraseña contra un hash, aunque el correo no exista, lo
                cual está bien. Pero la búsqueda del usuario hace una consulta si el correo existe y dos si no existe. La segunda es una
                búsqueda sin distinguir mayúsculas, pensada para cuentas viejas.
              </li>
              <li>
                <strong>Por qué importa:</strong> la consulta extra agrega un viaje a la base solo cuando el correo no existe. Con
                suficientes mediciones, alguien podría saber qué correos tienen cuenta. El impacto es bajo, porque el registro ya responde
                409 cuando un correo existe. La página pública de la API decía que el login no revelaba si un correo existe &quot;ni por
                el tiempo&quot;. Esa frase se corrigió el 16/12/2026.
              </li>
              <li>
                <strong>Evidencia:</strong> <code>lib/users.ts</code>, función de búsqueda por correo:
              </li>
            </ul>
            <pre className="code">{`const exact = await prisma.user.findUnique({ where: { email } });
if (exact) return exact;

const legacy = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } });`}</pre>
            <ul className="rep-list">
              <li>
                <strong>Recomendación:</strong> pasar una sola vez a minúsculas los correos viejos y quitar la segunda consulta. Si no se
                puede migrar, hacer siempre las dos consultas.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-03">
            <h3 className="rep-h3">H-03 · La API se conecta a la base con el usuario administrador</h3>
            <Meta sev="Baja" effort="M" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> la base no tiene un usuario propio para la API. Los únicos usuarios que pueden iniciar
                sesión son <code>postgres</code> y los internos de Supabase, así que la API usa <code>postgres</code>, que pasa por encima
                de Row Level Security.
              </li>
              <li>
                <strong>Por qué importa:</strong> la API solo necesita leer y escribir dos tablas. Si la conexión se filtrara (por
                ejemplo, por H-01), quien la tenga podría leer y borrar toda la base, no solo esas dos tablas.
              </li>
              <li>
                <strong>Evidencia:</strong> consulta de lectura a <code>pg_roles</code> el 16/12/2026: ningún rol de inicio de sesión
                propio de la aplicación; <code>postgres</code> con permiso para saltear RLS.
              </li>
              <li>
                <strong>Recomendación:</strong> crear un usuario solo para la API, con lectura y escritura en sus dos tablas, y dejar{" "}
                <code>postgres</code> para las migraciones.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-04">
            <h3 className="rep-h3">H-04 · Los roles públicos de la base conservaban todos los permisos sobre las tablas (corregido)</h3>
            <Meta sev="Baja" effort="S" status="corregido el 16/12/2026" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> las 4 tablas del esquema público tienen Row Level Security activo y ninguna política,
                así que los roles públicos de Supabase (<code>anon</code> y <code>authenticated</code>) no pueden leer ni escribir filas.
                Pero esos roles siguen teniendo todos los permisos sobre las tablas, incluido <code>TRUNCATE</code>, y las tablas nuevas
                los reciben por defecto.
              </li>
              <li>
                <strong>Por qué importa:</strong> RLS filtra filas, no operaciones, y <code>TRUNCATE</code> no pasa por RLS. La API
                pública de Supabase no ofrece esa operación, así que hoy no hay una vía práctica para usarla. El riesgo es a futuro: una
                tabla nueva creada sin activar RLS quedaría abierta para leer y escribir a cualquiera con la clave pública del proyecto.
              </li>
              <li>
                <strong>Evidencia:</strong> consultas de lectura al catálogo el 16/12/2026: RLS activo y 0 políticas en las 4 tablas;{" "}
                <code>anon</code> con <code>SELECT</code> y <code>TRUNCATE</code>, <code>authenticated</code> con <code>INSERT</code>, en
                las 4. El asesor de seguridad de Supabase solo marca &quot;RLS activo sin políticas&quot;, que acá es lo esperado.
              </li>
              <li>
                <strong>Recomendación:</strong> quitar esos permisos, porque la API no usa la API pública de Supabase, y cambiar los
                permisos por defecto para las tablas y secuencias nuevas:
              </li>
            </ul>
            <pre className="code">{`revoke all on all tables in schema public from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated;`}</pre>
            <ul className="rep-list">
              <li>
                <strong>Qué se hizo:</strong> el 16/12/2026 se aplicaron estos cambios en la base de producción. Los roles públicos ya
                no tienen ningún permiso sobre las 4 tablas y las tablas nuevas no los reciben. El usuario de la API conserva sus permisos
                y la API sigue respondiendo normalmente.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-05">
            <h3 className="rep-h3">H-05 · La página de inicio permite scripts en línea en su política de contenido</h3>
            <Meta sev="Baja" effort="S" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> la política de seguridad de contenido (CSP) de las páginas incluye{" "}
                <code>script-src &apos;self&apos; &apos;unsafe-inline&apos;</code>. Las rutas de la API tienen una política estricta que
                no carga nada.
              </li>
              <li>
                <strong>Por qué importa:</strong> las páginas son estáticas y no muestran datos de usuarios, así que hoy no hay por dónde
                inyectar un script. La regla queda floja para el día en que una página muestre algo dinámico.
              </li>
              <li>
                <strong>Evidencia:</strong> cabecera recibida del sitio publicado el 16/12/2026:
              </li>
            </ul>
            <pre className="code">{`content-security-policy: default-src 'self'; script-src 'self' 'unsafe-inline'; ...`}</pre>
            <ul className="rep-list">
              <li>
                <strong>Recomendación:</strong> reemplazar <code>unsafe-inline</code> por nonces o hashes de los scripts que inserta
                Next.js.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-06">
            <h3 className="rep-h3">H-06 · Dependencias de desarrollo con avisos y el ORM una versión mayor atrás</h3>
            <Meta sev="Baja" effort="M" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> entre las dependencias de desarrollo hay un aviso crítico (<code>cross-spawn</code>, que
                llega por la herramienta de lint y afecta a Windows) y varios moderados. El ORM (Prisma) está en la versión 5 y hay una
                versión mayor más nueva. El bot de actualizaciones está configurado para ignorar los saltos de versión mayor, así que ese
                cambio no va a llegar solo.
              </li>
              <li>
                <strong>Por qué importa:</strong> las dependencias de desarrollo no llegan a producción, pero sí corren en la computadora
                de quien desarrolla y en el CI. Una versión mayor atrasada se vuelve más cara de actualizar con cada mes.
              </li>
              <li>
                <strong>Evidencia:</strong> <code>package.json</code> con <code>prisma</code> <code>^5.22.0</code>; configuración del bot
                con los saltos mayores ignorados; auditoría completa del 11/12/2026, donde los avisos de desarrollo eran el crítico de
                cross-spawn y varios moderados de las herramientas de lint.
              </li>
              <li>
                <strong>Recomendación:</strong> actualizar las herramientas de lint y planificar el salto del ORM en una entrega propia,
                con las pruebas de integración contra PostgreSQL real como red.
              </li>
            </ul>
          </div>

          <div className="rep-finding" id="h-07">
            <h3 className="rep-h3">H-07 · Next.js con 7 avisos de seguridad moderados (corregido)</h3>
            <Meta sev="Media" effort="S" status="corregido el 15/12/2026" />
            <ul className="rep-list">
              <li>
                <strong>Qué se encontró:</strong> la versión publicada de Next.js (16.4.1) acumulaba 7 avisos moderados. La mayoría
                dependía de funciones que esta API no usa, pero actualizar costaba menos que demostrar aviso por aviso que no aplicaba.
              </li>
              <li>
                <strong>Qué se hizo:</strong> se actualizó a 16.5.1. Las pruebas, el build, las pruebas de integración y la auditoría de
                dependencias de producción pasaron en el CI, y la versión nueva está publicada en producción.
              </li>
            </ul>
          </div>

          <h3 className="rep-h3">Otras observaciones (sin severidad)</h3>
          <ul className="rep-list">
            <li>
              <strong>Límite de intentos compartido:</strong> el límite de 5 pedidos cada 10 segundos por IP cuenta junto el login, el
              registro, la renovación y el cierre de sesión. Un cliente que renueva tokens seguido puede quedarse sin intentos de login.
            </li>
            <li>
              <strong>Tabla sin uso:</strong> la base tiene una tabla (<code>posts</code>) que el esquema actual ya no declara. Conviene
              borrarla para guardar solo lo necesario.
            </li>
            <li>
              <strong>IPs en los registros:</strong> el aviso de límite excedido guarda la IP del cliente. Es útil para investigar, pero es
              un dato personal: conviene definir cuánto tiempo se guardan esos registros.
            </li>
            <li>
              <strong>CORS abierto en la página de inicio:</strong> la página estática responde con{" "}
              <code>Access-Control-Allow-Origin: *</code>. No expone nada, porque es pública y no tiene datos, y la API no envía esa
              cabecera.
            </li>
            <li>
              <strong>Upstash compartido con pruebas:</strong> el token de Upstash sigue en producción y en pruebas, así que una versión de
              prueba puede tocar los contadores del límite de intentos de producción. Conviene darle a pruebas su propia base de Redis o
              ninguna.
            </li>
          </ul>
        </section>

        {/* 6 */}
        <section aria-labelledby="bien-hecho">
          <h2 className="rep-h2" id="bien-hecho">
            6. Lo que está bien hecho
          </h2>
          <p>Un informe que solo marca problemas no ayuda a decidir. Estas prácticas ya están bien resueltas y conviene mantenerlas:</p>
          <ul className="rep-list">
            <li>
              <strong>Tokens firmados con reglas fijas:</strong> el algoritmo de firma está fijado, y cada token lleva emisor,
              destinatario e identificador propio, que la API verifica.
            </li>
            <li>
              <strong>Secretos controlados al arrancar:</strong> la aplicación no levanta si falta un secreto o es demasiado corto.
            </li>
            <li>
              <strong>Sesiones que se pueden cortar:</strong> los tokens de renovación sirven una sola vez, rotan en cada uso y, si alguien
              reusa uno viejo, se cierran todas las sesiones de esa cuenta.
            </li>
            <li>
              <strong>Permisos leídos en cada pedido:</strong> el rol del usuario se toma de la base en cada pedido, no del token, así que
              un cambio de rol vale al instante. La API distingue bien entre &quot;no identificado&quot; (401) y &quot;sin permiso&quot;
              (403).
            </li>
            <li>
              <strong>Entradas validadas:</strong> cada cuerpo se valida con un esquema estricto, con tope de 8 KB y respuestas claras para
              formato inválido (400), tamaño excesivo (413) y tipo de contenido equivocado (415).
            </li>
            <li>
              <strong>Cabeceras de seguridad completas:</strong> HSTS, protección contra marcos, <code>nosniff</code>, políticas de
              referencia y de permisos, y respuestas de la API que no se guardan en caché.
            </li>
            <li>
              <strong>Integración continua seria:</strong> cada cambio pasa lint, tipos, pruebas unitarias, pruebas de integración contra
              un PostgreSQL real y una auditoría de dependencias de producción.
            </li>
            <li>
              <strong>Sin secretos en el repositorio:</strong> no hay archivos <code>.env</code> con valores reales en la versión
              revisada.
            </li>
          </ul>
          <h3 className="rep-h3">Correcciones de una revisión anterior, verificadas</h3>
          <p>Una revisión de octubre había dejado 10 puntos. Los 10 siguen corregidos al 16/12/2026:</p>
          <ul className="rep-list">
            <li>Se quitaron los secretos de ejemplo que servían para firmar tokens.</li>
            <li>Las sesiones ahora se pueden revocar.</li>
            <li>Row Level Security está activo en todas las tablas públicas.</li>
            <li>El login compara siempre contra un hash, exista o no el correo (queda el detalle de H-02).</li>
            <li>El rol se lee de la base y no del token.</li>
            <li>Hay un límite de intentos por IP en las rutas de autenticación.</li>
            <li>Los correos y demás entradas se normalizan antes de usarse.</li>
            <li>Los tokens llevan emisor, destinatario e identificador.</li>
            <li>CORS usa una lista explícita de orígenes.</li>
            <li>Los mensajes de error, la caché y los registros ya no exponen datos internos.</li>
          </ul>
        </section>

        {/* 7 */}
        <section aria-labelledby="limites">
          <h2 className="rep-h2" id="limites">
            7. Límites de esta revisión y cómo sigue
          </h2>
          <h3 className="rep-h3">Lo que esta revisión no cubre</h3>
          <ul className="rep-list">
            <li>No es un pentest completo: no hubo pruebas activas contra el sistema publicado, ni fuerza bruta, ni carga.</li>
            <li>
              La base se revisó solo con consultas de lectura. El único cambio en la base fue el arreglo de H-04, aplicado después con
              autorización del dueño.
            </li>
            <li>Las variables de entorno de Vercel se revisaron solo por el entorno al que se aplican, sin ver sus valores.</li>
            <li>
              Las cifras de la auditoría completa de dependencias son del 11/12/2026. La auditoría de producción del CI es del 15/12/2026.
            </li>
            <li>Las pruebas del proyecto no se corrieron en esta revisión; se tomó el resultado del CI.</li>
          </ul>
          <h3 className="rep-h3">Cómo trabajo en una revisión</h3>
          <ol className="rep-list rep-ol">
            <li>
              <strong>Acceso:</strong> pido acceso de solo lectura al código, a la base y a la plataforma de despliegue, con un acuerdo de
              confidencialidad firmado.
            </li>
            <li>
              <strong>Revisión:</strong> leo el código y la configuración, y hago pruebas no intrusivas acordadas de antemano.
            </li>
            <li>
              <strong>Aviso inmediato:</strong> si encuentro algo grave, lo aviso en privado ese mismo día, sin esperar al informe.
            </li>
            <li>
              <strong>Informe:</strong> entrego un informe como este, con los hallazgos ordenados por lo que conviene hacer primero.
            </li>
            <li>
              <strong>Llamada:</strong> repasamos juntos el plan de corrección y respondo dudas.
            </li>
          </ol>
          <p>Plazo habitual de entrega: 7 días hábiles.</p>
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
