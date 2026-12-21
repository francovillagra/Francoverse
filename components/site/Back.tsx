import Link from "next/link";

export default function Back({ href = "/", label = "Volver al inicio" }: { href?: string; label?: string }) {
  return (
    <Link className="back" href={href}>
      ← {label}
    </Link>
  );
}
