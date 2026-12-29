import type { Metadata } from "next";
import { languages } from "@/lib/i18n";
import Back from "@/components/site/Back";
import ProjectGrid from "@/components/site/ProjectGrid";

export const metadata: Metadata = {
  title: "Proyectos | Franco Villagra",
  description: "Proyectos de seguridad de aplicaciones de Franco Villagra, cada uno con lo que hoy se puede comprobar. El código se comparte a pedido, bajo NDA.",
  alternates: { canonical: "/proyectos", languages: languages("/proyectos") },
};

export default function ProyectosPage() {
  return (
    <main id="contenido" className="page wide">
      <Back />
      <h1>Proyectos</h1>
      <ProjectGrid />
    </main>
  );
}
