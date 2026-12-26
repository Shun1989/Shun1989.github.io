import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { talks, works, courses, books, projects, entryUrl } from '../data/content';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const urls = [
    '/',
    '/articles/', '/courses/', '/works/', '/talks/', '/books/', '/projects/', '/links/', '/about/', '/evidence/',
    ...articles.map(a => `/articles/${a.id}/`),
    ...talks.map(e => entryUrl(e)),
    ...works.map(e => entryUrl(e)),
    ...courses.map(e => entryUrl(e)),
    ...books.map(e => entryUrl(e)),
    ...projects.map(e => entryUrl(e)),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
