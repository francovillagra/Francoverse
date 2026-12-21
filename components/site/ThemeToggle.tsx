"use client";

import { useTheme } from "next-themes";

/**
 * Botón para pasar de oscuro a claro y volver. Las dos etiquetas están en el HTML y la hoja de estilos muestra la que
 * corresponde según la clase de <html>, así que el texto es correcto desde el primer cuadro.
 */
export default function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <button
      type="button"
      className="mode"
      onClick={() => setTheme(document.documentElement.classList.contains("t-light") ? "dark" : "light")}
    >
      <span className="to-light">Modo claro</span>
      <span className="to-dark">Modo oscuro</span>
    </button>
  );
}
