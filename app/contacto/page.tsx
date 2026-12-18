import type { Metadata } from "next";
import Back from "@/components/term/Back";
import Prompt from "@/components/term/Prompt";
import RevealEmail from "@/components/term/RevealEmail";

export const metadata: Metadata = {
  title: "Contacto | Franco Villagra",
  description: "Contame qué app querés probar o construir y con qué tecnologías, y te propongo un alcance por escrito.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <main id="contenido" className="term">
      <Back />
      <Prompt cmd="cat contacto.md" />
      <div className="v">
        <h1>Contacto</h1>
        <p>Contame qué app querés probar o construir y con qué tecnologías, y te propongo un alcance por escrito.</p>
        <RevealEmail />
      </div>
    </main>
  );
}
