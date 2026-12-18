import Link from "next/link";

export default function Back({ href = "/" }: { href?: string }) {
  return (
    <Link className="back" href={href}>
      ← cd ~
    </Link>
  );
}
