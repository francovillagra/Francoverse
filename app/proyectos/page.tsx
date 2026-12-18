import type { Metadata } from "next";
import Back from "@/components/term/Back";
import Prompt from "@/components/term/Prompt";
import ProjectList from "@/components/term/ProjectList";

export const metadata: Metadata = {
  title: "Proyectos | Franco Villagra",
  description: "Proyectos de seguridad de aplicaciones de Franco Villagra, cada uno con lo que hoy se puede comprobar. El código se comparte a pedido, bajo NDA.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <main id="contenido" className="term">
      <Back />
      <h1 className="sr">Proyectos</h1>
      <Prompt cmd="ls proyectos/" />
      <ProjectList />
    </main>
  );
}
