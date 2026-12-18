import Link from "next/link";

type Props = {
  title: string;
  detail: string;
  href: string;
  /** Resaltado fijo: se usa para el servicio, que es lo que se ofrece. */
  top?: boolean;
  /** Archivo para descargar (por ejemplo, el CV). */
  download?: string;
};

/** Un renglón de la lista estilo `ls`: título en mayúsculas, una línea de detalle y una flecha. */
export default function Row({ title, detail, href, top = false, download }: Props) {
  const inner = (
    <>
      <span className="g" aria-hidden="true">
        &gt;
      </span>
      <span>
        {title}
        <small>{detail}</small>
      </span>
      <span className="ar" aria-hidden="true">
        →
      </span>
    </>
  );

  return (
    <li>
      {download ? (
        <a href={href} download={download} className={top ? "top" : undefined}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={top ? "top" : undefined}>
          {inner}
        </Link>
      )}
    </li>
  );
}
