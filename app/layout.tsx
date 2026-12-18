// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import SiteHeader from "@/components/term/SiteHeader";
import SiteFooter from "@/components/term/SiteFooter";
import { SITE_URL, STATIC_EXPORT } from "@/lib/site-url";
import { CF_BEACON_SRC, CF_WEB_ANALYTICS_TOKEN } from "@/lib/analytics";

// Letra de terminal para todo el texto.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Solo para los títulos.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});

// Color de la barra del navegador en el móvil: el del modo oscuro, que es el que se ve al entrar.
export const viewport: Viewport = {
  themeColor: "#050706",
};

export const metadata: Metadata = {
  title: 'Franco Villagra — Pentester web y desarrollador full stack',
  description: 'Franco Villagra, pentester web y desarrollador full stack. Pruebas de penetración web y desarrollo de apps seguras con Next.js, FastAPI y Supabase. Proyectos y CV.',
  keywords: [
    'Franco Villagra',
    'desarrollador',
    'ciberseguridad',
    'pentesting',
    'hacking ético',
    'desarrollador full stack',
    'seguridad de aplicaciones web',
    'AppSec',
    'Next.js',
    'Supabase',
    'Vercel',
    'React',
    'TypeScript',
    'portfolio',
    'Buenos Aires',
    'Argentina',
  ],
  authors: [{ name: 'Franco Villagra' }],
  creator: 'Franco Villagra',
  publisher: 'Franco Villagra',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Franco Villagra — Pentester web y desarrollador full stack',
    description: 'Pruebas de penetración web y desarrollo de apps seguras con Next.js, FastAPI y Supabase. Cada falla con su evidencia y su solución. Proyectos y CV.',
    url: SITE_URL,
    siteName: 'Franco Villagra Portfolio',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: '/og-image.png?v=2',
        width: 1200,
        height: 630,
        alt: 'Franco Villagra — Pentester web y desarrollador full stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Franco Villagra — Pentester web y desarrollador full stack',
    description: 'Pruebas de penetración web y desarrollo de apps seguras con Next.js, FastAPI y Supabase. Cada falla con su evidencia y su solución. Proyectos y CV.',
    images: ['/og-image.png?v=2'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'aTF3O45APagS2wdA4SCZh5OnZpHJfw9g9_AJNSI0sC4',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes pone la clase del modo en <html> antes de pintar: de ahí `suppressHydrationWarning`.
    <html lang="es" suppressHydrationWarning>
      <body className={`${mono.variable} ${display.variable} t`}>
        <a className="skip" href="#contenido">
          Ir al contenido
        </a>
        <ThemeProvider>
          <div className="shell">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ThemeProvider>
        {/* Vercel Web Analytics solo existe en Vercel: en el sitio estático no se carga. */}
        {!STATIC_EXPORT && <Analytics />}
        {/* Contador de visitas privado (Cloudflare Web Analytics): solo en el sitio publicado en Cloudflare. */}
        {STATIC_EXPORT && CF_WEB_ANALYTICS_TOKEN && (
          <script defer src={CF_BEACON_SRC} data-cf-beacon={JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN })} />
        )}
      </body>
    </html>
  );
}
