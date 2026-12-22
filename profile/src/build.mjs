// Профіль org на GitHub: збирає profile/README.md, README.uk.md і SVG-картки в profile/assets/.
// Запуск з кореня репо: `node profile/src/build.mjs` (Node 20+, без залежностей), результат — у PR разом із правкою.
// Лише публічна інформація: що таке Snotax, назви технологій, контакт.
// vendor.json — шляхи лого (бренд Snotax) і іконок технологій (simple-icons, CC0).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '..');
const ASSETS = 'https://raw.githubusercontent.com/Snotax-Solutions/.github/main/profile/assets';
const { icons, logo } = JSON.parse(fs.readFileSync(path.join(here, 'vendor.json'), 'utf8'));

const ORANGE = '#ED7D31';
const W = 900;
const NARROW = 360;
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

// Кольори сайту snotax.com: теплий світлий і майже чорний темний; помаранчевий лише для акцентів.
const THEMES = {
    light: { bg: '#f6f5f2', panel: '#ffffff', fg: '#16161a', muted: '#5d5d66', line: '#dcdad4', soft: '#ecebe6', dot: '#16161a' },
    dark: { bg: '#111114', panel: '#18181c', fg: '#f1f0ec', muted: '#9c9ba3', line: '#2a2a30', soft: '#222227', dot: '#f1f0ec' },
};

const TEXT = {
    en: {
        status: 'LAUNCHING SOON',
        headline: ['Commerce platform', 'for online stores.'],
        sub: 'Storefronts, checkout and store management in one place.',
        store: 'your-store',
        products: [['Sneakers', '$24'], ['Backpack', '$38'], ['Cap', '$22']],
        checkout: 'Checkout',
        paid: 'Order #1042 paid',
        paidSub: '2 items · $62 · in Orders now',
        whatKicker: 'WHAT SNOTAX DOES',
        features: [
            ['store', 'Storefronts', 'The store your customers see: catalog, product pages and a cart that just works.'],
            ['card', 'Checkout', 'From cart to a paid order in a few steps.'],
            ['grid', 'Store management', 'Products, orders and customers in one admin, without juggling tools.'],
        ],
        builtKicker: 'BUILT WITH',
        groups: ['Backend', 'Frontend', 'Infrastructure'],
        ctaHead: "Snotax isn't open yet.",
        ctaText: "We're building it right now. Write to us if you want to hear when it opens.",
        site: 'snotax.com',
        email: 'Email us',
        switchTo: 'Українською',
        security: 'Found a security issue? Please report it privately, as described in our <a href="https://github.com/Snotax-Solutions/.github/blob/main/SECURITY.md">security policy</a>.',
        alt: {
            hero: 'Snotax — commerce platform for online stores. Storefronts, checkout and store management in one place. Launching soon.',
            features: 'What Snotax does: storefronts, checkout and store management.',
            stack: 'Built with PHP, Laravel, PostgreSQL, GraphQL, TypeScript, Vue.js, Nuxt, Lit, Vite, pnpm, Kubernetes, Flux, OpenTofu, Cloudflare, Traefik and Grafana.',
            cta: "Snotax isn't open yet. Write to info@snotax.com if you want to hear when it opens.",
        },
    },
    uk: {
        status: 'СКОРО ЗАПУСК',
        headline: ['Платформа для', 'онлайн-магазинів.'],
        sub: 'Вітрини, оформлення замовлення та керування магазином в одному місці.',
        store: 'ваш-магазин',
        products: [['Кеди', '960 ₴'], ['Рюкзак', '1 520 ₴'], ['Кепка', '880 ₴']],
        checkout: 'Оформити',
        paid: 'Замовлення #1042 оплачено',
        paidSub: '2 товари · 2 480 ₴ · уже в Замовленнях',
        whatKicker: 'ЩО РОБИТЬ SNOTAX',
        features: [
            ['store', 'Вітрини', 'Магазин, який бачать ваші покупці: каталог, сторінки товарів і кошик, що просто працює.'],
            ['card', 'Оформлення замовлення', 'Від кошика до оплаченого замовлення за кілька кроків.'],
            ['grid', 'Керування магазином', 'Товари, замовлення й покупці в одній адмінці, без зоопарку інструментів.'],
        ],
        builtKicker: 'ПОБУДОВАНО НА',
        groups: ['Бекенд', 'Фронтенд', 'Інфраструктура'],
        ctaHead: 'Snotax ще не відкрито.',
        ctaText: 'Ми саме його будуємо. Напишіть нам, якщо хочете дізнатися, коли він відкриється.',
        site: 'snotax.com',
        email: 'Написати нам',
        switchTo: 'English',
        security: 'Знайшли вразливість? Повідомте нам приватно, як описано в <a href="https://github.com/Snotax-Solutions/.github/blob/main/SECURITY.md">політиці безпеки</a>.',
        alt: {
            hero: 'Snotax — платформа для онлайн-магазинів. Вітрини, оформлення замовлення та керування магазином в одному місці. Скоро запуск.',
            features: 'Що робить Snotax: вітрини, оформлення замовлення та керування магазином.',
            stack: 'Побудовано на PHP, Laravel, PostgreSQL, GraphQL, TypeScript, Vue.js, Nuxt, Lit, Vite, pnpm, Kubernetes, Flux, OpenTofu, Cloudflare, Traefik і Grafana.',
            cta: 'Snotax ще не відкрито. Напишіть на info@snotax.com, якщо хочете дізнатися, коли він відкриється.',
        },
    },
};

const STACK = [
    ['php', 'laravel', 'postgresql', 'graphql'],
    ['typescript', 'vuedotjs', 'nuxt', 'lit', 'vite', 'pnpm'],
    ['kubernetes', 'flux', 'opentofu', 'cloudflare', 'traefikproxy', 'grafana'],
];
const LABEL = { vuedotjs: 'Vue.js', traefikproxy: 'Traefik' };

// ---------------------------------------------------------------------------
// Допоміжне

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = n => +Number(n).toFixed(3);

/** Приблизна ширина тексту системним sans, для верстки. */
function textWidth(text, size, bold = false) {
    let u = 0;
    for (const ch of String(text)) {
        if (/[iljI.,:;'|!·]/.test(ch)) u += 0.28;
        else if (/[fjrt ]/.test(ch)) u += 0.34;
        else if (/[mwMW@шщжюмЖШЩЮМ]/.test(ch)) u += 0.8;
        else if (/[A-Z0-9#&%А-ЯІЇЄҐ₴$]/.test(ch)) u += 0.66;
        else u += 0.55;
    }
    return u * size * (bold ? 1.07 : 1);
}

function wrap(text, width, size, bold = false) {
    const lines = [];
    let line = '';
    for (const word of String(text).split(/\s+/)) {
        const next = line ? `${line} ${word}` : word;
        if (line && textWidth(next, size, bold) > width) {
            lines.push(line);
            line = word;
        } else line = next;
    }
    if (line) lines.push(line);
    return lines;
}

function svg(w, h, label, t, body, defs = '', style = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <title>${esc(label)}</title>
  <defs>${defs}
    <style>
      text { font-family: ${SANS}; }
      .mono { font-family: ${MONO}; }
      .kicker { font-family: ${MONO}; font-size: 12px; letter-spacing: 1.5px; fill: ${t.muted}; }
      .pulse { animation: pulse 2s ease-in-out infinite; }
      @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }${style}
    </style>
  </defs>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16" fill="${t.bg}" stroke="${t.line}"/>
${body}
</svg>
`;
}

/** Лого: знак (помаранчевий) і слово (колір тексту), висота `h`. */
function logoFull(x, y, h, t) {
    const s = h / 1024;
    return `<g transform="translate(${x},${y}) scale(${fmt(s)})"><path d="${logo.mark}" fill="${ORANGE}"/>${logo.word.map(d => `<path d="${d}" fill="${t.fg}"/>`).join('')}</g>`;
}

/** Дискретна зміна значення: steps — [[секунда, значення], …] на цикл `cycle`. */
function steps(list, cycle) {
    return `values="${list.map(s => s[1]).join(';')}" keyTimes="${list.map(s => fmt(s[0] / cycle)).join(';')}"`;
}

// ---------------------------------------------------------------------------
// Шапка: лого, статус, заголовок і жива вітрина: два товари в кошик, оплата, замовлення в адмінці.

function storeMock(x, y, t, L, theme) {
    const w = 312;
    const h = 228;
    const cycle = 9;
    const tileW = 84;
    const gap = 14;
    const tiles = L.products.map(([name, price], i) => {
        const tx = x + 16 + i * (tileW + gap);
        const ty = y + 52;
        return { name, price, tx, ty, plus: [tx + tileW - 14, ty + 104] };
    });
    const cart = [x + w - 24, y + 18];
    const adds = [[0, 0.8], [2, 2.2]]; // [індекс товару, секунда]

    const fly = adds.map(([i, at]) => {
        const [px, py] = tiles[i].plus;
        const d = `M${px},${py} C${px},${y - 4} ${cart[0] - 30},${y - 4} ${cart[0]},${cart[1]}`;
        const a = at / cycle;
        const b = (at + 0.6) / cycle;
        return `<circle r="4" fill="${ORANGE}" opacity="0">
      <animateMotion dur="${cycle}s" repeatCount="indefinite" path="${d}" keyPoints="0;0;1;1" keyTimes="0;${fmt(a)};${fmt(b)};1" calcMode="linear"/>
      <animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${fmt(a - 0.001)};${fmt(a)};${fmt(b - 0.01)};${fmt(b)};1"/>
    </circle>`;
    }).join('\n    ');

    const tileMarkup = tiles.map((tile, i) => {
        const press = adds.find(([k]) => k === i);
        const flash = press
            ? `<animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;0;1;0;0" keyTimes="0;${fmt((press[1] - 0.2) / cycle)};${fmt(press[1] / cycle)};${fmt((press[1] + 0.4) / cycle)};1"/>`
            : '';
        return `<g>
      <rect x="${tile.tx}" y="${tile.ty}" width="${tileW}" height="118" rx="8" fill="${t.panel}" stroke="${t.line}"/>
      <rect x="${tile.tx + 6}" y="${tile.ty + 6}" width="${tileW - 12}" height="52" rx="5" fill="${t.soft}"/>
      <text x="${tile.tx + 8}" y="${tile.ty + 76}" style="font-size:11px;font-weight:600;fill:${t.fg}">${esc(tile.name)}</text>
      <text x="${tile.tx + 8}" y="${tile.ty + 108}" style="font-size:11px;fill:${t.muted}">${esc(tile.price)}</text>
      <circle cx="${tile.plus[0]}" cy="${tile.plus[1] - 4}" r="9" fill="${t.soft}"/>
      ${press ? `<circle cx="${tile.plus[0]}" cy="${tile.plus[1] - 4}" r="9" fill="${ORANGE}" opacity="0">${flash}</circle>` : ''}
      <path d="M${tile.plus[0] - 4},${tile.plus[1] - 4}h8M${tile.plus[0]},${tile.plus[1] - 8}v8" stroke="${t.fg}" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;
    }).join('\n    ');

    // Лічильник кошика: 0 → 1 → 2 → після оплати знову порожній.
    const on = list => `<animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" calcMode="discrete" ${steps(list, cycle)}/>`;
    const btnY = y + h - 44;
    const overlay = { x: x + 28, y: y + 56, w: w - 56, h: 104 };
    const paidLines = wrap(L.paid, overlay.w - 72, 13, true);

    return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${t.panel}" stroke="${t.line}"/>
    <circle cx="${x + 16}" cy="${y + 18}" r="4" fill="${t.line}"/><circle cx="${x + 29}" cy="${y + 18}" r="4" fill="${t.line}"/><circle cx="${x + 42}" cy="${y + 18}" r="4" fill="${t.line}"/>
    <rect x="${x + 58}" y="${y + 9}" width="${fmt(textWidth(L.store, 11) + 24)}" height="18" rx="9" fill="${t.soft}"/>
    <text x="${x + 70}" y="${y + 22}" class="mono" style="font-size:10.5px;fill:${t.muted}">${esc(L.store)}</text>
    <path transform="translate(${cart[0] - 9},${cart[1] - 9})" d="M1 2h3l2.2 10.2a1.6 1.6 0 0 0 1.6 1.3h7.4a1.6 1.6 0 0 0 1.6-1.2L18.5 6H5" fill="none" stroke="${t.fg}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${cart[0] - 2}" cy="${cart[1] + 8}" r="1.4" fill="${t.fg}"/><circle cx="${cart[0] + 5}" cy="${cart[1] + 8}" r="1.4" fill="${t.fg}"/>
    <g opacity="0">${on([[0, 0], [1.4, 1], [8, 0]])}
      <circle cx="${cart[0] + 9}" cy="${cart[1] - 8}" r="7" fill="${ORANGE}"/>
      <text x="${cart[0] + 9}" y="${cart[1] - 4.5}" text-anchor="middle" opacity="0" style="font-size:9.5px;font-weight:700;fill:#fff">1${on([[0, 0], [1.4, 1], [2.8, 0]])}</text>
      <text x="${cart[0] + 9}" y="${cart[1] - 4.5}" text-anchor="middle" opacity="0" style="font-size:9.5px;font-weight:700;fill:#fff">2${on([[0, 0], [2.8, 1], [8, 0]])}</text>
    </g>
    <line x1="${x}" y1="${y + 36}" x2="${x + w}" y2="${y + 36}" stroke="${t.line}"/>
    ${tileMarkup}
    <rect x="${x + 16}" y="${btnY}" width="${w - 32}" height="30" rx="8" fill="${t.fg}"/>
    <rect x="${x + 16}" y="${btnY}" width="${w - 32}" height="30" rx="8" fill="${ORANGE}" opacity="0">
      <animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${fmt(3.4 / cycle)};${fmt(3.7 / cycle)};${fmt(7.6 / cycle)};${fmt(8 / cycle)};1"/>
    </rect>
    <text x="${x + w / 2}" y="${btnY + 19.5}" text-anchor="middle" style="font-size:12.5px;font-weight:700;fill:${t.bg}">${esc(L.checkout)}</text>
    ${fly}
    <g opacity="0">
      <animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${fmt(4.2 / cycle)};${fmt(4.5 / cycle)};${fmt(7.6 / cycle)};${fmt(8 / cycle)};1"/>
      <rect x="${overlay.x}" y="${overlay.y}" width="${overlay.w}" height="${overlay.h}" rx="12" fill="${t.panel}" stroke="${t.line}"/>
      <circle cx="${overlay.x + 34}" cy="${overlay.y + 40}" r="16" fill="${ORANGE}"/>
      <path d="M${overlay.x + 26.5},${overlay.y + 40.5} l5,5 9-10" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${paidLines.map((line, k) => `<text x="${overlay.x + 62}" y="${overlay.y + 36 + k * 16 - (paidLines.length - 1) * 8}" style="font-size:13px;font-weight:700;fill:${t.fg}">${esc(line)}</text>`).join('')}
      <text x="${overlay.x + 18}" y="${overlay.y + 84}" style="font-size:11px;fill:${t.muted}">${esc(L.paidSub)}</text>
    </g>
  </g>`;
}

function hero(theme, L, narrow) {
    const t = THEMES[theme];
    const Wd = narrow ? NARROW : W;
    const x = narrow ? 24 : 48;
    const headSize = narrow ? 27 : 34;
    const lineH = narrow ? 33 : 40;
    const subW = narrow ? Wd - 48 : 460;
    const subs = wrap(L.sub, subW, narrow ? 14 : 15);
    const headY = narrow ? 150 : 162;
    const subY = headY + (L.headline.length - 1) * lineH + (narrow ? 32 : 38);
    const mockY = narrow ? subY + (subs.length - 1) * 21 + 28 : 36;
    const H = narrow ? mockY + 228 + 24 : 300;
    const pillW = textWidth(L.status, 11) * 1.12 + 40;
    const body = `
  ${logoFull(x - 4, narrow ? 28 : 34, 46, t)}
  <rect x="${x}" y="${narrow ? 92 : 100}" width="${fmt(pillW)}" height="24" rx="12" fill="${ORANGE}" fill-opacity=".12"/>
  <circle cx="${x + 14}" cy="${narrow ? 104 : 112}" r="4" fill="${ORANGE}" class="pulse"/>
  <text x="${x + 26}" y="${narrow ? 108 : 116}" class="mono" style="font-size:11px;letter-spacing:1.2px;font-weight:600;fill:${ORANGE}">${esc(L.status)}</text>
  ${L.headline.map((line, i) => `<text x="${x}" y="${headY + i * lineH}" style="font-size:${headSize}px;font-weight:800;letter-spacing:-0.6px;fill:${t.fg}">${esc(line)}</text>`).join('\n  ')}
  ${subs.map((line, i) => `<text x="${x}" y="${subY + i * 21}" style="font-size:${narrow ? 14 : 15}px;fill:${t.muted}">${esc(line)}</text>`).join('\n  ')}
  ${storeMock(narrow ? 24 : 560, mockY, t, L, theme)}`;
    return svg(Wd, H, L.alt.hero, t, body);
}

// ---------------------------------------------------------------------------
// Що робить Snotax: три картки, які по черзі підсвічуються, і точка, що біжить між ними.

const GLYPH = {
    store: 'M3 9l1.6-5h14.8L21 9M3 9h18M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-5h4v5',
    card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20M6 15h4',
    grid: 'M4.5 3h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 8.5 10h-4A1.5 1.5 0 0 1 3 8.5v-4A1.5 1.5 0 0 1 4.5 3zM15.5 3h4A1.5 1.5 0 0 1 21 4.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 14 8.5v-4A1.5 1.5 0 0 1 15.5 3zM4.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 8.5 21h-4A1.5 1.5 0 0 1 3 19.5v-4A1.5 1.5 0 0 1 4.5 14zM15.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5z',
};

function features(theme, L, narrow) {
    const t = THEMES[theme];
    const Wd = narrow ? NARROW : W;
    const pad = 24;
    const gap = narrow ? 14 : 18;
    const n = L.features.length;
    const cw = narrow ? Wd - pad * 2 : (Wd - pad * 2 - gap * (n - 1)) / n;
    const texts = L.features.map(([, , text]) => wrap(text, cw - 40, 14));
    const titles = L.features.map(([, title]) => wrap(title, cw - 40, 17, true));
    const heights = L.features.map((_, i) => 92 + titles[i].length * 22 + texts[i].length * 20);
    const ch = narrow ? null : Math.max(...heights);
    const cycle = n * 2;
    const top = 56;
    let y = top;
    const cards = L.features.map(([glyph], i) => {
        const cx = narrow ? pad : pad + i * (cw + gap);
        const cy = narrow ? y : top;
        const h = narrow ? heights[i] : ch;
        y += h + gap;
        const on = (i * 2) / cycle;
        const off = (i * 2 + 2) / cycle;
        const glow = `values="0;0;1;1;0;0" keyTimes="0;${fmt(Math.max(on - 0.001, 0))};${fmt(on + 0.3 / cycle)};${fmt(off - 0.3 / cycle)};${fmt(off)};1"`;
        return { cx, cy, h, svg: `<g>
    <rect x="${fmt(cx)}" y="${cy}" width="${fmt(cw)}" height="${h}" rx="12" fill="${t.panel}" stroke="${t.line}"/>
    <rect x="${fmt(cx)}" y="${cy}" width="${fmt(cw)}" height="${h}" rx="12" fill="none" stroke="${ORANGE}" stroke-width="1.5" opacity="0"><animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" ${glow}/></rect>
    <rect x="${fmt(cx + 20)}" y="${cy + 20}" width="40" height="40" rx="10" fill="${ORANGE}" fill-opacity=".12"/>
    <path transform="translate(${fmt(cx + 28)},${cy + 28})" d="${GLYPH[glyph]}" fill="none" stroke="${ORANGE}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    ${titles[i].map((line, k) => `<text x="${fmt(cx + 20)}" y="${cy + 88 + k * 22}" style="font-size:17px;font-weight:700;fill:${t.fg}">${esc(line)}</text>`).join('')}
    ${texts[i].map((line, k) => `<text x="${fmt(cx + 20)}" y="${cy + 88 + titles[i].length * 22 + 4 + k * 20}" style="font-size:14px;fill:${t.muted}">${esc(line)}</text>`).join('\n    ')}
  </g>` };
    });
    const H = narrow ? y - gap + pad : top + ch + pad;
    return svg(Wd, H, L.alt.features, t, `
  <text x="${pad}" y="36" class="kicker">${esc(L.whatKicker)}</text>
  ${cards.map(c => c.svg).join('')}`);
}

// ---------------------------------------------------------------------------
// Побудовано на: монохромні чипи, помаранчева рамка біжить по них по черзі.

function stack(theme, L, narrow) {
    const t = THEMES[theme];
    const Wd = narrow ? NARROW : W;
    const pad = 24;
    const labelW = narrow ? 0 : 160;
    const chipH = 32;
    const left = pad + labelW;
    const all = STACK.flat();
    const step = 0.45;
    const cycle = all.length * step + 1.2;
    let y = 56;
    let index = 0;
    let out = `<text x="${pad}" y="36" class="kicker">${esc(L.builtKicker)}</text>`;
    STACK.forEach((group, g) => {
        if (narrow) {
            out += `<text x="${pad}" y="${y + 12}" class="mono" style="font-size:11px;letter-spacing:1px;fill:${t.muted}">${esc(L.groups[g].toUpperCase())}</text>`;
            y += 22;
        } else {
            out += `<text x="${pad}" y="${y + 21}" style="font-size:14px;font-weight:600;fill:${t.fg}">${esc(L.groups[g])}</text>`;
        }
        let x = left;
        for (const slug of group) {
            const name = LABEL[slug] || icons[slug].title;
            const w = textWidth(name, 13) + 46;
            if (x + w > Wd - pad) {
                x = left;
                y += chipH + 8;
            }
            const on = (index * step) / cycle;
            const off = (index * step + 0.9) / cycle;
            out += `
  <g>
    <rect x="${fmt(x)}" y="${y}" width="${fmt(w)}" height="${chipH}" rx="8" fill="${t.panel}" stroke="${t.line}"/>
    <rect x="${fmt(x)}" y="${y}" width="${fmt(w)}" height="${chipH}" rx="8" fill="none" stroke="${ORANGE}" stroke-width="1.5" opacity="0"><animate attributeName="opacity" dur="${fmt(cycle)}s" repeatCount="indefinite" values="0;0;1;0;0" keyTimes="0;${fmt(on)};${fmt(on + 0.25 / cycle)};${fmt(off)};1"/></rect>
    <path transform="translate(${fmt(x + 12)},${y + 8}) scale(${fmt(16 / 24)})" d="${icons[slug].path}" fill="${t.fg}"/>
    <text x="${fmt(x + 36)}" y="${y + 21}" style="font-size:13px;fill:${t.fg}">${esc(name)}</text>
  </g>`;
            x += w + 8;
            index++;
        }
        y += chipH + (narrow ? 20 : 16);
    });
    return svg(Wd, y - 16 + pad, L.alt.stack, t, out);
}

// ---------------------------------------------------------------------------
// Скоро запуск: текст і конверт, у якому блимає нове повідомлення.

function cta(theme, L, narrow) {
    const t = THEMES[theme];
    const Wd = narrow ? NARROW : W;
    const pad = 28;
    const textW = narrow ? Wd - pad * 2 : 560;
    const heads = wrap(L.ctaHead, textW, narrow ? 21 : 24, true);
    const lines = wrap(L.ctaText, textW, 15);
    const headY = 76;
    const textY = headY + (heads.length - 1) * 30 + 30;
    const mailY = textY + (lines.length - 1) * 22 + 34;
    const H = Math.max(narrow ? mailY + 26 : 0, narrow ? 0 : 190, mailY + 30);
    const ex = narrow ? Wd - pad - 48 : Wd - 140;
    const ey = narrow ? 12 : (H - 64) / 2;
    const env = `<g transform="translate(${ex},${ey})${narrow ? ' scale(.72)' : ''}">
    <rect x="0" y="8" width="64" height="46" rx="8" fill="${t.panel}" stroke="${t.fg}" stroke-width="2"/>
    <path d="M3 12l29 21 29-21" fill="none" stroke="${t.fg}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="60" cy="10" r="9" fill="${ORANGE}">
      <animate attributeName="r" dur="2.4s" repeatCount="indefinite" values="9;9;11;9;9" keyTimes="0;0.4;0.5;0.6;1"/>
    </circle>
    <circle cx="60" cy="10" r="9" fill="none" stroke="${ORANGE}" stroke-width="2">
      <animate attributeName="r" dur="2.4s" repeatCount="indefinite" values="9;20" keyTimes="0;1"/>
      <animate attributeName="opacity" dur="2.4s" repeatCount="indefinite" values=".7;0" keyTimes="0;1"/>
    </circle>
  </g>`;
    return svg(Wd, H, L.alt.cta, t, `
  <circle cx="${pad + 4}" cy="${pad + 8}" r="4" fill="${ORANGE}" class="pulse"/>
  <text x="${pad + 16}" y="${pad + 12}" class="kicker" style="fill:${ORANGE}">${esc(L.status)}</text>
  ${heads.map((line, i) => `<text x="${pad}" y="${headY + i * 30}" style="font-size:${narrow ? 21 : 24}px;font-weight:800;fill:${t.fg}">${esc(line)}</text>`).join('')}
  ${lines.map((line, i) => `<text x="${pad}" y="${textY + i * 22}" style="font-size:15px;fill:${t.muted}">${esc(line)}</text>`).join('\n  ')}
  <text x="${pad}" y="${mailY}" class="mono" style="font-size:13.5px;fill:${t.fg}"><tspan style="fill:${ORANGE}">→</tspan> info@snotax.com</text>
  ${env}`);
}

// ---------------------------------------------------------------------------
// Кнопки (кожна — окрема картинка, щоб нести своє посилання) і перемикач мови.

const BTN_ICON = {
    globe: '<circle cx="9" cy="9" r="7.2"/><ellipse cx="9" cy="9" rx="3.2" ry="7.2"/><path d="M1.8 9h14.4"/>',
    mail: '<rect x="1.5" y="3.5" width="15" height="11" rx="2"/><path d="M2.5 5l6.5 5 6.5-5"/>',
};

function button(theme, label, glyph, primary) {
    const t = THEMES[theme];
    const w = Math.round(textWidth(label, 15, true) + 66);
    const h = 44;
    const m = 6;
    const ink = primary ? '#ffffff' : t.fg;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w + m * 2}" height="${h + m * 2}" viewBox="${-m} ${-m} ${w + m * 2} ${h + m * 2}" role="img" aria-label="${esc(label)}">
  <title>${esc(label)}</title>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="10" fill="${primary ? ORANGE : t.panel}" stroke="${primary ? 'none' : t.line}"/>
  <g transform="translate(18,13)" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${BTN_ICON[glyph]}</g>
  <text x="46" y="28" style="font-family:${SANS};font-size:15px;font-weight:700;fill:${ink}">${esc(label)}</text>
</svg>
`;
}

function langSwitch(theme, label, flag) {
    const t = THEMES[theme];
    const w = Math.round(textWidth(label, 12.5, true) + 46);
    const h = 26;
    const mark = flag === 'uk'
        ? `<clipPath id="flag"><rect x="11" y="8" width="15" height="10" rx="2"/></clipPath><g clip-path="url(#flag)"><rect x="11" y="8" width="15" height="5" fill="#0057B7"/><rect x="11" y="13" width="15" height="5" fill="#FFD500"/></g>`
        : `<g fill="none" stroke="${ORANGE}" stroke-width="1.4"><circle cx="18.5" cy="13" r="6"/><ellipse cx="18.5" cy="13" rx="2.6" ry="6"/><path d="M12.5 13h12"/></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h + 6}" viewBox="0 -6 ${w} ${h + 6}" role="img" aria-label="${esc(label)}">
  <title>${esc(label)}</title>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="13" fill="${t.panel}" stroke="${t.line}"/>
  ${mark}
  <text x="33" y="17.5" style="font-family:${SANS};font-size:12.5px;font-weight:600;fill:${t.fg}">${esc(label)}</text>
</svg>
`;
}

// ---------------------------------------------------------------------------
// README

const LANGS = [
    { code: 'en', file: 'README.md', prefix: '', url: 'https://github.com/Snotax-Solutions' },
    { code: 'uk', file: 'README.uk.md', prefix: 'uk-', url: 'https://github.com/Snotax-Solutions/.github/blob/main/profile/README.uk.md' },
];

function picture(name, alt, width = '100%') {
    return `<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme:dark)" srcset="${ASSETS}/${name}-m-dark.svg"><source media="(max-width: 600px)" srcset="${ASSETS}/${name}-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="${ASSETS}/${name}-dark.svg">
  <img alt="${esc(alt)}" src="${ASSETS}/${name}-light.svg" width="${width}">
</picture>`;
}

function themed(name, alt, height) {
    return `<picture><source media="(prefers-color-scheme: dark)" srcset="${ASSETS}/${name}-dark.svg"><img alt="${esc(alt)}" src="${ASSETS}/${name}-light.svg" height="${height}"></picture>`;
}

fs.rmSync(path.join(OUT, 'assets'), { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
const write = (name, content) => fs.writeFileSync(path.join(OUT, 'assets', name), content);

for (const lang of LANGS) {
    const L = TEXT[lang.code];
    const other = LANGS.find(l => l.code !== lang.code);
    const p = lang.prefix;
    for (const theme of ['light', 'dark']) {
        for (const [name, render] of [['hero', hero], ['features', features], ['stack', stack], ['cta', cta]]) {
            write(`${p}${name}-${theme}.svg`, render(theme, L, false));
            write(`${p}${name}-m-${theme}.svg`, render(theme, L, true));
        }
        write(`${p}btn-site-${theme}.svg`, button(theme, L.site, 'globe', true));
        write(`${p}btn-email-${theme}.svg`, button(theme, L.email, 'mail', false));
        write(`${p}lang-${theme}.svg`, langSwitch(theme, L.switchTo, other.code));
    }

    const readme = `<!-- Згенеровано profile/src/build.mjs. Правте там і перезапустіть. -->
${picture(`${p}hero`, L.alt.hero)}
<p align="right"><a href="${other.url}">${themed(`${p}lang`, L.switchTo, 32)}</a></p>

${picture(`${p}features`, L.alt.features)}
<br/><br/>

${picture(`${p}stack`, L.alt.stack)}
<br/><br/>

${picture(`${p}cta`, L.alt.cta)}

<p align="center">
<a href="https://snotax.com">${themed(`${p}btn-site`, L.site, 48)}</a>
<a href="mailto:info@snotax.com">${themed(`${p}btn-email`, L.email, 48)}</a>
</p>

<p align="center"><sub>${L.security}</sub></p>
`;
    fs.writeFileSync(path.join(OUT, lang.file), readme);
}

console.log(`profile: ${fs.readdirSync(path.join(OUT, 'assets')).length} SVG, ${LANGS.map(l => l.file).join(', ')}`);
