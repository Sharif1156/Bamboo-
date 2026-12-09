#!/usr/bin/env node
/**
 * Captures one PNG per screen, in both languages, using headless Chromium.
 *
 *   node scripts/screenshot.mjs                 # all screens, bn + en
 *   node scripts/screenshot.mjs --lang=en       # one language
 *   node scripts/screenshot.mjs --only=home,usage
 *   node scripts/screenshot.mjs --theme=dark
 *
 * Env:
 *   BASE_URL      default http://127.0.0.1:5173
 *   CHROME_PATH   path to a Chrome/Chromium binary (optional)
 *   CHROME_LIBS   extra dir with shared libs (for the chromium bundle)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173';

const argv = Object.fromEntries(
  process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => {
    const [k, v = 'true'] = a.replace(/^--/, '').split('=');
    return [k, v];
  })
);

const LANGS = argv.lang ? [argv.lang] : ['bn', 'en'];
const THEME = argv.theme || 'light';
const ONLY = argv.only ? argv.only.split(',') : null;

/* Every screen of the app, in a sensible reading order. */
const SCREENS = [
  { page: 'splash', group: 'onboarding', name: { bn: 'স্প্ল্যাশ ও পরিচিতি', en: 'Splash & intro' }, key: 'splash.cta' },
  { page: 'login', group: 'onboarding', name: { bn: 'সাইন ইন', en: 'Sign in' }, key: 'login.title' },
  { page: 'otp', group: 'onboarding', name: { bn: 'ওটিপি যাচাই', en: 'OTP verification' }, key: 'otp.title' },
  { page: 'home', group: 'core', name: { bn: 'হোম / ব্যালেন্স', en: 'Home / balance' }, key: 'nav.home' },
  { page: 'usage', group: 'core', name: { bn: 'ব্যবহারের চার্ট', en: 'Usage analytics' }, key: 'usage.title' },
  { page: 'forecast', group: 'core', name: { bn: 'এআই পূর্বাভাস', en: 'AI forecast' }, key: 'forecast.title' },
  { page: 'recharge', group: 'money', name: { bn: 'রিচার্জ', en: 'Recharge' }, key: 'recharge.title' },
  { page: 'success', group: 'money', name: { bn: 'রিচার্জ সফল', en: 'Recharge success' }, key: 'success.title' },
  { page: 'history', group: 'money', name: { bn: 'লেনদেনের ইতিহাস', en: 'Transaction history' }, key: 'history.title' },
  { page: 'alerts', group: 'alerts', name: { bn: 'ব্যালেন্স অ্যালার্ট', en: 'Balance alerts' }, key: 'alerts.title' },
  { page: 'meters', group: 'alerts', name: { bn: 'আমার মিটার', en: 'My meters' }, key: 'meters.title' },
  { page: 'addMeter', group: 'alerts', name: { bn: 'মিটার যোগ', en: 'Add a meter' }, key: 'addMeter.title' },
  { page: 'notifications', group: 'alerts', name: { bn: 'নোটিফিকেশন', en: 'Notifications' }, key: 'notifications.title' },
  { page: 'profile', group: 'account', name: { bn: 'প্রোফাইল', en: 'Profile' }, key: 'profile.title' },
  { page: 'settings', group: 'account', name: { bn: 'সেটিংস', en: 'Settings' }, key: 'settings.title' },
  { page: 'help', group: 'account', name: { bn: 'সাহায্য ও সাপোর্ট', en: 'Help & support' }, key: 'help.title' },
  { page: 'about', group: 'account', name: { bn: 'অ্যাপ সম্পর্কে', en: 'About & privacy' }, key: 'about.title' },
];

const GROUPS = {
  onboarding: { bn: 'অনবোর্ডিং', en: 'Onboarding' },
  core: { bn: 'মূল স্ক্রিন', en: 'Core screens' },
  money: { bn: 'টাকা ও রিচার্জ', en: 'Money & recharge' },
  alerts: { bn: 'অ্যালার্ট ও মিটার', en: 'Alerts & meters' },
  account: { bn: 'অ্যাকাউন্ট', en: 'Account' },
};

async function launch() {
  if (process.env.CHROME_PATH) {
    return puppeteer.launch({
      executablePath: process.env.CHROME_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--force-color-profile=srgb'],
    });
  }
  // Bundled Chromium (works on machines without a system browser)
  const { default: chromium } = await import('@sparticuz/chromium');
  const exe = await chromium.executablePath();
  const env = { ...process.env };
  if (process.env.CHROME_LIBS) env.LD_LIBRARY_PATH = process.env.CHROME_LIBS;
  return puppeteer.launch({
    executablePath: exe,
    headless: 'shell',
    env,
    args: [...chromium.args, '--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--force-color-profile=srgb'],
  });
}

const pad = (n) => String(n).padStart(2, '0');

async function main() {
  const browser = await launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });

  const out = path.join(ROOT, 'screenshots');
  fs.mkdirSync(out, { recursive: true });
  const manifest = [];

  for (const lang of LANGS) {
    const dir = path.join(out, lang);
    fs.mkdirSync(dir, { recursive: true });

    for (const s of SCREENS) {
      if (ONLY && !ONLY.includes(s.page)) continue;
      const i = SCREENS.indexOf(s) + 1;
      const url = `${BASE}/?capture=1&lang=${lang}&theme=${THEME}&page=${s.page}`;
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 45000 });
      await page.evaluate(() => (window.__pp.fontsReady ? true : document.fonts.ready.then(() => true)));
      // let layout + charts settle
      await new Promise((r) => setTimeout(r, 260));
      const file = `${pad(i)}-${s.page}.png`;
      await page.screenshot({ path: path.join(dir, file), type: 'png' });
      manifest.push({ page: s.page, group: s.group, lang, file: `${lang}/${file}`, name: s.name });
      process.stdout.write(`  ✓ ${lang} · ${s.page}\n`);
    }
  }

  await browser.close();

  // The gallery is only rebuilt on a full run, so `--only=…` never truncates it.
  if (!ONLY) {
    fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ theme: THEME, screens: manifest }, null, 2));
    fs.writeFileSync(path.join(out, 'gallery.html'), gallery(manifest, THEME));
    fs.writeFileSync(path.join(out, 'index.html'), gallery(manifest, THEME));
  }
  console.log(`\n${manifest.length} screenshots → ${path.relative(process.cwd(), out)}/`);
}

/* ------------------------------------------------------------------ */
/*  gallery                                                            */
/* ------------------------------------------------------------------ */
function gallery(manifest, theme) {
  const langs = ['bn', 'en'];
  const groups = Object.keys(GROUPS);
  const label = { bn: 'বাংলা', en: 'English' };

  const screensGroup = (lang, g) => manifest
    .filter((m) => m.lang === lang && m.group === g)
    .map((m, idx) => `
        <figure class="shot">
          <a href="${m.file}" target="_blank" rel="noopener">
            <img src="${m.file}" alt="${m.name[lang]}" loading="lazy" />
          </a>
          <figcaption><span class="n">${String(idx + 1).padStart(2, '0')}</span>${m.name[lang]}</figcaption>
        </figure>`).join('');

  const body = langs.map((lang) => `
    <section class="lang" data-lang="${lang}" ${lang === 'bn' ? '' : 'hidden'}>
      ${groups.map((g) => `
        <h3 class="group">${GROUPS[g][lang]}</h3>
        <div class="grid">${screensGroup(lang, g)}</div>`).join('')}
    </section>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>PrepaidPro — all screens</title>
<style>
  @font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:block;src:url('../assets/fonts/inter-latin-400-normal.woff2') format('woff2')}
  @font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:block;src:url('../assets/fonts/inter-latin-600-normal.woff2') format('woff2')}
  @font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:block;src:url('../assets/fonts/inter-latin-700-normal.woff2') format('woff2')}
  @font-face{font-family:'Hind Siliguri';font-style:normal;font-weight:400;font-display:block;src:url('../assets/fonts/hind-siliguri-bengali-400-normal.woff2') format('woff2')}
  @font-face{font-family:'Hind Siliguri';font-style:normal;font-weight:600;font-display:block;src:url('../assets/fonts/hind-siliguri-bengali-600-normal.woff2') format('woff2')}
  @font-face{font-family:'Hind Siliguri';font-style:normal;font-weight:700;font-display:block;src:url('../assets/fonts/hind-siliguri-bengali-700-normal.woff2') format('woff2')}
  :root{--bg:#07120E;--panel:#0F1D18;--line:#1C332B;--ink:#F2F8F5;--ink2:#A5B8B0;--brand:#18C68A}
  *{box-sizing:border-box}
  body{margin:0;background:
      radial-gradient(900px 520px at 8% -8%,#12352A 0,transparent 60%),
      radial-gradient(800px 500px at 100% 0%,#0E2C32 0,transparent 55%),var(--bg);
    color:var(--ink);font:15px/1.5 'Inter','Hind Siliguri',system-ui,-apple-system,'Segoe UI',sans-serif;padding:34px 22px 60px}
  header{max-width:1180px;margin:0 auto 26px}
  .brand{display:flex;align-items:center;gap:12px}
  .logo{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(160deg,#1DD396,#0A6B47);
    box-shadow:0 14px 26px -14px rgba(24,198,138,.9)}
  h1{font-size:26px;margin:0;letter-spacing:-.02em}
  .sub{color:var(--ink2);font-size:13.5px;margin-top:2px}
  .meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  .badge{font-size:12px;padding:7px 12px;border-radius:99px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--ink2)}
  .badge b{color:#DFF7EC;font-weight:600}
  .tabs{display:inline-flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.03);margin-top:20px}
  .tabs button{border:0;background:transparent;color:var(--ink2);font-family:inherit;font-size:13px;font-weight:600;line-height:1;padding:9px 18px;border-radius:10px;cursor:pointer}
  .tabs button[aria-selected="true"]{background:var(--panel);color:var(--ink);box-shadow:0 1px 6px rgba(0,0,0,.45)}
  main{max-width:1180px;margin:0 auto}
  h3.group{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#7E958C;margin:38px 0 14px;font-weight:600}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(216px,1fr));gap:22px}
  .shot{margin:0}
  .shot a{display:block;border-radius:26px;overflow:hidden;border:1px solid var(--line);background:#000;
    box-shadow:0 22px 44px -26px rgba(0,0,0,.95);transition:transform .18s ease,box-shadow .18s ease}
  .shot a:hover{transform:translateY(-4px);box-shadow:0 30px 54px -26px rgba(24,198,138,.45)}
  .shot img{display:block;width:100%;height:auto}
  figcaption{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink2);margin-top:10px;padding-left:2px}
  figcaption .n{font-variant-numeric:tabular-nums;font-weight:700;color:#4ADFAE;font-size:11px}
  footer{max-width:1180px;margin:44px auto 0;color:#5F776E;font-size:12px;border-top:1px solid var(--line);padding-top:18px}
  code{background:rgba(255,255,255,.05);padding:2px 6px;border-radius:6px;font-size:11.5px}
</style>
</head>
<body>
<header>
  <div class="brand">
    <div class="logo">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.6 2.8 5.8 13.6h5.1l-.9 7.6 8-11H12.6z"/></svg>
    </div>
    <div>
      <h1>PrepaidPro — every screen</h1>
      <div class="sub">DESCO &amp; NESCO prepaid meter companion · ${manifest.length} screenshots · ${theme} theme</div>
    </div>
  </div>
  <div class="meta">
    <span class="badge"><b>${new Set(manifest.map((m) => m.page)).size}</b> unique screens</span>
    <span class="badge"><b>2</b> languages</span>
    <span class="badge">390 × 844 @3x · <b>1170 × 2532 px</b></span>
    <span class="badge">click any screen to open full size</span>
  </div>
  <div class="tabs" role="tablist">
    <button role="tab" aria-selected="true" data-lang-btn="bn">বাংলা</button>
    <button role="tab" aria-selected="false" data-lang-btn="en">English</button>
  </div>
</header>
<main>${body}</main>
<footer>
  Regenerate with <code>node scripts/screenshot.mjs</code> · run the app with <code>node server.mjs</code> ·
  screenshots live in <code>screenshots/bn</code> and <code>screenshots/en</code>.
</footer>
<script>
  const tabs = [...document.querySelectorAll('[data-lang-btn]')];
  tabs.forEach((btn) => btn.addEventListener('click', () => {
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    document.querySelectorAll('section.lang').forEach((s) => { s.hidden = s.dataset.lang !== btn.dataset.langBtn; });
  }));
</script>
</body>
</html>`;
}

main().catch((err) => { console.error(err); process.exit(1); });
