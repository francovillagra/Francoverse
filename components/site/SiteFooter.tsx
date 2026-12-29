import { STATIC_EXPORT } from "@/lib/site-url";
import { UI, type Lang } from "@/lib/i18n";
import Socials from "./Socials";

export default function SiteFooter({ lang = "es" }: { lang?: Lang }) {
  const t = UI[lang];
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} Franco Villagra · Buenos Aires</span>
      <Socials label={t.socialsFooter} />
      {/* Vercel Web Analytics solo existe en Vercel: en el sitio estático no se carga ni se menciona. */}
      {!STATIC_EXPORT && <span className="note">{t.vercelNote}</span>}
    </footer>
  );
}
