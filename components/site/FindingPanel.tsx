"use client";

import { useEffect, useRef, useState } from "react";
import { CrossMark, TickMark } from "./Marks";
import { BoxStamp } from "./Stamp";

// Pasado este tiempo el ejemplo pasa solo de "Antes" a "Después", una única vez; si la persona toca un botón, deja de hacerlo.
const AUTO_FLIP_MS = 2400;

/** Un hallazgo real de una revisión propia (Detector de ataques web), con el antes y el después de corregirlo. */
export default function FindingPanel() {
  const [after, setAfter] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Con "reducir movimiento" el cambio solo ocurre cuando la persona lo pide.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer.current = setTimeout(() => setAfter(true), AUTO_FLIP_MS);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const show = (value: boolean) => {
    if (timer.current) clearTimeout(timer.current);
    setAfter(value);
  };

  return (
    <>
      <div className={`panel ${after ? "is-after" : "is-before"}`}>
        <div className="panel-top">
          <p>
            <span className="fs">Fs. 1</span> Un hallazgo real
          </p>
          <div className="seg" role="group" aria-label="Estado del hallazgo">
            <button type="button" aria-pressed={!after} onClick={() => show(false)}>
              Antes
            </button>
            <button type="button" aria-pressed={after} onClick={() => show(true)}>
              Después
            </button>
          </div>
        </div>
        <div className="panel-body">
          <div className="margin">
            <CrossMark className="only-before" />
            <TickMark width={46} height={43} className="tick only-after" />
          </div>
          <div className="f">
            <BoxStamp className="only-after">Corregido</BoxStamp>
            <h2 className="f-title">Una sola petición podía dejar sin respuesta al detector (ReDoS)</h2>
            <p className="f-status only-before">Abierto, gravedad alta</p>
            <p className="f-status only-after">Corregido y verificado</p>

            <div className="only-before">
              <p className="f-label">Qué pasa</p>
              <p className="f-text">
                El Detector de ataques web analiza con expresiones regulares la URL y el user-agent de cada petición, que escribe el atacante. Un
                patrón con cuantificadores anidados retrocedía de forma cuadrática ante texto armado a propósito.
              </p>
              <p className="f-label">Evidencia (medida en el código anterior)</p>
              <pre className="code">{`GET /?q=<img<img<img<img…   32 KB, sin cerrar
patrón XSS anterior:   `}<span className="bad">0,85 s de CPU</span>{`

64 KB de espacios en una petición
análisis completo:     `}<span className="bad">6 s de CPU</span></pre>
              <p className="f-label">Corrección recomendada</p>
              <p className="f-text">Reescribir los patrones sin cuantificadores anidados y limitar el largo de cada línea.</p>
            </div>

            <div className="only-after">
              <p className="f-label">Corrección aplicada</p>
              <pre className="code">{`# Ningún patrón usa cuantificadores anidados
MAX_LINE_CHARS = 131_072   # 128 KB por línea`}</pre>
              <p className="f-label">Verificación</p>
              <p className="f-text">
                Una prueba manda cada entrada hostil con tamaño n y 8n: si el costo fuera cuadrático, crecería 64 veces; se exige
                menos de 20.
              </p>
              <pre className="code">{`test_redos.py   costo(8n) < 20 × costo(n)   ok
línea de 128 KB: decenas de milisegundos`}</pre>
            </div>
          </div>
        </div>
      </div>
      <p className="panel-foot">Hallazgo real de una revisión de mi propio proyecto, el Detector de ataques web. Está corregido y cubierto por pruebas.</p>
    </>
  );
}
