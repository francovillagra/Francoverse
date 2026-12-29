import type { Metadata } from "next";
import { languages } from "@/lib/i18n";
import Back from "@/components/site/Back";
import RevealEmail from "@/components/site/RevealEmail";

export const metadata: Metadata = {
  title: "Contacto | Franco Villagra",
  description: "Contame qué app querés probar o construir y con qué tecnologías, y te propongo un alcance por escrito.",
  alternates: { canonical: "/contacto", languages: languages("/contacto") },
};

export default function ContactoPage() {
  return (
    <main id="contenido" className="page">
      <Back />
      <div>
        <h1>Contacto</h1>
        <p className="lead">Contame qué app querés probar o construir y con qué tecnologías, y te propongo un alcance por escrito.</p>
        <RevealEmail />
      </div>
    </main>
  );
}
