import Link from "next/link";
import { href, UI, type Lang } from "@/lib/i18n";
import LangToggle from "./LangToggle";
import Socials from "./Socials";
import ThemeToggle from "./ThemeToggle";

/** La cabecera de todas las páginas. El nombre no es un h1: cada página tiene el suyo. */
/** `langToggle={false}` en la página 404, que no tiene una versión en el otro idioma. */
export default function SiteHeader({ lang = "es", langToggle = true }: { lang?: Lang; langToggle?: boolean }) {
  return (
    <header className="head">
      <p className="brand">
        <Link href={href(lang, "/")}>Franco Villagra</Link>
      </p>
      <div className="head-r">
        <Socials label={UI[lang].socials} />
        {langToggle && <LangToggle lang={lang} />}
        <ThemeToggle lang={lang} />
      </div>
    </header>
  );
}
