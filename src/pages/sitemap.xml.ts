import { CATEGORIES, LOCALES, type CategoryId, type Locale } from '../i18n/ui';
import { ALL_ARTICLES, getArticleUrl, getCategoryUrl, getHomeUrl, getStaticPageUrl } from '../data/index';

export async function GET() {
  const siteOrigin = 'https://cityshoots.de';
  const today = '2026-12-04';

  const urls: Array<{ loc: string; priority: string; alternates: Record<Locale, string> }> = [];

  const homeAlts = Object.fromEntries(LOCALES.map((l) => [l, `${siteOrigin}${getHomeUrl(l)}`])) as Record<Locale, string>;
  for (const loc of LOCALES) {
    urls.push({ loc: homeAlts[loc], priority: loc === 'de' ? '1.0' : '0.9', alternates: homeAlts });
  }

  for (const catId of Object.keys(CATEGORIES) as CategoryId[]) {
    const alts = Object.fromEntries(LOCALES.map((l) => [l, `${siteOrigin}${getCategoryUrl(l, catId)}`])) as Record<Locale, string>;
    for (const loc of LOCALES) {
      urls.push({ loc: alts[loc], priority: '0.9', alternates: alts });
    }
  }

  for (const topic of ALL_ARTICLES) {
    const alts = Object.fromEntries(LOCALES.map((l) => [l, `${siteOrigin}${getArticleUrl(l, topic)}`])) as Record<Locale, string>;
    for (const loc of LOCALES) {
      urls.push({ loc: alts[loc], priority: '0.85', alternates: alts });
    }
  }

  for (const pageKey of ['tools', 'blog', 'schedule', 'about', 'impressum', 'privacy', 'sitemap'] as const) {
    const alts = Object.fromEntries(LOCALES.map((l) => [l, `${siteOrigin}${getStaticPageUrl(l, pageKey)}`])) as Record<Locale, string>;
    for (const loc of LOCALES) {
      urls.push({
        loc: alts[loc],
        priority: pageKey === 'tools' || pageKey === 'blog' ? '0.8' : '0.5',
        alternates: alts,
      });
    }
  }

  const xmlEntries = urls
    .map((u) => {
      const altLinks = LOCALES.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${u.alternates[l]}" />`
      ).join('\n');
      return `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n${altLinks}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${u.alternates.de}" />\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${xmlEntries}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
