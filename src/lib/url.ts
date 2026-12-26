export type Lang = 'zh' | 'en';

// Astro exposes base with leading and trailing slash (e.g. '/', '/my-repo/')
const rawBase = import.meta.env.BASE_URL || '/';
export const BASE = rawBase.replace(/\/+$/, '');

export function asset(p: string): string {
  if (!p.startsWith('/')) return p;
  return BASE + p;
}

// L returns a language-aware, base-aware URL for internal links.
export function L(path: string, lang: Lang = 'zh'): string {
  if (!path.startsWith('/')) return path;
  const m = path.match(/^([^?#]*)([?#].*)?$/);
  let p = (m && m[1]) || path;
  const suffix = (m && m[2]) || '';
  if (lang === 'en' && p !== '/en' && !p.startsWith('/en/')) {
    p = p === '/' ? '/en/' : '/en' + p;
  }
  return BASE + p + suffix;
}
