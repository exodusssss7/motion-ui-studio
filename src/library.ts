import type { Item, Add } from './types';
import { libA } from './libA';
import { libB } from './libB';
import { libC } from './libC';
import { libD } from './libD';
import { libE, attachBehavior } from './libE';
import { libF } from './libF';
import { libG } from './libG';
import { libH } from './libH';
import { libV } from './libV';
import { libW, FXCSS, fxFire } from './libW';
import { libN } from './libN';
import { libM } from './libM';
export { attachBehavior, fxFire };

export const BASE_CSS = `.u{position:relative;--ink:#2a2118;--cream:#f6efe0;--sand:#e6d9bd;--acc:#e5663a;--sage:#7d9a68;--sky:#6ea4c8;--sun:#f1bf4b;--plum:#8b5e83;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;line-height:1.2}
.u,.u *,.u *::before,.u *::after{box-sizing:border-box}
.u *{margin:0}
.u{transition:scale .18s cubic-bezier(.3,1.5,.5,1)}.u.ms-press{scale:.95}
@keyframes ms-pop{0%{transform:scale(.8)}60%{transform:scale(1.12)}100%{transform:scale(1)}}@keyframes ms-star{0%{transform:scale(1)}40%{transform:scale(1.5) rotate(-16deg)}100%{transform:scale(1)}}
${FXCSS}`;

export const ITEMS: Item[] = [];
const add: Add = (cat, id, name, w, h, desc, html, css) => {
    if (ITEMS.some(i => i.id === id)) throw new Error('duplicate item id ' + id);
    const root = '.u-' + id;
    ITEMS.push({ id, cat, name, w, h, desc, html, css: css.replace(/&/g, root).replace(/\$/g, id) });
};
libA(add);
libB(add);
libC(add);
libD(add);
libE(add);
libF();
libG(add);
libH(add);
libV(add);
libW(add);
libN(add);
libM(add);

export const CATS: { id: string; label: string }[] = [
    { id: 'live', label: 'Live controls' },
    { id: 'buttons', label: 'Buttons' },
    { id: 'toggles', label: 'Toggles' },
    { id: 'sliders', label: 'Sliders' },
    { id: 'loaders', label: 'Loaders' },
    { id: 'progress', label: 'Progress' },
    { id: 'cards', label: 'Cards' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'inputs', label: 'Inputs' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'text', label: 'Text & backdrops' },
    { id: 'charts', label: 'Charts' },
    { id: 'surfaces', label: 'Sheets & menus' },
    { id: 'paper', label: 'Paper' },
    { id: 'modern', label: 'Modern motion' },
];
export const BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map(i => [i.id, i]));
export const ALL_CSS = BASE_CSS + '\n' + ITEMS.map(i => i.css).join('\n');
export const MODE: Record<string, string> = {};
export const DECO = new Set(['orbit', 'morph', 'eq', 'bounce', 'grid', 'cradle', 'typing', 'shimmer', 'marquee', 'ring', 'aurora', 'wavy', 'ld-pulse', 'ld-bar', 'ld-skel', 'ld-ring', 'tx-glow']);
export const markup = (i: Item) => `<div class="u u-${i.id}" data-m="${(i as any).real ? 'real' : i.id === 'vol' ? 'vscrub' : (MODE[i.cat] || 'play')}"${(i as any).fx ? ` data-fx="${(i as any).fx}" data-fp="${(i as any).fp}"` : ''} style="width:${i.w}px;height:${i.h}px">${i.html}</div>`;

/* Editable text: every visible word in an item (and input values/placeholders) can be replaced per element. */
const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', deg: '\u00b0', minus: '\u2212', times: '\u00d7', nbsp: ' ', middot: '\u00b7' };
const dec = (t: string) => t.replace(/&(#\d+|[a-z]+);/gi, (m, k) => k[0] === '#' ? String.fromCharCode(+k.slice(1)) : (ENT[k.toLowerCase()] ?? m));
const enc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TXT = /(?<=>)([^<>]*[A-Za-z][^<>]*)(?=<)|(?<=(?:value|placeholder)=")([^"]*[A-Za-z][^"]*)(?=")/g;
function mapTexts(html: string, fn: (decoded: string, idx: number) => string | undefined) {
    let n = 0;
    return html.replace(TXT, (m, a, b) => { const raw = (a ?? b) as string; const d = dec(raw); if (!/[A-Za-z]/.test(d)) return m; const r = fn(d, n++); return r === undefined ? m : (a !== undefined ? enc(r) : enc(r)); });
}
/* Items whose text repeats (looping ticker, reel) edit the repeated words once. */
const ALIAS: Record<string, Record<number, number>> = { marquee: { 3: 0, 4: 1, 5: 2 }, roller: { 4: 1 } };
export const textsOf = (i: Item): { i: number; d: string }[] => {
    const out: { i: number; d: string }[] = [];
    if (i.id === 'wavy') return [{ i: 0, d: 'MOTION' }];
    mapTexts(i.html, (d, k) => { if (!(ALIAS[i.id] && ALIAS[i.id][k] !== undefined)) out.push({ i: k, d }); return undefined; });
    return out;
};
export const markupT = (i: Item, t?: Record<string, string>) => {
    if (!t || !Object.keys(t).length) return markup(i);
    if (i.id === 'wavy') {
        const w = t[0] !== undefined ? t[0] : 'MOTION';
        return markup({ ...i, html: Array.from(w).map((c, k) => `<i style="animation-delay:${(k * 0.1).toFixed(1)}s">${c === ' ' ? '&nbsp;' : enc(c)}</i>`).join('') } as Item);
    }
    const al = ALIAS[i.id] || {};
    return markup({ ...i, html: mapTexts(i.html, (d, k) => { const src = al[k] !== undefined ? al[k] : k; return t[src] !== undefined ? t[src] : undefined; }) } as Item);
};
