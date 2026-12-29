import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import DocLang from "@/components/site/DocLang";
import { languages } from "@/lib/i18n";

// La versión en inglés: las mismas páginas que en español, bajo /en. Reemplaza los metadatos generales de app/layout.tsx.
const TITLE = "Franco Villagra — Web pentester and full stack developer";
const DESCRIPTION =
  "Security reviews of web apps, with each finding, its evidence and its fix, and secure app development with Next.js, FastAPI and Supabase. Projects and CV.";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Franco Villagra, web pentester and full stack developer. Security reviews of web apps and secure app development with Next.js, FastAPI and Supabase. Projects and CV.",
  keywords: [
    "Franco Villagra",
    "web pentester",
    "penetration testing",
    "ethical hacking",
    "web application security",
    "AppSec",
    "security review",
    "full stack developer",
    "Next.js",
    "Supabase",
    "FastAPI",
    "TypeScript",
    "portfolio",
    "Buenos Aires",
    "Argentina",
  ],
  alternates: { canonical: "/en", languages: languages("/") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/en",
    siteName: "Franco Villagra Portfolio",
    locale: "en_US",
    alternateLocale: ["es_AR"],
    type: "website",
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png?v=2"],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DocLang lang="en" />
      <a className="skip" href="#contenido">
        Skip to content
      </a>
      <SiteHeader lang="en" />
      {children}
      <SiteFooter lang="en" />
    </>
  );
}
