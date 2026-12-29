"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { esPath, href, LANG_KEY, UI, type Lang } from "@/lib/i18n";

/**
 * Botón ES/EN de la cabecera: lleva a la misma página en el otro idioma y guarda la elección en este navegador
 * (localStorage). La próxima vez que la persona entre, el script de <head> (lib/i18n.ts) la lleva a su idioma.
 */
export default function LangToggle({ lang }: { lang: Lang }) {
  const other: Lang = lang === "es" ? "en" : "es";
  const target = href(other, esPath(usePathname() || "/"));

  const remember = () => {
    try {
      localStorage.setItem(LANG_KEY, other);
    } catch {
      // Sin almacenamiento (modo privado estricto): el cambio de idioma funciona igual, solo no se recuerda.
    }
  };

  return (
    <Link className="mode lang" href={target} hrefLang={other} aria-label={UI[lang].langSwitch} onClick={remember}>
      {/* Ícono del mundo (dibujado acá para no sumar otra librería ni otra imagen). */}
      <svg className="globe" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
      </svg>
      <span className={lang === "es" ? "on" : undefined}>ES</span>
      <span aria-hidden="true">/</span>
      <span className={lang === "en" ? "on" : undefined}>EN</span>
    </Link>
  );
}
