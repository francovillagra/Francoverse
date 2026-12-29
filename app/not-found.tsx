import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

// Página 404 (out/404.html en el sitio estático). Va fuera de los dos idiomas, así que lleva su propia cabecera y pie
// y el aviso en los dos.
export default function NotFound() {
  return (
    <>
      <SiteHeader langToggle={false} />
      <main id="contenido" className="page">
        <div>
          <h1>Esta página no existe</h1>
          <p lang="en">This page doesn&apos;t exist.</p>
          <div className="btns">
            <Link className="btn fill" href="/">
              Ir al inicio
            </Link>
            <Link className="btn" href="/en" hrefLang="en" lang="en">
              Go to home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
