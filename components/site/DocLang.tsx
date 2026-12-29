"use client";

import { useEffect } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Mantiene `lang` de <html> al día cuando se pasa de un idioma al otro sin recargar la página. Al entrar, ya lo pone
 * el script de <head> (lib/i18n.ts), antes de pintar.
 */
export default function DocLang({ lang }: { lang: Lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
