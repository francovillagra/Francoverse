import Link from "next/link";
import Socials from "./Socials";
import ThemeToggle from "./ThemeToggle";

/** La cabecera de todas las páginas. El nombre no es un h1: cada página tiene el suyo. */
export default function SiteHeader() {
  return (
    <header className="head">
      <p className="name">
        <Link href="/">Franco Villagra</Link>
      </p>
      <p className="role">
        <b>Pentester Web</b> &amp; Desarrollador Full Stack
      </p>
      <p className="tag">Construyo aplicaciones web seguras y herramientas de seguridad ofensiva y defensiva.</p>
      <span className="avail">Disponible para proyectos</span>
      <Socials />
      <ThemeToggle />
    </header>
  );
}
