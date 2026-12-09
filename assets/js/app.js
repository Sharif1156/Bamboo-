import { dict, getPath, money, int, localizeDigits } from './i18n.js';
import { pages, pageOrder, statusbar, data } from './pages.js';

const params = new URLSearchParams(location.search);
const CAPTURE = params.get('capture') === '1';

const savedLang = localStorage.getItem('pp.lang');
const savedTheme = localStorage.getItem('pp.theme');
const hashPage = (location.hash || '').replace(/^#\/?/, '');
const initialPage = params.get('page') || (hashPage && pages[hashPage] ? hashPage : 'splash');

const state = {
  page: pages[initialPage] ? initialPage : 'splash',
  lang: params.get('lang') === 'bn' || params.get('lang') === 'en'
    ? params.get('lang')
    : (savedLang === 'en' || savedLang === 'bn' ? savedLang : 'bn'),
  theme: params.get('theme') === 'dark' || savedTheme === 'dark' ? 'dark' : 'light',
  prev: 'home',
};

const app = document.getElementById('app');
const viewEl = document.getElementById('view');
const tabbarEl = document.getElementById('tabbar');
const statusEl = document.getElementById('statusbar');
const stageLang = document.getElementById('stageLang');

/* ---------------- helpers ---------------- */
const t = (path) => {
  const v = getPath(state.lang, path);
  if (v !== undefined) return v;
  const fb = getPath('en', path);
  return fb !== undefined ? fb : path;
};

function go(page, opts = {}) {
  if (!pages[page]) return;
  if (page !== state.page) state.prev = state.page;
  state.page = page;
  if (!CAPTURE) history.replaceState(null, '', `#/${page}`);
  render({ animate: !opts.instant });
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('pp.lang', lang);
  render();
}

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem('pp.theme', theme);
  document.documentElement.dataset.theme = theme;
  render();
}

/* ---------------- render ---------------- */
let lastRendered = null;

function render({ animate = true } = {}) {
  const page = pages[state.page];
  const ctx = { t, state, data, money, int, localizeDigits };

  document.documentElement.dataset.lang = state.lang;
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.lang === 'bn' ? 'bn' : 'en';
  document.title = `${t('app.name')} — ${t('nav.' + (state.page in { home: 1, usage: 1, recharge: 1, alerts: 1, profile: 1 } ? state.page : 'home'))}`;

  const showStatusbar = page.statusbar !== false;
  statusEl.style.display = showStatusbar ? '' : 'none';
  if (showStatusbar) {
    statusEl.innerHTML = statusbar(false);
    statusEl.className = 'statusbar';
  }

  viewEl.innerHTML = page.render(ctx);
  viewEl.scrollTop = 0;

  tabbarEl.innerHTML = page.tabbar
    ? [['home', 'home', 'nav.home'], ['usage', 'chart', 'nav.usage'], ['recharge', 'wallet', 'nav.recharge'], ['alerts', 'bell', 'nav.alerts'], ['profile', 'user', 'nav.profile']]
      .map(([p, ic, k]) => tabBtn(p, ic, k)).join('')
    : '';
  tabbarEl.className = 'tabbar' + (page.tabbar ? '' : ' hide');

  if (!animate) {
    viewEl.querySelectorAll('.screen').forEach((s) => s.classList.add('no-anim'));
  }
  app.dataset.page = state.page;
  app.dataset.tabbar = page.tabbar ? '1' : '0';
  if (stageLang) stageLang.textContent = state.lang === 'bn' ? 'বাংলা' : 'English';
  lastRendered = state.page;
}

function tabBtn(p, ic, k) {
  const on = state.page === p;
  const paths = {
    home: '<path d="M3.5 10.5 12 3.6l8.5 6.9V20a1.4 1.4 0 0 1-1.4 1.4H15v-6.2H9v6.2H4.9A1.4 1.4 0 0 1 3.5 20z"/>',
    chart: '<path d="M4 20V10m5.3 10V4.8M14.7 20v-7m5.3 7V8"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="3.2"/><path d="M3 10.5h13.5a2 2 0 0 1 0 4H16"/>',
    bell: '<path d="M18 15.6V11a6 6 0 1 0-12 0v4.6L4.6 18h14.8z"/><path d="M9.8 21a2.4 2.4 0 0 0 4.4 0"/>',
    user: '<circle cx="12" cy="8.4" r="3.9"/><path d="M4.8 20.6c.6-3.8 3.6-5.9 7.2-5.9s6.6 2.1 7.2 5.9"/>',
  };
  return `<button class="t ${on ? 'active' : ''}" data-go="${p}">
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${on ? 2.1 : 1.7}"
      stroke-linecap="round" stroke-linejoin="round">${paths[ic]}</svg><span>${t(k)}</span></button>`;
}

/* ---------------- events ---------------- */
document.addEventListener('click', (e) => {
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) { setLang(langBtn.dataset.lang); return; }

  const themeBtn = e.target.closest('[data-theme]');
  if (themeBtn && themeBtn.dataset.theme !== 'system') { setTheme(themeBtn.dataset.theme); return; }

  const toggle = e.target.closest('.switch');
  if (toggle) { toggle.classList.toggle('on'); return; }

  const chip = e.target.closest('.chip');
  if (chip && chip.parentElement.classList.contains('chips')) {
    if (chip.parentElement.querySelector('.chip.active') && chip.parentElement.children.length > 4) {
      chip.parentElement.querySelectorAll('.chip').forEach((x) => x.classList.remove('active'));
      chip.classList.add('active');
    }
    return;
  }

  const segBtn = e.target.closest('.seg button');
  if (segBtn) {
    segBtn.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    segBtn.classList.add('active');
    return;
  }

  const cbox = e.target.closest('.cbox');
  if (cbox) { cbox.classList.toggle('on'); return; }

  const acc = e.target.closest('.acc .q');
  if (acc) {
    acc.parentElement.classList.toggle('open');
    return;
  }

  const nav = e.target.closest('[data-go]');
  if (nav) { go(nav.dataset.go); }
});

window.addEventListener('hashchange', () => {
  const p = (location.hash || '').replace(/^#\/?/, '');
  if (pages[p] && p !== state.page) go(p);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    const i = pageOrder.indexOf(state.page);
    go(pageOrder[(i + 1) % pageOrder.length]);
  } else if (e.key === 'ArrowLeft') {
    const i = pageOrder.indexOf(state.page);
    go(pageOrder[(i - 1 + pageOrder.length) % pageOrder.length]);
  }
});

/* ---------------- capture / automation API ---------------- */
window.__pp = {
  get page() { return state.page; },
  get lang() { return state.lang; },
  pages: pageOrder,
  go, setLang, setTheme,
  data,
};

/* ---------------- boot ---------------- */
if (CAPTURE) document.body.classList.add('capture');
render({ animate: !CAPTURE });

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { window.__pp.fontsReady = true; });
} else {
  window.__pp.fontsReady = true;
}
