// Sellos de goma del legajo. Son decorativos (aria-hidden): lo que dicen ya está escrito en el texto de al lado.

/** Sello redondo de la carátula, en tinta violeta como los fechadores de las oficinas públicas. */
export function RoundStamp() {
  return (
    <svg className="stamp-round" viewBox="0 0 160 160" width="132" height="132" aria-hidden="true">
      <defs>
        <path id="sello-arco" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
      </defs>
      <circle cx="80" cy="80" r="74" />
      <circle cx="80" cy="80" r="44" />
      <text className="stamp-ring">
        <textPath href="#sello-arco" startOffset="0">
          AUDITORÍA · EVIDENCIA · VERIFICACIÓN ·
        </textPath>
      </text>
      <text className="stamp-mid" x="80" y="76" textAnchor="middle">
        F. V.
      </text>
      <text className="stamp-small" x="80" y="96" textAnchor="middle">
        8 AÑOS
      </text>
    </svg>
  );
}

/** Sello rectangular que se estampa cuando el hallazgo pasa a corregido. */
export function BoxStamp({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`stamp-box ${className}`.trim()} aria-hidden="true">
      {children}
    </span>
  );
}
