import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';
import { href } from '@/lib/i18n';
import projects from '@/data/projects';

export const dynamic = 'force-static';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

// Cada página en español, con su prioridad. La versión en inglés (/en/...) sale de la misma lista y cada entrada
// anuncia a la otra como su traducción (hreflang).
const PAGES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/section/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/section/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/informe-de-muestra', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/proyectos', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/servicio', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/contacto', changeFrequency: 'monthly', priority: 0.7 },
  ...projects.map((p) => ({ path: `/proyectos/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
];

const abs = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const alternates = { languages: { es: abs(path), en: abs(href('en', path)) } };
    return (['es', 'en'] as const).map((lang) => ({
      url: abs(href(lang, path)),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates,
    }));
  });
}
