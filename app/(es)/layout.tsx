import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import DocLang from "@/components/site/DocLang";

// Las páginas en español, en sus direcciones de siempre (el grupo "(es)" no aparece en la URL).
export default function EsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DocLang lang="es" />
      <a className="skip" href="#contenido">
        Ir al contenido
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
