const en = document.documentElement.dataset.lang === 'en';
const nav = document.querySelector<HTMLElement>('#primary-nav')!;
const menu = document.querySelector<HTMLButtonElement>('#menu-toggle')!;
const header = document.querySelector<HTMLElement>('#site-header')!;
const search = document.querySelector<HTMLDialogElement>('#search-overlay')!;
const contact = document.querySelector<HTMLDialogElement>('#contact-overlay')!;
const searchButton = document.querySelector<HTMLButtonElement>('#open-search')!;

// Day and night themes. The <meta name="color-scheme"> holds "light dark" (follow the system) or the visitor's override.
const THEME_KEY = 'edc-theme';
const scheme = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
const themeColors = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'));
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const BAR = { light: '#f5f7fa', dark: '#070c14' } as const;
function applyTheme(stored: string | null) {
  const pinned = stored === 'light' || stored === 'dark' ? stored : null;
  if (scheme) scheme.content = pinned || 'light dark';
  themeColors.forEach(meta => { meta.content = BAR[pinned || (meta.media.includes('dark') ? 'dark' : 'light')]; });
}
function readTheme() {
  try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}
applyTheme(readTheme());
document.querySelector('#theme-toggle')?.addEventListener('click', () => {
  const current = scheme?.content;
  const system = systemDark.matches ? 'dark' : 'light';
  const shown = current === 'light' || current === 'dark' ? current : system;
  const target = shown === 'dark' ? 'light' : 'dark';
  // Choosing the system's own scheme undoes the override instead of pinning it.
  const store = target === system ? null : target;
  try { if (store) localStorage.setItem(THEME_KEY, store); else localStorage.removeItem(THEME_KEY); } catch {}
  applyTheme(store);
});
window.addEventListener('storage', e => { if (e.key === THEME_KEY) applyTheme(e.newValue); });

document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem('edc-lang', link.dataset.langToggle || 'zh'); } catch {}
  });
});

function showMenu(open: boolean) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a')?.focus({ preventScroll: true });
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  const target = e.target as HTMLElement;
  if (!menu.contains(target) && (!nav.contains(target) || target.closest('a'))) showMenu(false);
});
document.addEventListener('focusin', e => {
  if (!header.contains(e.target as Node)) showMenu(false);
});
window.addEventListener('pageshow', () => showMenu(false));
window.addEventListener('resize', () => {
  if (nav.classList.contains('open') && !menu.getClientRects().length) showMenu(false);
});

document.querySelectorAll<HTMLDialogElement>('dialog.overlay').forEach(dialog => {
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  let outside = false;
  dialog.addEventListener('pointerdown', e => { outside = e.target === dialog; });
  dialog.addEventListener('click', e => {
    if (outside && e.target === dialog) dialog.close();
    outside = false;
  });
});

const viewer = document.querySelector<HTMLDialogElement>('#image-viewer')!;
const viewerContent = viewer.querySelector<HTMLElement>('.viewer-content')!;
const viewerSize = viewer.querySelector<HTMLButtonElement>('.viewer-size')!;
const viewerSwitch = viewer.querySelector<HTMLButtonElement>('.viewer-switch')!;
let activeView: HTMLAnchorElement | null = null;
function setDetail(zoomed: boolean) {
  viewerContent.classList.toggle('is-zoomed', zoomed);
  viewerSize.setAttribute('aria-pressed', String(zoomed));
  viewerSize.textContent = zoomed ? (en ? 'Fit image' : '查看全图') : (en ? 'Zoom in 2×' : '放大细节 2×');
  if (zoomed) {
    viewerContent.scrollLeft = (viewerContent.scrollWidth - viewerContent.clientWidth) / 2;
    viewerContent.scrollTop = (viewerContent.scrollHeight - viewerContent.clientHeight) / 2;
    viewerContent.focus({ preventScroll: true });
  }
}
viewerSize.addEventListener('click', () => setDetail(!viewerContent.classList.contains('is-zoomed')));
function showImage(link: HTMLAnchorElement) {
  const image = link.querySelector('img')!;
  viewer.dataset.view = link.dataset.view;
  viewer.querySelector('h2')!.textContent = link.dataset.title || image.alt;
  const enlarged = image.cloneNode() as HTMLImageElement;
  enlarged.loading = 'eager';
  viewerContent.replaceChildren(enlarged);
  viewerContent.tabIndex = link.dataset.view === 'model' ? 0 : -1;
  if (link.dataset.choice) {
    activeView = link;
    const assembled = link.dataset.choice.endsWith('-assembly');
    viewerSwitch.textContent = en
      ? (assembled ? 'Exploded view' : 'Assembled view')
      : (assembled ? '看爆炸图' : '看整机');
  }
  setDetail(false);
}
viewerSwitch.addEventListener('click', () => {
  const other = activeView?.closest('fieldset')?.querySelector<HTMLAnchorElement>('.render-choice:not(:checked) + label + a');
  if (!other?.dataset.choice) return;
  const choice = document.getElementById(other.dataset.choice) as HTMLInputElement;
  choice.checked = true;
  showImage(other);
});
document.querySelectorAll<HTMLAnchorElement>('a[data-view]').forEach(link => {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showImage(link);
    viewer.showModal();
  });
});
viewer.addEventListener('close', () => {
  viewerContent.replaceChildren();
  activeView?.focus({ preventScroll: true });
  activeView = null;
});

// Contact flow: a reason (intent) plus the page being read produce a ready-made opening message.
type ContactData = {
  intents: Record<string, string>; templates: Record<string, string>;
  page: string; site: string; note: string; subjectSite: string; emails: Record<string, string>;
};
const C = JSON.parse(contact.dataset.contact || '{}') as ContactData;
const opener = contact.querySelector<HTMLTextAreaElement>('#contact-opener')!;
const emailLink = contact.querySelector<HTMLAnchorElement>('#contact-email')!;
const address = contact.querySelector<HTMLAnchorElement>('#contact-address')!;
const note = contact.querySelector<HTMLButtonElement>('#contact-note')!;
const from = contact.querySelector<HTMLElement>('#contact-from')!;
const radios = Array.from(contact.querySelectorAll<HTMLInputElement>('input[name="contact-intent"]'));
let topic = '';
let openedFor = '';
const savedMessages = new Map<string, string>();
let override: { intent: string; message: string } | undefined;
let lastDraft = opener.value;
const currentIntent = () => radios.find(r => r.checked)?.value || 'need';
const draft = (intent: string) => override?.intent === intent ? override.message : C.templates[intent].replace('{ctx}', topic ? C.page.replace('{title}', topic) : C.site);
function syncEmail() {
  const intent = currentIntent();
  const to = C.emails[intent];
  const subject = `[${C.intents[intent]}] ${topic || C.subjectSite}`;
  emailLink.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(opener.value)}`;
  address.href = `mailto:${to}`;
  address.textContent = to;
}
function rememberMessage() {
  if (!openedFor) return;
  if (opener.value !== lastDraft) savedMessages.set(openedFor, opener.value);
  else savedMessages.delete(openedFor);
}
function setIntent(intent: string) {
  rememberMessage();
  radios.forEach(r => { r.checked = r.value === intent; });
  lastDraft = draft(intent);
  openedFor = JSON.stringify([intent,topic,lastDraft]);
  opener.value = savedMessages.get(openedFor) ?? lastDraft;
  const text = C.note.replace('{intent}', C.intents[intent]);
  note.dataset.copy = text;
  note.textContent = text;
  syncEmail();
}
radios.forEach(r => r.addEventListener('change', () => setIntent(r.value)));
opener.addEventListener('input', syncEmail);
const jump = contact.querySelector<HTMLButtonElement>('.jump-wechat')!;
const copied = contact.querySelector<HTMLElement>('#message-copied')!;
function showWeChatOnly(active: boolean) {
  copied.hidden = true;
  contact.classList.toggle('show-wechat', active);
  jump.textContent = active ? (en ? 'Message' : '写开场白') : (en ? 'WeChat' : '加微信');
  contact.querySelector<HTMLElement>('.overlay-panel')!.scrollTop = 0;
}
jump.addEventListener('click', () => showWeChatOnly(!contact.classList.contains('show-wechat')));

document.querySelectorAll<HTMLElement>('[data-open-contact]').forEach(el => {
  el.addEventListener('click', e => {
    if (!contact.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (nav.contains(el)) { showMenu(false); menu.focus(); }
    const mode = el.dataset.openContact || '';
    el.closest<HTMLDialogElement>('dialog.demo-dialog')?.close();
    if (mode === 'wechat') {
      if(!openedFor) setIntent('need');
      showWeChatOnly(true);
      contact.showModal();
      return;
    }
    if (mode === 'follow') {
      contact.querySelector<HTMLAnchorElement>('[data-view="official"]')!.click();
      return;
    }
    const intent = C.intents[mode] ? mode : 'need';
    topic = el.dataset.topicLabel || '';
    from.hidden = !topic;
    from.querySelector('b')!.textContent = topic ? (en ? `“${topic}”` : `《${topic}》`) : '';
    override = el.dataset.draft ? { intent, message: el.dataset.draft } : undefined;
    setIntent(intent);
    showWeChatOnly(false);
    contact.showModal();
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-copy], [data-copy-from]').forEach(btn => {
  btn.setAttribute('aria-live', 'polite');
  btn.addEventListener('click', async () => {
    if (btn.dataset.busy) return;
    btn.dataset.busy = 'true';
    const feedback = btn.querySelector<HTMLElement>('[data-copy-label]') || btn;
    const original = feedback.textContent || '';
    const label = btn.getAttribute('aria-label');
    const source = btn.dataset.copyFrom ? document.getElementById(btn.dataset.copyFrom) : null;
    const raw = source instanceof HTMLTextAreaElement ? source.value : source ? source.innerText.trim() : btn.dataset.copy || '';
    const value = raw === 'url' ? location.href.split('#')[0] : raw;
    let ok = false;
    try { await navigator.clipboard.writeText(value); ok = true; }
    catch {
      const field = document.createElement('textarea');
      field.value = value;
      (btn.closest('dialog') || document.body).append(field);
      field.select();
      try { ok = document.execCommand('copy'); } catch {}
      field.remove();
      btn.focus({ preventScroll: true });
    }
    const message = ok ? (en ? 'Copied ✓' : '已复制 ✓') : (en ? 'Copy failed' : '复制失败');
    if (ok && source === opener && contact.open && jump.getClientRects().length) {
      showWeChatOnly(true);
      copied.hidden = false;
      jump.focus({ preventScroll: true });
    } else if (ok && btn.closest('.contact-wechat')) {
      copied.hidden = true;
    }
    feedback.textContent = message;
    btn.setAttribute('aria-label', message);
    window.setTimeout(() => {
      feedback.textContent = btn === note ? btn.dataset.copy || original : original;
      if (label) btn.setAttribute('aria-label', label);
      else btn.removeAttribute('aria-label');
      delete btn.dataset.busy;
    }, 1600);
  });
});

const mount = document.querySelector<HTMLElement>('#search')!;
const bundlePath = (mount.dataset.base || '') + '/pagefind/';
let searchReady: Promise<void> | undefined;
async function loadSearch() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = bundlePath + 'pagefind-ui.css';
  document.head.append(css);
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = bundlePath + 'pagefind-ui.js';
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); css.remove(); reject(); };
    document.head.append(script);
  });
  const translations = en ? undefined : { placeholder: '搜索文章、案例与手册…', clear_search: '清除', load_more: '加载更多', search_label: '站内搜索', filters_label: '筛选', zero_results: '没有找到与 [SEARCH_TERM] 相关的内容', many_results: '找到 [COUNT] 条与 [SEARCH_TERM] 相关的结果', one_result: '找到 [COUNT] 条与 [SEARCH_TERM] 相关的结果', alt_search_types: '与 [SEARCH_TERM] 相似的结果', search_suggestion: '试试其他关键词。', searching: '正在搜索…' };
  const { PagefindUI } = window as Window & { PagefindUI: new (options: object) => unknown };
  mount.replaceChildren();
  new PagefindUI({ element: '#search', showSubResults: true, showImages: false, bundlePath, language: en ? 'en' : 'zh-cn', translations });
}
searchButton.addEventListener('click', async () => {
  if (document.querySelector('dialog[open]')) return;
  showMenu(false);
  search.showModal();
  try {
    searchReady ??= loadSearch();
    await searchReady;
    if (search.open) mount.querySelector('input')?.focus();
  } catch {
    searchReady = undefined;
    mount.textContent = mount.dataset.fallback || 'Search unavailable';
  }
});
document.addEventListener('keydown', e => {
  if (e.isComposing || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false); menu.focus(); return;
  }
  if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]')) return;
  if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
    e.preventDefault();
    if (nav.classList.contains('open')) menu.focus();
    searchButton.click();
  }
});

const progress = document.querySelector<HTMLElement>('.reading-progress i');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 16);
  if (!progress) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
