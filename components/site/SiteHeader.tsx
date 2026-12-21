import Link from "next/link";
import Socials from "./Socials";
import ThemeToggle from "./ThemeToggle";

/** La cabecera de todas las páginas. El nombre no es un h1: cada página tiene el suyo. */
export default function SiteHeader() {
  return (
    <header className="head">
      <p className="brand">
        <Link href="/">Franco Villagra</Link>
      </p>
      <div className="head-r">
        <Socials />
        <ThemeToggle />
      </div>
    </header>
  );
}
