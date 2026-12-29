import type { Metadata } from "next";
import Back from "@/components/site/Back";
import ProjectGrid from "@/components/site/ProjectGrid";
import { languages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Projects | Franco Villagra",
  description: "Application security projects by Franco Villagra, each one with what can be verified today. The code is shared on request, under NDA.",
  alternates: { canonical: "/en/proyectos", languages: languages("/proyectos") },
};

export default function ProyectosEnPage() {
  return (
    <main id="contenido" className="page wide">
      <Back href="/en" label="Back to home" />
      <h1>Projects</h1>
      <ProjectGrid lang="en" />
    </main>
  );
}
