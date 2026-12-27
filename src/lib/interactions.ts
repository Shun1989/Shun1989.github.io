const en = document.documentElement.dataset.lang === 'en';
const nav = document.querySelector<HTMLElement>('#primary-nav')!;
const menu = document.querySelector<HTMLButtonElement>('#menu-toggle')!;
const header = document.querySelector<HTMLElement>('#site-header')!;
const search = document.querySelector<HTMLDialogElement>('#search-overlay')!;
const contact = document.querySelector<HTMLDialogElement>('#contact-overlay')!;
const compose = document.querySelector<HTMLAnchorElement>('#compose')!;
const searchButton = document.querySelector<HTMLButtonElement>('#open-search')!;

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

const tabs = Array.from(contact.querySelectorAll<HTMLButtonElement>('[role=tab]'));
function selectTab(selected: HTMLButtonElement) {
  tabs.forEach(tab => {
    const active = tab === selected;
    tab.tabIndex = active ? 0 : -1;
    tab.setAttribute('aria-selected', String(active));
    document.getElementById(tab.getAttribute('aria-controls')!)!.hidden = !active;
  });
  selected.focus({ preventScroll: true });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => {
    const pos = new Map([['ArrowLeft', i - 1], ['ArrowRight', i + 1], ['Home', 0], ['End', tabs.length - 1]]).get(e.key);
    if (pos === undefined) return;
    e.preventDefault();
    selectTab(tabs[(pos + tabs.length) % tabs.length]);
  });
});
document.querySelectorAll<HTMLElement>('[data-open-contact]').forEach(el => {
  el.addEventListener('click', e => {
    if (!contact.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (nav.contains(el)) { showMenu(false); menu.focus(); }
    const topic = el.dataset.topicLabel || (en ? 'Engineering AI' : '研发 AI 合作');
    const template = en ? 'Task: \nIntended users: \nExpected result: \nTimeline: ' : '想讨论的任务：\n使用人：\n希望交付的结果：\n时间安排：';
    compose.href = `mailto:${compose.dataset.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(template)}`;
    compose.textContent = en ? 'Draft email' : '写邮件';
    contact.showModal();
    contact.querySelector('.overlay-panel')!.scrollTop = 0;
    selectTab(tabs.find(tab => tab.dataset.tab === el.dataset.openContact) || tabs[0]);
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(btn => {
  const original = btn.textContent || '';
  const label = btn.getAttribute('aria-label');
  btn.setAttribute('aria-live', 'polite');
  btn.addEventListener('click', async () => {
    if (btn.dataset.busy) return;
    btn.dataset.busy = 'true';
    const raw = btn.dataset.copy || '';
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
    btn.textContent = message;
    btn.setAttribute('aria-label', message);
    window.setTimeout(() => {
      btn.textContent = original;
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
