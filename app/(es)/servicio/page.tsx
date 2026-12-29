import type { Metadata } from "next";
import { languages } from "@/lib/i18n";
import Link from "next/link";
import Back from "@/components/site/Back";

export const metadata: Metadata = {
  title: "Revisión de seguridad de tu app web | Franco Villagra",
  description:
    "Pongo a prueba tu app web con técnicas de hacking ético y te entrego cada falla con su solución. El informe llega en 7 días hábiles.",
  alternates: { canonical: "/servicio", languages: languages("/servicio") },
};

const STEPS = [
  ["Alcance y autorización por escrito", "Acordamos qué se prueba, cómo y cuándo. Sin la autorización escrita del dueño de la app no hago ninguna prueba."],
  ["Reconocimiento", "Mapeo lo que la app deja ver desde afuera."],
  ["Pruebas", "Busco las fallas más comunes y graves de la web (OWASP Top 10)."],
  ["Informe", "Cada hallazgo con su gravedad, la evidencia y cómo corregirlo, más una llamada de 30 minutos."],
  ["Corrección y verificación", "Te ayudo a corregir y vuelvo a probar que cada falla quedó cerrada."],
] as const;

export default function ServicioPage() {
  return (
    <main id="contenido" className="page">
      <Back />
      <div>
        <h1>Revisión de seguridad de tu app web</h1>
        <p className="lead">
          Pongo a prueba tu app web con técnicas de hacking ético y te entrego cada falla con su solución. El informe llega en 7 días
          hábiles.
        </p>
        <ol className="steps">
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              {text}
            </li>
          ))}
        </ol>
        <p className="m">Pruebo solo lo que está dentro del alcance acordado, y nunca sobre sistemas sin permiso de su dueño.</p>

        <h2>Desarrollo seguro</h2>
        <p>
          También construyo apps con Next.js, FastAPI y Supabase, con la seguridad pensada desde el diseño: inicio de sesión, permisos
          por rol y datos protegidos.
        </p>
        <p className="m">Antecedentes: 8 años como auditor gubernamental.</p>

        <div className="btns">
          <Link className="btn fill" href="/contacto">
            Contame tu proyecto
          </Link>
          <Link className="btn" href="/informe-de-muestra">
            Ver informe de muestra
          </Link>
        </div>
      </div>
    </main>
  );
}
