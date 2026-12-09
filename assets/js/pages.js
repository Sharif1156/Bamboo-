import { icon } from './icons.js';
import { money, int, localizeDigits } from './i18n.js';

/* ------------------------------------------------------------------ */
/*  demo data                                                          */
/* ------------------------------------------------------------------ */
export const data = {
  user: { name: { en: 'Sakib Ahmed', bn: 'সাকিব আহমেদ' }, phone: '01712 445 821', customerId: 'D-9928471', since: 'Mar 2024' },
  meter: { no: '3400123456', provider: 'DESCO', balance: 1240.75, lastRecharge: '08 Dec 2026', lastAmount: 1000, outlet: 'Bkash' },
  today: { used: 53.25, yesterday: 49.1, units: 8.4 },
  month: { spent: 1420, last: 1650, units: 224 },
  days: [
    { d: 'Wed', v: 42 }, { d: 'Thu', v: 55 }, { d: 'Fri', v: 48 }, { d: 'Sat', v: 61 },
    { d: 'Sun', v: 39 }, { d: 'Mon', v: 52 }, { d: 'Tue', v: 53 },
  ],
  txns: [
    { type: 'usage', title: { en: 'Daily usage', bn: 'দৈনিক ব্যবহার' }, sub: { en: 'Today · 8.4 units', bn: 'আজ · ৮.৪ ইউনিট' }, amount: -53.25 },
    { type: 'recharge', title: { en: 'Recharge · bKash', bn: 'রিচার্জ · বিকাশ' }, sub: { en: '08 Dec · 7:42 PM', bn: '৮ ডিসে · সন্ধ্যা ৭:৪২' }, amount: 1000 },
    { type: 'usage', title: { en: 'Daily usage', bn: 'দৈনিক ব্যবহার' }, sub: { en: '07 Dec · 9.1 units', bn: '৭ ডিসে · ৯.১ ইউনিট' }, amount: -57.6 },
    { type: 'recharge', title: { en: 'Recharge · Nagad', bn: 'রিচার্জ · নগদ' }, sub: { en: '28 Nov · 11:05 AM', bn: '২৮ নভে · সকাল ১১:০৫' }, amount: 500 },
    { type: 'usage', title: { en: 'Daily usage', bn: 'দৈনিক ব্যবহার' }, sub: { en: '27 Nov · 7.8 units', bn: '২৭ নভে · ৭.৮ ইউনিট' }, amount: -49.4 },
    { type: 'recharge', title: { en: 'Recharge · bKash', bn: 'রিচার্জ · বিকাশ' }, sub: { en: '14 Nov · 6:20 PM', bn: '১৪ নভে · সন্ধ্যা ৬:২০' }, amount: 1000 },
  ],
  meters: [
    { label: { en: 'Home', bn: 'বাসা' }, no: '3400123456', provider: 'DESCO', balance: 1240.75, isDefault: true },
    { label: { en: 'Shop', bn: 'দোকান' }, no: '3400981122', provider: 'DESCO', balance: 312.4 },
    { label: { en: 'Rented flat', bn: 'ভাড়া ফ্ল্যাট' }, no: '3400447810', provider: 'NESCO', balance: 42.1, low: true },
  ],
  notices: [
    { kind: 'alert', title: { en: 'Balance is below your threshold', bn: 'ব্যালেন্স আপনার সীমার নিচে' }, sub: { en: 'Rented flat · ৳42.10 left', bn: 'ভাড়া ফ্ল্যাট · ৳৪২.১০ বাকি' }, time: { en: '12 min ago', bn: '১২ মিনিট আগে' }, unread: true },
    { kind: 'bolt', title: { en: 'Recharge received', bn: 'রিচার্জ গৃহীত হয়েছে' }, sub: { en: '৳1,000 added to 3400123456', bn: '৩৪০০১২৩৪৫৬-এ ৳১,০০০ যোগ হয়েছে' }, time: { en: '2 days ago', bn: '২ দিন আগে' } },
    { kind: 'info', title: { en: 'Scheduled maintenance', bn: 'নির্ধারিত রক্ষণাবেক্ষণ' }, sub: { en: 'Tonight 12:00 – 2:00 AM', bn: 'আজ রাত ১২:০০ – ২:০০' }, time: { en: '5 hours ago', bn: '৫ ঘণ্টা আগে' }, unread: true },
    { kind: 'chart', title: { en: 'Weekly summary is ready', bn: 'সাপ্তাহিক সারাংশ প্রস্তুত' }, sub: { en: 'You used 8% less than last week', bn: 'গত সপ্তাহের চেয়ে ৮% কম ব্যবহার' }, time: { en: 'Yesterday', bn: 'গতকাল' } },
    { kind: 'shield', title: { en: 'New sign-in on this device', bn: 'এই ডিভাইসে নতুন সাইন ইন' }, sub: { en: 'Dhaka, Bangladesh · Chrome', bn: 'ঢাকা, বাংলাদেশ · ক্রোম' }, time: { en: '3 days ago', bn: '৩ দিন আগে' } },
  ],
  methods: [
    { id: 'bkash', name: 'bKash', tag: { en: 'Instant', bn: 'সাথে সাথে' }, color: '#E2136E', initials: 'bK' },
    { id: 'nagad', name: 'Nagad', tag: { en: 'Instant', bn: 'সাথে সাথে' }, color: '#EE7623', initials: 'N' },
    { id: 'rocket', name: 'Rocket', tag: { en: 'Instant', bn: 'সাথে সাথে' }, color: '#8C3494', initials: 'R' },
    { id: 'card', name: { en: 'Debit / credit card', bn: 'ডেবিট / ক্রেডিট কার্ড' }, tag: { en: 'Visa · Mastercard', bn: 'ভিসা · মাস্টারকার্ড' }, color: '#2E5AAC', initials: 'C' },
  ],
};

const L = (obj, lang) => (typeof obj === 'string' ? obj : obj[lang]);

/* ------------------------------------------------------------------ */
/*  shared partials                                                    */
/* ------------------------------------------------------------------ */
function statusbar(dark = false) {
  return `<div class="sb-time">9:41</div>
  <div class="sb-icons">
    ${icon('signal', 15, 2)}${icon('wifi', 15, 2)}${icon('battery', 17, 1.6)}
  </div>`;
}

function appbar(c, { title, sub, back = false, action = '', dark = false, avatar = false, plain = false }) {
  return `<header class="appbar ${dark ? 'on-dark' : ''}">
    ${back
      ? `<button class="iconbtn ghost" data-go="${c.state.prev || 'home'}" aria-label="back">${icon('arrowLeft', 20)}</button>`
      : avatar
        ? `<div class="avatar sm">${c.state.lang === 'bn' ? 'সা' : 'SA'}</div>`
        : plain ? '' : `<div class="brand-dot">${icon('bolt', 18, 2.2)}</div>`}
    <div class="grow">
      <div class="title">${title}</div>
      ${sub ? `<div class="sub">${sub}</div>` : ''}
    </div>
    ${action}
  </header>`;
}

function tabbar(c) {
  const items = [
    ['home', 'home', 'nav.home'],
    ['usage', 'chart', 'nav.usage'],
    ['recharge', 'wallet', 'nav.recharge'],
    ['alerts', 'bell', 'nav.alerts'],
    ['profile', 'user', 'nav.profile'],
  ];
  return items.map(([p, ic, k]) => `
    <button class="t ${c.state.page === p ? 'active' : ''}" data-go="${p}">
      ${icon(ic, 21, c.state.page === p ? 2.1 : 1.7)}
      <span>${c.t(k)}</span>
    </button>`).join('');
}

const sectionHead = (title, linkText, go) => `
  <div class="section-head">
    <div class="h3">${title}</div>
    ${linkText ? `<button class="link" data-go="${go}">${linkText}</button>` : ''}
  </div>`;

/* ------------------------------------------------------------------ */
/*  1 · splash                                                         */
/* ------------------------------------------------------------------ */
const splash = (c) => `
<div class="screen splash-screen">
  <div class="splash">
    <div class="orb a"></div><div class="orb b"></div><div class="grid-lines"></div>
    <div class="sb-inline">${statusbar()}</div>
    <div class="brandmark">${icon('bolt', 38, 2.4)}</div>
    <h1>${c.t('splash.tagline1')}<span>${c.t('splash.tagline2')}</span></h1>
    <p class="tag">${c.t('splash.sub')}</p>
    <div class="feats">
      <div class="feat"><span class="fi">${icon('gauge', 16, 2)}</span>${c.t('splash.f1')}</div>
      <div class="feat"><span class="fi">${icon('bell', 16, 2)}</span>${c.t('splash.f2')}</div>
      <div class="feat"><span class="fi">${icon('sparkles', 16, 2)}</span>${c.t('splash.f3')}</div>
    </div>
    <div class="preview">
      <div class="pv" style="align-items:center">
        <div>
          <div class="pk">${c.t('home.balance')}</div>
          <div class="pa num" style="margin-top:6px"><span class="pcur">৳</span>${money(1240.75, c.state.lang, 2)}</div>
        </div>
        <div class="pd">${c.t('home.checked')}</div>
      </div>
      <svg viewBox="0 0 260 34" preserveAspectRatio="none" style="display:block;width:100%;height:34px;margin-top:10px">
        <defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4CE3AF" stop-opacity=".5"/><stop offset="100%" stop-color="#4CE3AF" stop-opacity="0"/>
        </linearGradient></defs>
        <path d="M2 26 L38 20 L74 23 L110 12 L146 17 L182 6 L218 11 L258 4" fill="none" stroke="#5FEBBE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M2 26 L38 20 L74 23 L110 12 L146 17 L182 6 L218 11 L258 4 L258 34 L2 34 Z" fill="url(#sp)"/>
      </svg>
      <div class="pfoot">
        <span>${c.t('home.meter')} · <b class="num">${localizeDigits('3400123456', c.state.lang)}</b></span>
        <span class="ppill">${icon('clock', 11, 2.2)} ${c.t('home.predictTitle')}</span>
      </div>
    </div>
    <div class="bottom">
      <button class="btn btn-primary" data-go="login">${c.t('splash.cta')} ${icon('arrowRight', 18, 2)}</button>
      <div class="alt">${c.t('splash.alt')} <b data-go="login" style="cursor:pointer">${c.t('splash.altLink')}</b></div>
      <div class="ver">${c.t('splash.ver')}</div>
    </div>
  </div>
</div>`;

/* ------------------------------------------------------------------ */
/*  2 · login                                                          */
/* ------------------------------------------------------------------ */
const login = (c) => `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('login.title'), sub: c.t('login.sub') })}
  <div class="body stack">
    <div class="card" style="padding:20px 16px">
      <div class="row gap-6 mb-12" style="align-items:center">
        <div class="brandmark" style="width:44px;height:44px;border-radius:14px;background:linear-gradient(160deg,#1DD396,#0A6B47);display:grid;place-items:center;color:#fff">${icon('bolt', 22, 2.2)}</div>
        <div class="grow">
          <div class="h3">${c.t('app.name')}</div>
          <div class="tiny">${c.t('app.sub')}</div>
        </div>
        <span class="pill green">${icon('shield', 12, 2)} ${c.t('common.secure')}</span>
      </div>
      <div class="field mb-12">
        <label>${c.t('login.account')}</label>
        <div class="input">
          <span class="lead">${icon('meter', 19)}</span>
          <input type="text" value="${localizeDigits('3400123456', c.state.lang)}" placeholder="${c.t('login.accountPh')}" />
        </div>
      </div>
      <div class="field">
        <label>${c.t('login.password')}</label>
        <div class="input">
          <span class="lead">${icon('lock', 19)}</span>
          <input type="password" value="desco-pass" placeholder="${c.t('login.passwordPh')}" />
          <span class="lead">${icon('eye', 18)}</span>
        </div>
      </div>
      <div class="row between mt-12">
        <div class="checkline"><span class="cbox on">${icon('check', 12, 2.6)}</span>${c.t('login.remember')}</div>
        <button class="link-btn">${c.t('login.forgot')}</button>
      </div>
    </div>
    <button class="btn btn-primary" data-go="otp">${c.t('login.cta')}</button>
    <button class="btn btn-ghost" data-go="home">${c.t('login.demo')}</button>
    <div class="glass-note">${icon('shield', 17, 2)}<span>${c.t('login.privacy')}</span></div>
    <div class="center tiny mt-8">${c.t('login.help')}</div>
    <div class="auth-foot" style="margin-top:auto;padding-top:18px">
      <div class="tiny center">${c.t('about.disclaimer')}</div>
      <div class="tiny center" style="margin-top:6px;opacity:.75">${c.t('common.version')}</div>
    </div>
  </div>
</div>`;

/* ------------------------------------------------------------------ */
/*  3 · otp                                                            */
/* ------------------------------------------------------------------ */
const otp = (c) => `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('otp.title') })}
  <div class="body stack">
    <p class="muted" style="margin:2px 2px 4px">${c.t('otp.sub')}</p>
    <div class="otp">
      ${localizeDigits('4', c.state.lang) === '4' ? '' : ''}
      <div class="o filled">${localizeDigits('7', c.state.lang)}</div>
      <div class="o filled">${localizeDigits('2', c.state.lang)}</div>
      <div class="o cursor">${localizeDigits('9', c.state.lang)}</div>
      <div class="o empty"><span class="caret"></span></div>
    </div>
    <div class="row between">
      <span class="tiny">${c.t('otp.resend')} <b class="num">${localizeDigits('00:42', c.state.lang)}</b></span>
      <button class="link-btn">${c.t('otp.resendNow')}</button>
    </div>
    <button class="btn btn-primary mt-8" data-go="home">${c.t('otp.verify')}</button>
    <div class="glass-note">${icon('info', 17, 2)}<span>${c.t('otp.hint')}</span></div>
  </div>
</div>`;

/* ------------------------------------------------------------------ */
/*  4 · home                                                           */
/* ------------------------------------------------------------------ */
const sparkline = `<svg class="spark" width="86" height="38" viewBox="0 0 86 38" fill="none">
  <path d="M1 30 L13 24 L25 27 L37 16 L49 21 L61 9 L73 13 L85 6" stroke="#4CE3AF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="85" cy="6" r="3" fill="#7BF0C6"/>
</svg>`;

const home = (c) => {
  const { lang } = c.state;
  const unreadDots = c.state.lang === 'bn' ? '২' : '2';
  return `
<div class="screen">
  ${appbar(c, {
    avatar: true,
    title: `${c.t('home.greet')}, ${lang === 'bn' ? 'সাকিব' : 'Sakib'}`,
    sub: c.t('home.sub'),
    action: `<button class="iconbtn" data-go="notifications" aria-label="notifications" style="position:relative">${icon('bell', 19)}<span class="dot"></span></button>
             <button class="iconbtn ghost" data-go="settings" aria-label="settings">${icon('settings', 19)}</button>`,
  })}

  <div class="body stack">
    <div class="notice">
      <span class="ni">${icon('alert', 15, 2.2)}</span>
      <div class="nt">${c.t('home.notice')}</div>
    </div>

    <div class="hero">
      <div class="row between" style="align-items:flex-start">
        <div>
          <span class="badge">${icon('bolt', 12, 2.4)} ${c.t('app.name')}</span>
          <div class="meter">${c.t('home.meter')} · <span class="num">${localizeDigits(data.meter.no, lang)}</span></div>
        </div>
        <span class="pill dark">${icon('checkCircle', 12, 2.2)} ${c.t('common.active')}</span>
      </div>
      <div class="amount">
        <span class="cur">৳</span>
        <span class="val num">${money(1240, lang, 0)}</span>
        <span class="dec num">.${localizeDigits('75', lang)}</span>
      </div>
      <div class="tiny" style="color:rgba(234,251,243,.55);margin-top:4px">${c.t('home.balance')} · ${c.t('home.checked')}</div>
      ${sparkline}
      <div class="meta">
        <div>
          <div class="k">${c.t('home.lastRecharge')}</div>
          <div class="v">${lang === 'bn' ? '৮ ডিসেম্বর' : '08 Dec'} · ৳${int(1000, lang)}</div>
        </div>
        <div style="text-align:right">
          <div class="k">${c.t('home.todayUsage')}</div>
          <div class="v">৳${money(data.today.used, lang, 2)}</div>
        </div>
      </div>
    </div>

    <div class="quick">
      <a data-go="recharge"><span class="qi green">${icon('plus', 19, 2.4)}</span><span class="qt">${c.t('home.recharge')}</span></a>
      <a data-go="history"><span class="qi blue">${icon('history', 19)}</span><span class="qt">${c.t('home.history')}</span></a>
      <a data-go="usage"><span class="qi violet">${icon('chart', 19)}</span><span class="qt">${c.t('home.usage')}</span></a>
      <a data-go="alerts"><span class="qi amber">${icon('bell', 19)}</span><span class="qt">${c.t('home.alert')}</span></a>
    </div>

    <div class="card" style="background:linear-gradient(155deg,#E9FBF3,#F7FDFA);border-color:#CFEEDF">
      <div class="row" style="align-items:flex-start">
        <span class="qi violet" style="width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:0 0 auto">${icon('sparkles', 18)}</span>
        <div class="grow">
          <div class="h3">${c.t('home.predictTitle')}</div>
          <div class="tiny mt-4">${c.t('home.predictSub')}</div>
        </div>
        <span class="pill green">${localizeDigits('92', lang)}%</span>
      </div>
      <button class="btn btn-sm btn-soft mt-12" data-go="forecast" style="width:100%">${c.t('home.predictCta')} ${icon('chevronRight', 15, 2.2)}</button>
    </div>

    <div class="card tight">
      <div class="row between">
        <div class="h3">${c.t('usage.thisMonth')}</div>
        <span class="pill green">${icon('trendingDown', 12, 2.2)} ${localizeDigits('14', lang)}%</span>
      </div>
      <div class="row between mt-8" style="align-items:baseline">
        <div class="num" style="font-size:26px;font-weight:700;letter-spacing:-.02em">৳${money(data.month.spent, lang, 2)}</div>
        <div class="tiny">${localizeDigits('224', lang)} ${c.t('usage.units')} · ${c.t('usage.lastMonth')} ৳${int(data.month.last, lang)}</div>
      </div>
      <div style="height:7px;border-radius:99px;background:var(--line-2);margin-top:11px;overflow:hidden">
        <div style="width:68%;height:100%;border-radius:99px;background:linear-gradient(90deg,#18C68A,#0B7F53)"></div>
      </div>
      <div class="row between tiny mt-4"><span>৳${money(data.month.spent, lang, 2)}</span><span>৳${int(2100, lang)}</span></div>
    </div>

    ${sectionHead(c.t('home.recent'), c.t('common.seeAll'), 'history')}
    <div class="card tight" style="padding:2px 14px">
      <div class="rows">
        ${c.data.txns.slice(0, 3).map((x) => row(c, x)).join('')}
      </div>
    </div>

  </div>
</div>`;
};

function row(c, x) {
  const { lang } = c.state;
  const isR = x.type === 'recharge';
  return `<div class="r">
    <span class="ri ${isR ? 'qi green' : 'qi amber'}">${icon(isR ? 'plus' : 'bolt', 17, 2.2)}</span>
    <div class="grow">
      <div class="rt">${L(x.title, lang)}</div>
      <div class="rs">${L(x.sub, lang)}</div>
    </div>
    <div class="rv ${isR ? 'pos' : 'neg'}">${isR ? '+' : '−'}৳${money(Math.abs(x.amount), lang, 2)}</div>
  </div>`;
}

/* ------------------------------------------------------------------ */
/*  5 · usage                                                          */
/* ------------------------------------------------------------------ */
const usage = (c) => {
  const { lang } = c.state;
  const max = Math.max(...data.days.map((d) => d.v));
  const dayName = { Wed: 'বুধ', Thu: 'বৃহঃ', Fri: 'শুক্র', Sat: 'শনি', Sun: 'রবি', Mon: 'সোম', Tue: 'মঙ্গল' };
  return `
<div class="screen usage-screen">
  ${appbar(c, {
    title: c.t('usage.title'), sub: c.t('usage.sub'),
    action: `<button class="iconbtn" data-go="forecast">${icon('sparkles', 19)}</button>`,
  })}
  <div class="body stack">
    <div class="seg">
      <button class="active">${c.t('usage.daily')}</button>
      <button>${c.t('usage.weekly')}</button>
      <button>${c.t('usage.monthly')}</button>
    </div>

    <div class="stats">
      <div class="stat">
        <div class="sk">${c.t('usage.thisMonth')}</div>
        <div class="sv">৳${int(data.month.spent, lang)}</div>
        <div class="pill green mt-8">${icon('trendingDown', 11, 2.4)} ${localizeDigits('14', lang)}%</div>
      </div>
      <div class="stat">
        <div class="sk">${c.t('usage.avgDay')}</div>
        <div class="sv">৳${money(51.4, lang, 2)}</div>
        <div class="pill grey mt-8">${localizeDigits('8.2', lang)} ${c.t('usage.units')}</div>
      </div>
    </div>

    <div class="card">
      <div class="row between">
        <div class="h3">${c.t('usage.chart')}</div>
        <span class="pill green">${icon('trendingDown', 12, 2.2)} ${localizeDigits('8', lang)}%</span>
      </div>
      <div class="bars mt-16">
        ${data.days.map((d, i) => `
          <div class="b ${i === 3 ? 'peak' : i === 6 ? '' : 'dim'}">
            <span class="bv">${localizeDigits(d.v, lang)}</span>
            <div class="bar" style="height:${Math.round(20 + (d.v / max) * 58)}px"></div>
            <span class="bl">${lang === 'bn' ? dayName[d.d] : d.d}</span>
          </div>`).join('')}
      </div>
    </div>

    ${sectionHead(c.t('usage.breakdown'))}
    <div class="card tight" style="padding:2px 14px 8px">
      ${[
        ['ac', 'ac', 38, '#3B7BF6'],
        ['fridge', 'layers', 24, '#0FA36B'],
        ['light', 'bolt', 21, '#F0A020'],
        ['others', 'gauge', 17, '#7C5CFC'],
      ].map(([k, ic, pct, col], i, arr) => `
        <div class="row gap-8" style="padding:7px 0;gap:10px;${i < arr.length - 1 ? 'border-bottom:1px solid var(--line-2)' : ''}">
          <span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:0 0 auto;background:${col}14;color:${col}">${icon(ic, 14, 2.1)}</span>
          <div class="grow">
            <div class="row between" style="font-size:12px;font-weight:600">
              <span>${c.t('usage.' + k)}</span>
              <span class="num">${localizeDigits(pct, lang)}%</span>
            </div>
            <div style="height:5px;border-radius:99px;background:var(--line-2);margin-top:5px;overflow:hidden">
              <div style="width:${pct}%;height:100%;border-radius:99px;background:${col};opacity:.9"></div>
            </div>
          </div>
        </div>`).join('')}
    </div>

    <div class="tiny center">${c.t('usage.tip')}</div>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  6 · forecast                                                       */
/* ------------------------------------------------------------------ */
const forecast = (c) => {
  const { lang } = c.state;
  const points = [1240, 1120, 980, 860, 700, 540, 380, 210];
  const w = 320, h = 96;
  const max = 1300, min = 0;
  const path = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((p - min) / (max - min)) * h;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  return `
<div class="screen">
  ${appbar(c, {
    back: true, title: c.t('forecast.title'), sub: c.t('forecast.sub'),
    action: `<span class="pill grey">${icon('sparkles', 12, 2.2)} AI</span>`,
  })}
  <div class="body stack">
    <div class="hero" style="padding-bottom:20px">
      <span class="badge">${icon('sparkles', 12, 2.4)} ${c.t('forecast.title')}</span>
      <div class="tiny" style="color:rgba(234,251,243,.62);margin-top:12px">${c.t('forecast.hero')}</div>
      <div style="font-size:24px;font-weight:700;letter-spacing:-.02em;margin-top:4px">${c.t('forecast.heroDate')}</div>
      <div class="row gap-8 mt-12">
        <span class="pill dark">${icon('clock', 12, 2.2)} ${c.t('forecast.inDays')}</span>
        <span class="pill dark">${icon('shield', 12, 2.2)} ${c.t('forecast.confidence')}</span>
      </div>
      <div style="position:absolute;right:16px;bottom:18px;opacity:.9;color:#4CE3AF">${icon('gauge', 54, 1.4)}</div>
    </div>

    <div class="card">
      <div class="h3">${c.t('forecast.projection')}</div>
      <div class="tiny mt-4">${c.t('forecast.projectionSub')}</div>
      <svg class="chart mt-12" viewBox="0 0 ${w} ${h + 18}" preserveAspectRatio="none" style="height:118px">
        <defs>
          <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#18C68A" stop-opacity=".34"/>
            <stop offset="100%" stop-color="#18C68A" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${[0.25, 0.5, 0.75].map((g) => `<line x1="0" y1="${h * g}" x2="${w}" y2="${h * g}" stroke="var(--line-2)" stroke-width="1"/>`).join('')}
        <path d="${path} L${w} ${h} L0 ${h} Z" fill="url(#fg)"/>
        <path d="${path}" fill="none" stroke="#0FA36B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${w}" cy="${(h - (210 / max) * h).toFixed(1)}" r="4" fill="#0FA36B" stroke="var(--surface)" stroke-width="2.5"/>
      </svg>
      <div class="row between tiny" style="margin-top:6px">
        <span>${c.t('common.today')}</span><span>+${localizeDigits('3', lang)} ${c.t('common.days')}</span><span>+${localizeDigits('7', lang)} ${c.t('common.days')}</span>
      </div>
    </div>

    ${sectionHead(c.t('forecast.suggest'))}
    <div class="scroll-x">
      ${[
        { amt: 500, days: 10, tag: 'minimal', color: 'grey' },
        { amt: 1000, days: 20, tag: 'best', color: 'green', best: true },
        { amt: 2000, days: 40, tag: 'safe', color: 'grey' },
      ].map((s) => `
        <div class="card tight" style="min-width:138px;${s.best ? 'border-color:rgba(15,163,107,.45);box-shadow:0 10px 24px -16px rgba(15,163,107,.9)' : ''}">
          ${s.best ? `<span class="pill green mb-8" style="margin-bottom:8px">${c.t('forecast.best')}</span>` : `<span class="pill grey" style="margin-bottom:8px">${c.t('forecast.' + s.tag)}</span>`}
          <div class="num" style="font-size:22px;font-weight:700;letter-spacing:-.02em;margin-top:6px">৳${int(s.amt, lang)}</div>
          <div class="tiny mt-4">${c.t('forecast.covers')} ${localizeDigits(s.days, lang)} ${c.t('forecast.dayWord')}</div>
        </div>`).join('')}
    </div>

    <div class="card">
      <div class="row gap-6" style="gap:8px"><span class="qi blue" style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center">${icon('info', 16, 2.2)}</span><div class="h3">${c.t('forecast.howTitle')}</div></div>
      <p class="muted mt-8" style="margin-bottom:0">${c.t('forecast.how')}</p>
      <div class="divider"></div>
      <div class="tiny">${c.t('forecast.disclaimer')}</div>
    </div>
    <button class="btn btn-primary" data-go="recharge">${c.t('nav.recharge')} ${icon('arrowRight', 17, 2.2)}</button>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  7 · recharge                                                       */
/* ------------------------------------------------------------------ */
const recharge = (c) => {
  const { lang } = c.state;
  return `
<div class="screen recharge-screen">
  ${appbar(c, { title: c.t('recharge.title'), sub: c.t('recharge.sub'), action: `<button class="iconbtn" data-go="history">${icon('receipt', 19)}</button>` })}
  <div class="body stack">
    <div class="card tight row">
      <span class="qi green" style="width:40px;height:40px;border-radius:13px;display:grid;place-items:center">${icon('meter', 19)}</span>
      <div class="grow">
        <div class="tiny">${c.t('recharge.meterLabel')}</div>
        <div class="num" style="font-size:13.5px;font-weight:600;margin-top:2px">${localizeDigits(data.meter.no, lang)}</div>
      </div>
      <div style="text-align:right">
        <div class="tiny">${c.t('home.balance')}</div>
        <div class="num" style="font-size:13.5px;font-weight:700;margin-top:2px">৳${money(data.meter.balance, lang, 2)}</div>
      </div>
    </div>

    <div class="card">
      <div class="h3">${c.t('recharge.amount')}</div>
      <div class="chips mt-12">
        ${[200, 500, 1000, 2000].map((v) => `<button class="chip ${v === 1000 ? 'active' : ''}">৳${int(v, lang)}</button>`).join('')}
      </div>
      <div class="input mt-12">
        <span class="lead" style="font-weight:700;font-size:15px">৳</span>
        <input type="text" style="font-size:17px;font-weight:600" value="${localizeDigits('1000', lang)}" />
        <span class="suffix">BDT</span>
      </div>
    </div>

    <div>
      <div class="h3" style="margin:2px 2px 10px">${c.t('recharge.method')}</div>
      <div class="pm-grid">
        ${data.methods.map((m, i) => `
          <div class="pm-tile ${i === 0 ? 'sel' : ''}">
            <span class="pm" style="background:${m.color}">${m.initials}</span>
            <div class="grow">
              <div class="pn">${L(m.name, lang)}</div>
              <div class="ps">${L(m.tag, lang)}</div>
            </div>
            <span class="radio ${i === 0 ? 'on' : ''}" style="width:16px;height:16px"></span>
          </div>`).join('')}
      </div>
    </div>

    <div class="receipt" style="padding:10px 14px">
      <div class="kv" style="padding:4px 0"><span class="k">${c.t('recharge.amount')}</span><span class="v num">৳${money(1000, lang, 2)}</span></div>
      <div class="kv" style="padding:4px 0"><span class="k">${c.t('recharge.fee')}</span><span class="v num">৳${money(0, lang, 2)}</span></div>
      <div class="divider" style="margin:4px 0"></div>
      <div class="kv" style="padding:4px 0"><span class="k" style="font-weight:600;color:var(--ink)">${c.t('recharge.total')}</span><span class="v num" style="font-size:15px">৳${money(1000, lang, 2)}</span></div>
    </div>

    <button class="btn btn-primary" data-go="success">${c.t('recharge.pay')} · ৳${int(1000, lang)}</button>
    <div class="tiny center" style="margin-top:-2px">${icon('lock', 12, 2)} ${c.t('recharge.secure')}</div>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  8 · recharge success                                               */
/* ------------------------------------------------------------------ */
const success = (c) => {
  const { lang } = c.state;
  return `
<div class="screen">
  ${appbar(c, { title: c.t('success.title'), plain: true, action: `<button class="iconbtn ghost" data-go="home">${icon('x', 19)}</button>` })}
  <div class="body stack">
    <div style="padding:8px 0 2px">
      <div class="success-ring">${icon('check', 44, 2.6)}</div>
      <div class="center mt-16">
        <div class="h3">${c.t('success.sub')}</div>
        <div class="num" style="font-size:38px;font-weight:700;letter-spacing:-.03em;margin-top:8px">৳${money(1000, lang, 2)}</div>
      </div>
    </div>

    <div class="receipt" style="background:var(--surface)">
      <div class="kv"><span class="k">${c.t('success.amount')}</span><span class="v num">৳${money(1000, lang, 2)}</span></div>
      <div class="kv"><span class="k">${c.t('success.newBalance')}</span><span class="v num">৳${money(2240.75, lang, 2)}</span></div>
      <div class="kv"><span class="k">${c.t('recharge.meterLabel')}</span><span class="v num">${localizeDigits('3400123456', lang)}</span></div>
      <div class="kv"><span class="k">${c.t('success.method')}</span><span class="v">bKash ·••${localizeDigits('4821', lang)}</span></div>
      <div class="kv"><span class="k">${c.t('success.time')}</span><span class="v">${lang === 'bn' ? '৯ ডিসে, সন্ধ্যা ৭:৪২' : '09 Dec, 7:42 PM'}</span></div>
      <div class="kv"><span class="k">${c.t('success.txn')}</span><span class="v num" style="display:flex;align-items:center;gap:6px">BK${localizeDigits('9924710', lang)} ${icon('copy', 13, 2)}</span></div>
    </div>

    <div class="glass-note">${icon('mail', 16, 2)}<span>${c.t('success.sms')}</span></div>
    <button class="btn btn-ghost">${icon('download', 18, 2)} ${c.t('success.receipt')}</button>
    <button class="btn btn-primary" data-go="home">${c.t('success.home')}</button>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  9 · history                                                        */
/* ------------------------------------------------------------------ */
const history = (c) => {
  const { lang } = c.state;
  const groups = [
    { day: { en: 'Today · 09 Dec', bn: 'আজ · ৯ ডিসে' }, items: c.data.txns.slice(0, 1) },
    { day: { en: '08 Dec', bn: '৮ ডিসেম্বর' }, items: c.data.txns.slice(1, 3) },
    { day: { en: 'Nov 2026', bn: 'নভেম্বর ২০২৬' }, items: c.data.txns.slice(3) },
  ];
  return `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('history.title'), sub: c.t('history.sub'), action: `<button class="iconbtn">${icon('filter', 18)}</button>` })}
  <div class="body stack">
    <div class="card" style="background:linear-gradient(150deg,#0B3D2C,#061E17);color:#EAFBF3;border:0">
      <div class="tiny" style="color:rgba(234,251,243,.6)">${c.t('history.total')}</div>
      <div class="num" style="font-size:30px;font-weight:700;letter-spacing:-.02em;margin-top:4px">৳${money(2500, lang, 2)}</div>
      <div class="row gap-8 mt-12">
        <span class="pill dark">${icon('trendingUp', 12, 2.2)} 3 ${c.t('history.recharge')}</span>
        <span class="pill dark">${icon('bolt', 12, 2.2)} ${localizeDigits('224', lang)} ${c.t('usage.units')}</span>
      </div>
    </div>

    <div class="chips">
      <button class="chip active">${c.t('history.all')}</button>
      <button class="chip">${c.t('history.recharge')}</button>
      <button class="chip">${c.t('history.usage')}</button>
      <button class="chip">${localizeDigits('3', lang)} ${c.t('common.days')}</button>
    </div>

    ${groups.map((g) => `
      <div>
        <div class="label" style="margin:4px 2px 8px">${L(g.day, lang)}</div>
        <div class="card tight" style="padding:2px 14px">
          <div class="rows">${g.items.map((x) => row(c, x)).join('')}</div>
        </div>
      </div>`).join('')}

  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  10 · alerts                                                        */
/* ------------------------------------------------------------------ */
const alerts = (c) => {
  const { lang } = c.state;
  const toggles = [
    ['alerts.push', true, 'bell'],
    ['alerts.low', true, 'alert'],
    ['alerts.outage', true, 'bolt'],
    ['alerts.weekly', false, 'calendar'],
  ];
  return `
<div class="screen">
  ${appbar(c, { title: c.t('alerts.title'), sub: c.t('alerts.sub'), action: `<button class="iconbtn ghost" data-go="notifications">${icon('bell', 19)}</button>` })}
  <div class="body stack">
    <div class="card" style="background:linear-gradient(155deg,#FFF7E8,#FFFDF8);border-color:#F6E3BF">
      <div class="row between">
        <div>
          <div class="tiny">${c.t('alerts.threshold')}</div>
          <div class="num" style="font-size:32px;font-weight:700;letter-spacing:-.02em;margin-top:4px">৳${int(300, lang)}</div>
        </div>
        <span class="pill amber">${icon('alert', 12, 2.2)} ${c.t('alerts.left')}</span>
      </div>
      <div class="mt-16">
        <div class="slider"><span class="knob"></span></div>
        <div class="ticks"><span>৳${int(50, lang)}</span><span>৳${int(300, lang)}</span><span>৳${int(1000, lang)}</span></div>
      </div>
      <div class="tiny mt-8">${c.t('alerts.thresholdSub')}</div>
    </div>

    <div class="card tight" style="padding:4px 14px">
      ${toggles.map(([k, on, ic], i) => `
        <div class="row" style="padding:13px 0;${i < toggles.length - 1 ? 'border-bottom:1px solid var(--line-2)' : ''}">
          <span class="qi ${on ? 'green' : 'grey'}" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon(ic, 16, 2)}</span>
          <div class="grow" style="font-size:13px;font-weight:600">${c.t(k)}</div>
          <span class="switch ${on ? 'on' : ''}"></span>
        </div>`).join('')}
    </div>

    <div class="card tight">
      <div class="row">
        <span class="qi blue" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon('moon', 16, 2)}</span>
        <div class="grow">
          <div style="font-size:13px;font-weight:600">${c.t('alerts.quiet')}</div>
          <div class="tiny" style="margin-top:2px">${c.t('alerts.quietSub')}</div>
        </div>
        <span class="switch on"></span>
      </div>
    </div>

    <button class="btn btn-ghost">${icon('bell', 17, 2)} ${c.t('alerts.test')}</button>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  11 · meters                                                        */
/* ------------------------------------------------------------------ */
const meters = (c) => {
  const { lang } = c.state;
  return `
<div class="screen">
  ${appbar(c, { title: c.t('meters.title'), sub: c.t('meters.sub'), action: `<button class="iconbtn brand" data-go="addMeter">${icon('plus', 20, 2.4)}</button>` })}
  <div class="body stack">
    <div class="card" style="background:linear-gradient(150deg,#0B3D2C,#061E17);color:#EAFBF3;border:0">
      <div class="tiny" style="color:rgba(234,251,243,.6)">${c.t('meters.total')}</div>
      <div class="num" style="font-size:30px;font-weight:700;letter-spacing:-.02em;margin-top:4px">৳${money(1595.25, lang, 2)}</div>
      <div class="row gap-8 mt-12">
        <span class="pill dark">${icon('layers', 12, 2.2)} ${localizeDigits('3', lang)} ${c.t('profile.meters')}</span>
        <span class="pill dark">${icon('bolt', 12, 2.2)} DESCO · NESCO</span>
      </div>
    </div>

    <div class="stack-sm">
      ${c.data.meters.map((m) => `
        <div class="meter-card ${m.isDefault ? 'default' : ''} ${m.low ? 'low' : ''}">
          <span class="mi">${icon(m.low ? 'alert' : 'meter', 20)}</span>
          <div class="grow">
            <div class="row gap-6" style="gap:6px">
              <span style="font-size:13.5px;font-weight:600">${L(m.label, lang)}</span>
              ${m.isDefault ? `<span class="pill green">${c.t('common.default')}</span>` : ''}
              ${m.low ? `<span class="pill amber">${c.t('meters.low')}</span>` : ''}
            </div>
            <div class="tiny mt-4">${m.provider} · <span class="num">${localizeDigits(m.no, lang)}</span></div>
          </div>
          <div style="text-align:right">
            <div class="num" style="font-size:15px;font-weight:700">৳${money(m.balance, lang, 2)}</div>
            <div class="tiny" style="margin-top:2px">${c.t('meters.balance')}</div>
          </div>
        </div>`).join('')}
    </div>

    <button class="btn btn-ghost" data-go="addMeter">${icon('plus', 18, 2.2)} ${c.t('meters.add')}</button>

    <div class="card tight" style="background:var(--surface-2)">
      <div class="row gap-8" style="gap:10px">
        <span class="qi violet" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon('sparkles', 16, 2)}</span>
        <div class="grow">
          <div style="font-size:12.5px;font-weight:600">${c.t('home.predictTitle')}</div>
          <div class="tiny" style="margin-top:2px">${c.t('home.predictSub')}</div>
        </div>
        <button class="btn btn-sm btn-soft" data-go="forecast" style="padding:0 12px;height:34px">${c.t('home.predictCta')}</button>
      </div>
    </div>
    <div class="tiny center">${c.t('meters.swipe')}</div>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  12 · add meter                                                     */
/* ------------------------------------------------------------------ */
const addMeter = (c) => {
  const { lang } = c.state;
  return `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('addMeter.title'), sub: c.t('addMeter.step') })}
  <div class="body stack">
    <div class="stepbar" style="display:flex;gap:6px;padding:0 2px">
      <span style="flex:1;height:4px;border-radius:9px;background:var(--brand)"></span>
      <span style="flex:1;height:4px;border-radius:9px;background:var(--brand)"></span>
      <span style="flex:1;height:4px;border-radius:9px;background:var(--line)"></span>
    </div>

    <div class="card" style="padding:18px 16px">
      <p class="muted" style="margin-top:0">${c.t('addMeter.sub')}</p>
      <div class="field mb-12">
        <label>${c.t('addMeter.nickname')}</label>
        <div class="input"><span class="lead">${icon('edit', 18)}</span><input type="text" placeholder="${c.t('addMeter.nicknamePh')}" /></div>
      </div>
      <div class="field mb-12">
        <label>${c.t('addMeter.number')}</label>
        <div class="input"><span class="lead">${icon('meter', 18)}</span><input type="text" placeholder="${c.t('addMeter.numberPh')}" /><span class="suffix">${icon('qr', 18)}</span></div>
      </div>
      <div class="field mb-12">
        <label>${c.t('addMeter.provider')}</label>
        <div class="seg"><button class="active">DESCO</button><button>NESCO</button></div>
      </div>
      <div class="field">
        <label>${c.t('addMeter.address')}</label>
        <div class="input"><span class="lead">${icon('home', 18)}</span><input type="text" placeholder="${c.t('addMeter.addressPh')}" /></div>
      </div>
    </div>

    <div class="glass-note">${icon('info', 16, 2)}<span>${c.t('addMeter.hint')}</span></div>
    <button class="btn btn-primary" data-go="meters">${c.t('addMeter.save')}</button>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  13 · notifications                                                 */
/* ------------------------------------------------------------------ */
const notifications = (c) => {
  const { lang } = c.state;
  const tone = { alert: 'amber', bolt: 'green', info: 'blue', chart: 'violet', shield: 'grey' };
  return `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('notifications.title'), sub: c.t('notifications.sub'), action: `<button class="iconbtn ghost" title="${c.t('notifications.markAll')}">${icon('checkCircle', 19)}</button>` })}
  <div class="body stack">
    <div class="row between">
      <div class="chips">
        <button class="chip active">${c.t('notifications.all')}</button>
        <button class="chip">${c.t('notifications.notices')}</button>
      </div>
      <span class="badge-count">${localizeDigits('2', lang)}</span>
    </div>

    <div class="card tight" style="padding:6px 14px">
      <div class="rows">
        ${c.data.notices.map((n) => `
          <div class="r" style="align-items:flex-start;padding:13px 0">
            <span class="ri qi ${tone[n.kind]}">${icon(n.kind === 'bolt' ? 'bolt' : n.kind, 16, 2.1)}</span>
            <div class="grow">
              <div class="rt" style="display:flex;align-items:center;gap:6px">
                <span>${L(n.title, lang)}</span>
                ${n.unread ? '<span class="tag-dot"></span>' : ''}
              </div>
              <div class="rs">${L(n.sub, lang)}</div>
              <div class="tiny" style="margin-top:5px">${L(n.time, lang)}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="card tight" style="padding:4px 14px">
      <div class="row" style="padding:12px 0;border-bottom:1px solid var(--line-2)" data-go="alerts">
        <span class="qi amber" style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center">${icon('bell', 15, 2)}</span>
        <div class="grow" style="font-size:12.5px;font-weight:600">${c.t('settings.alerts')}</div>
        <span style="color:var(--ink-3)">${icon('chevronRight', 15, 2)}</span>
      </div>
      <div class="row" style="padding:12px 0">
        <span class="qi violet" style="width:30px;height:30px;border-radius:10px;display:grid;place-items:center">${icon('moon', 15, 2)}</span>
        <div class="grow">
          <div style="font-size:12.5px;font-weight:600">${c.t('alerts.quiet')}</div>
          <div class="tiny" style="margin-top:2px">${c.t('alerts.quietSub')}</div>
        </div>
        <span class="switch on"></span>
      </div>
    </div>

  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  14 · profile                                                       */
/* ------------------------------------------------------------------ */
const profile = (c) => {
  const { lang } = c.state;
  return `
<div class="screen">
  ${appbar(c, { title: c.t('profile.title'), sub: c.t('profile.sub'), action: `<button class="iconbtn" data-go="settings">${icon('settings', 19)}</button>` })}
  <div class="body stack">
    <div class="card" style="text-align:center;padding:20px 16px">
      <div class="avatar lg" style="margin:0 auto">${lang === 'bn' ? 'সা' : 'SA'}</div>
      <div class="h2 mt-12">${lang === 'bn' ? 'সাকিব আহমেদ' : 'Sakib Ahmed'}</div>
      <div class="tiny mt-4">${c.t('profile.customerId')} · D-${localizeDigits('9928471', lang)}</div>
      <div class="row gap-6 mt-12" style="justify-content:center;gap:6px">
        <span class="pill green">${icon('checkCircle', 12, 2.2)} ${c.t('profile.verified')}</span>
        <span class="pill grey">${c.t('profile.since')} ${lang === 'bn' ? 'মার্চ ২০২৪' : 'Mar 2024'}</span>
      </div>
      <div class="stats mt-16" style="text-align:left">
        <div class="stat" style="box-shadow:none;background:var(--surface-2)">
          <div class="sk">${c.t('profile.meters')}</div>
          <div class="sv">${localizeDigits('3', lang)}</div>
        </div>
        <div class="stat" style="box-shadow:none;background:var(--surface-2)">
          <div class="sk">${c.t('profile.totalRecharge')}</div>
          <div class="sv">৳${int(12500, lang)}</div>
        </div>
      </div>
    </div>

    <div class="card tight" style="padding:4px 14px">
      ${[
        ['user', 'profile.edit', 'settings'],
        ['meter', 'profile.meters', 'meters'],
        ['shield', 'profile.security', 'settings'],
        ['globe', 'profile.language', 'settings'],
        ['help', 'profile.help', 'help'],
        ['info', 'profile.about', 'about'],
      ].map(([ic, k, go], i, arr) => `
        <div class="row" style="padding:11px 0;${i < arr.length - 1 ? 'border-bottom:1px solid var(--line-2)' : ''}" data-go="${go}">
          <span class="qi ${['green', 'blue', 'violet', 'amber', 'green', 'grey'][i]}" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon(ic, 16, 2)}</span>
          <div class="grow" style="font-size:13px;font-weight:600">${c.t(k)}</div>
          <span style="color:var(--ink-3)">${icon('chevronRight', 16, 2)}</span>
        </div>`).join('')}
    </div>

    <div class="tiny center">${c.t('common.version')} · ${c.t('about.madeWith')}</div>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  15 · settings                                                      */
/* ------------------------------------------------------------------ */
const settings = (c) => {
  const { lang } = c.state;
  const sec = (title) => `<div class="label" style="margin:6px 2px -2px">${title}</div>`;
  const toneOf = { bell: 'amber', moon: 'violet', shield: 'green', lock: 'blue', trash: 'red', download: 'blue', info: 'green', star: 'amber', receipt: 'violet' };
  const linkRow = (ic, k, extra = '', i = 0, n = 1, go = '') => `
    <div class="row" style="padding:13px 0;${i < n - 1 ? 'border-bottom:1px solid var(--line-2)' : ''}" ${go ? `data-go="${go}"` : ''}>
      <span class="qi ${toneOf[ic] || 'blue'}" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon(ic, 16, 2)}</span>
      <div class="grow"><div style="font-size:13px;font-weight:600">${k}</div>${extra}</div>
      <span style="color:var(--ink-3)">${icon('chevronRight', 16, 2)}</span>
    </div>`;
  return `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('settings.title'), sub: c.t('settings.sub') })}
  <div class="body stack">
    ${sec(c.t('settings.preferences'))}
    <div class="card tight" style="padding:14px">
      <div class="row between">
        <div class="row gap-6" style="gap:8px"><span style="color:var(--ink-2)">${icon('globe', 17, 2)}</span><span style="font-size:13px;font-weight:600">${c.t('settings.language')}</span></div>
        <div class="seg" style="width:150px">
          <button class="${lang === 'bn' ? 'active' : ''}" data-lang="bn">বাংলা</button>
          <button class="${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        </div>
      </div>
      <div class="divider" style="margin:12px 0"></div>
      <div class="row between">
        <div class="row gap-6" style="gap:8px"><span style="color:var(--ink-2)">${icon('sun', 17, 2)}</span><span style="font-size:13px;font-weight:600">${c.t('settings.theme')}</span></div>
        <div class="seg" style="width:186px">
          <button class="${c.state.theme === 'light' ? 'active' : ''}" data-theme="light">${c.t('settings.light')}</button>
          <button class="${c.state.theme === 'dark' ? 'active' : ''}" data-theme="dark">${c.t('settings.dark')}</button>
          <button data-theme="system">${c.t('settings.system')}</button>
        </div>
      </div>
    </div>

    ${sec(c.t('settings.notifications'))}
    <div class="card tight" style="padding:4px 14px">
      ${linkRow('bell', c.t('settings.alerts'), '', 0, 2, 'alerts')}
      ${linkRow('moon', c.t('alerts.quiet'), `<div class="tiny" style="margin-top:2px">${c.t('alerts.quietSub')}</div>`, 1, 2, 'alerts')}
    </div>

    ${sec(c.t('settings.security'))}
    <div class="card tight" style="padding:4px 14px">
      <div class="row" style="padding:13px 0;border-bottom:1px solid var(--line-2)">
        <span class="qi green" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon('shield', 16, 2)}</span>
        <div class="grow">
          <div style="font-size:13px;font-weight:600">${c.t('settings.biometric')}</div>
          <div class="tiny" style="margin-top:2px">${c.t('settings.biometricSub')}</div>
        </div>
        <span class="switch on"></span>
      </div>
      ${linkRow('lock', c.t('profile.security'), '', 0, 1, 'login')}
    </div>

    ${sec(c.t('settings.data'))}
    <div class="card tight" style="padding:4px 14px">
      ${linkRow('trash', c.t('settings.cache'), `<div class="tiny" style="margin-top:2px">${c.t('settings.cacheSub')}</div>`, 0, 2)}
      ${linkRow('download', c.t('settings.export'), '', 1, 2)}
    </div>

    ${sec(c.t('settings.about'))}
    <div class="card tight" style="padding:4px 14px">
      ${linkRow('info', c.t('settings.version'), `<div class="tiny" style="margin-top:2px">2.4.1 · stable</div>`, 0, 4, 'about')}
      ${linkRow('star', c.t('settings.rate'), '', 1, 4)}
      ${linkRow('shield', c.t('settings.privacy'), '', 2, 4, 'about')}
      ${linkRow('receipt', c.t('settings.terms'), '', 3, 4, 'about')}
    </div>

    <button class="btn btn-ghost" data-go="login" style="color:var(--red)">${icon('logout', 18, 2)} ${c.t('settings.signout')}</button>
    <div class="tiny center">${c.t('about.madeWith')}</div>
  </div>
</div>`;
};

/* ------------------------------------------------------------------ */
/*  16 · help                                                          */
/* ------------------------------------------------------------------ */
const help = (c) => `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('help.title'), sub: c.t('help.sub') })}
  <div class="body stack">
    <div class="input" style="height:46px">
      <span class="lead">${icon('search', 18)}</span>
      <input type="text" placeholder="${c.t('help.search')}" />
    </div>

    <div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[
        ['mail', 'help.email', 'green'],
        ['chat', 'help.chat', 'blue'],
        ['bolt', 'help.wa', 'violet'],
        ['phone', 'help.hours', 'amber'],
      ].map(([ic, k, tone]) => `
        <div class="card tight" style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">
          <span class="qi ${tone}" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center">${icon(ic, 16, 2)}</span>
          <div style="font-size:12.5px;font-weight:600;line-height:1.3">${c.t(k)}</div>
        </div>`).join('')}
    </div>

    ${sectionHead(c.t('help.faq'))}
    <div class="card tight" style="padding:2px 14px">
      ${[1, 2, 3, 4, 5].map((n) => `
        <div class="acc ${n === 1 ? 'open' : ''}">
          <div class="q"><span>${c.t('help.q' + n)}</span><span class="plus">${icon('plus', 15, 2.4)}</span></div>
          ${n === 1 ? `<div class="a">${c.t('help.a' + n)}</div>` : ''}
        </div>`).join('')}
    </div>

    <div class="glass-note">${icon('clock', 16, 2)}<span>${c.t('help.hours')} · support@prepaidpro.app</span></div>
  </div>
</div>`;

/* ------------------------------------------------------------------ */
/*  17 · about                                                         */
/* ------------------------------------------------------------------ */
const about = (c) => `
<div class="screen">
  ${appbar(c, { back: true, title: c.t('about.title'), sub: c.t('about.sub') })}
  <div class="body stack">
    <div class="card" style="text-align:center;padding:22px 16px">
      <div style="width:66px;height:66px;border-radius:20px;margin:0 auto;display:grid;place-items:center;color:#fff;background:linear-gradient(160deg,#1DD396,#0A6B47);box-shadow:0 16px 30px -16px rgba(24,198,138,.9)">${icon('bolt', 32, 2.4)}</div>
      <div class="h2 mt-12">${c.t('app.name')}</div>
      <div class="tiny mt-4">${c.t('app.sub')} · ${c.t('common.version')}</div>
      <div class="row gap-6 mt-12" style="justify-content:center;gap:6px">
        <span class="pill green">${icon('star', 12, 2.2)} 3.8</span>
        <span class="pill grey">10K+ installs</span>
        <span class="pill grey">${c.t('common.secure')}</span>
      </div>
    </div>

    <p class="muted" style="margin:0 2px">${c.t('about.what')}</p>

    <div class="card">
      <div class="h3 mb-8">${c.t('about.features')}</div>
      <div class="stack-sm">
        ${[1, 2, 3, 4, 5].map((n) => `
          <div class="row gap-8" style="gap:9px;font-size:12.5px">
            <span class="qi green" style="width:24px;height:24px;border-radius:8px;display:grid;place-items:center;flex:0 0 auto">${icon('check', 13, 2.6)}</span>
            ${c.t('about.f' + n)}
          </div>`).join('')}
      </div>
    </div>

    <div class="card" style="background:var(--surface-2)">
      <div class="row gap-6" style="gap:8px"><span style="color:var(--brand)">${icon('shield', 18, 2)}</span><div class="h3">${c.t('about.privacyTitle')}</div></div>
      <p class="muted mt-8" style="margin-bottom:0">${c.t('about.privacy')}</p>
    </div>

    <div class="glass-note">${icon('info', 16, 2)}<span>${c.t('about.disclaimer')}</span></div>

    <div class="card tight" style="padding:4px 14px">
      ${[['star', 'about.rate'], ['share', 'about.share'], ['receipt', 'about.terms'], ['shield', 'about.privacyLink']].map(([ic, k], i, a) => `
        <div class="row" style="padding:13px 0;${i < a.length - 1 ? 'border-bottom:1px solid var(--line-2)' : ''}">
          <span style="width:26px;color:var(--ink-2)">${icon(ic, 16, 2)}</span>
          <div class="grow" style="font-size:13px;font-weight:600">${c.t(k)}</div>
          <span style="color:var(--ink-3)">${icon('chevronRight', 16, 2)}</span>
        </div>`).join('')}
    </div>

    <div class="tiny center">${c.t('about.madeWith')}<br/>© 2026 PrepaidPro · <span class="num">v2.4.1</span></div>
  </div>
</div>`;

export const pages = {
  splash: { render: splash, tabbar: false, statusbar: false, dark: true },
  login: { render: login, tabbar: false, statusbar: true },
  otp: { render: otp, tabbar: false, statusbar: true },
  home: { render: home, tabbar: true, statusbar: true },
  usage: { render: usage, tabbar: true, statusbar: true },
  forecast: { render: forecast, tabbar: false, statusbar: true },
  recharge: { render: recharge, tabbar: true, statusbar: true },
  success: { render: success, tabbar: false, statusbar: true },
  history: { render: history, tabbar: false, statusbar: true },
  alerts: { render: alerts, tabbar: true, statusbar: true },
  meters: { render: meters, tabbar: false, statusbar: true },
  addMeter: { render: addMeter, tabbar: false, statusbar: true },
  notifications: { render: notifications, tabbar: false, statusbar: true },
  profile: { render: profile, tabbar: true, statusbar: true },
  settings: { render: settings, tabbar: false, statusbar: true },
  help: { render: help, tabbar: false, statusbar: true },
  about: { render: about, tabbar: false, statusbar: true },
};

export const pageOrder = Object.keys(pages);
export { statusbar };
