"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { PropsWithChildren } from "react";

/**
 * Modo oscuro (el de siempre) y modo claro suave. Al entrar se ve el oscuro; el botón de la cabecera guarda la
 * elección en este navegador. Las clases de <html> son `t-dark` y `t-light` (las paletas están en app/globals.css).
 */
export default function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <NextThemesProvider attribute="class" value={{ dark: "t-dark", light: "t-light" }} defaultTheme="dark" enableSystem={false}>
      {children}
    </NextThemesProvider>
  );
}
