import { STATIC_EXPORT } from "@/lib/site-url";
import Socials from "./Socials";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} Franco Villagra · Buenos Aires</span>
      <Socials label="Redes, pie de página" />
      {/* Vercel Web Analytics solo existe en Vercel: en el sitio estático no se carga ni se menciona. */}
      {!STATIC_EXPORT && <span className="note">Este sitio usa Vercel Web Analytics para contar visitas.</span>}
    </footer>
  );
}
