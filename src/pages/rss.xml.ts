import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET() {
  const entries = await getCollection('articles');
  const items = entries.sort((a, b) => b.data.date.localeCompare(a.data.date));
  return rss({
    title: `${SITE.name} · 文章`,
    description: '郭玉铜（Eric）的精选文章与工程实践记录',
    site: SITE.url,
    language: 'zh-CN',
    items: items.map(entry => ({
      title: entry.data.title,
      pubDate: new Date(entry.data.date + 'T08:00:00+08:00'),
      description: entry.data.summary,
      link: `/articles/${entry.id}/`,
      categories: [entry.data.category],
      author: 'Eric',
    })),
    customData: `<language>zh-CN</language><lastBuildDate>${new Date('2026-12-27T08:00:00+08:00').toUTCString()}</lastBuildDate>`,
  });
}
