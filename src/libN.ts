import type { Add } from './types';
import { ITEMS } from './library';
import { FAMS, FAM_OF, VARIANT_NAME } from './libV';

/* Round 9: floating bottom navigation designs, floating action buttons, segmented controls and toasts.
   Every design loops a short demo while idle (so the designs sheet shows the motion) and responds to taps. */

const S = (p: string, sw = 2.2, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const HOME = S('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>');
const SEARCH = S('<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>');
const HEART = S('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>');
const USER = S('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>');
const PLUS = S('<path d="M12 5v14M5 12h14"/>', 2.6, 24);
const PEN = S('<path d="M4 20l4-1 11-11-3-3L5 16z"/>', 2.2, 20);
const IMG = S('<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M5 18l5-5 4 4 2-2 3 3"/>', 2.2, 20);
const CAM = S('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', 2.2, 20);
const CHK = S('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.8, 22);
const IC = [HOME, SEARCH, HEART, USER];
const LB = ['Home', 'Search', 'Saved', 'Me'];
const r2 = (x: number) => +x.toFixed(2);

/* keyframes that switch tab i "on" while the demo walks across n tabs */
const kf = (name: string, n: number, i: number, off: string, on: string) => {
    const g = 100 / n, s = i * g;
    if (i === 0) return `@keyframes ${name}{0%,${r2(g - 3)}%{${on}}${r2(g)}%,100%{${off}}}`;
    return `@keyframes ${name}{0%,${r2(s - 1)}%{${off}}${r2(s + 2)}%,${r2(s + g - 3)}%{${on}}${r2(s + g)}%,100%{${off}}}`;
};
/* [selector suffix, off, on] rows -> idle animation + keyframes for every tab */
const idle = (n: number, per: number, rows: [string, string, string][]) => rows.map(([sel, off, on], k) =>
    Array.from({ length: n }, (_, i) => `&:not(.tp) .t${i}${sel}{animation:$-k${k}${i} ${per}s infinite}\n${kf(`$-k${k}${i}`, n, i, off, on)}`).join('\n')).join('\n');
/* a sliding indicator that visits n slots (pitch in px or %) */
const slide = (n: number, per: number, unit: string, pitch: number, ease = 'cubic-bezier(.5,1.4,.5,1)') => {
    const g = 100 / n; let o = `@keyframes $-sl{`;
    for (let i = 0; i < n; i++) { const a = i === 0 ? 0 : r2(i * g + 1); o += `${a}%,${r2(i * g + g - 3)}%{transform:translateX(${r2(i * pitch)}${unit})}`; }
    o += `100%{transform:translateX(0)}}`;
    return `&:not(.tp) i{animation:$-sl ${per}s ${ease} infinite}\n${o}\n` + Array.from({ length: n - 1 }, (_, i) => `&:has(.t${i + 1}.on) i{transform:translateX(${r2((i + 1) * pitch)}${unit})}`).join('');
};
const tabsHtml = (n: number, labels: boolean, extra = '', names: string[] = LB) => `<div class="bar">${extra}${Array.from({ length: n }, (_, i) => `<div class="t t${i}${i ? '' : ' on'}" data-sel>${labels === false ? '' : ''}${n === 4 ? IC[i] : ''}${labels ? `<span>${names[i]}</span>` : ''}</div>`).join('')}</div>`;

export function libN(add: Add) {
    const before = ITEMS.length;
    const find = (id: string) => ITEMS.find(x => x.id === id)!;
    const NV = 'navigation';
    const T = 'cursor:pointer;-webkit-tap-highlight-color:transparent';

    /* ===== Floating bottom navigation (300x64) ===== */
    add(NV, 'fn-float', 'Floating pill', 300, 64, 'Dark floating bar. The active tab fills with colour.',
        tabsHtml(4, false),
        `& .bar{position:absolute;inset:0;border-radius:32px;background:var(--ink);display:flex;gap:4px;padding:8px;box-shadow:0 16px 26px -12px rgba(42,33,24,.65)}
& .t{flex:1;border-radius:24px;display:grid;place-items:center;color:#b9a98a;${T};transition:background .3s,color .3s,transform .25s cubic-bezier(.3,1.6,.5,1)}
& .t:active{transform:scale(.88)}& .t.on{background:#e5663a;color:#fff}
${idle(4, 8, [['', 'background:#2a2118;color:#b9a98a', 'background:#e5663a;color:#fff']])}`);
    add(NV, 'fn-glass', 'Glass bar', 300, 64, 'Light frosted bar. A coloured line marks the active tab, with labels.',
        tabsHtml(4, true),
        `& .bar{position:absolute;inset:0;border-radius:26px;background:rgba(255,255,255,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.95);display:grid;grid-template-columns:repeat(4,1fr);overflow:hidden;box-shadow:0 14px 24px -12px rgba(42,33,24,.4)}
& .t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#9b8d74;box-shadow:inset 0 3px 0 rgba(229,102,58,0);background:rgba(229,102,58,0);${T};transition:color .3s,box-shadow .3s,background .3s}
& .t span{font-size:11px;font-weight:700}
& .t.on{color:#e5663a;box-shadow:inset 0 3px 0 #e5663a;background:rgba(229,102,58,.09)}
${idle(4, 8, [['', 'color:#9b8d74;box-shadow:inset 0 3px 0 rgba(229,102,58,0);background:rgba(229,102,58,0)', 'color:#e5663a;box-shadow:inset 0 3px 0 #e5663a;background:rgba(229,102,58,.09)']])}`);
    add(NV, 'fn-blob', 'Sliding blob', 300, 64, 'A round highlight glides under the active icon with a spring.',
        tabsHtml(4, false, '<i></i>'),
        `& .bar{position:absolute;inset:0;border-radius:32px;background:var(--ink);display:grid;grid-template-columns:repeat(4,1fr);padding:0 8px;box-shadow:0 16px 26px -12px rgba(42,33,24,.65)}
& i{position:absolute;left:19.5px;top:8px;width:48px;height:48px;border-radius:50%;background:#e5663a;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
& .t{position:relative;z-index:1;display:grid;place-items:center;color:#b9a98a;${T};transition:color .3s}
& .t.on{color:#fff}
${slide(4, 8, 'px', 71)}
${idle(4, 8, [['', 'color:#b9a98a', 'color:#fff']])}`);
    add(NV, 'fn-lift', 'Lifted bubble', 300, 84, 'The active icon pops up out of the bar in a ringed bubble.',
        tabsHtml(4, false),
        `& .bar{position:absolute;left:0;right:0;bottom:0;height:62px;border-radius:26px;background:var(--ink);display:grid;grid-template-columns:repeat(4,1fr);align-items:center;justify-items:center;box-shadow:0 14px 24px -12px rgba(42,33,24,.6)}
& .t{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#b9a98a;background:#2a2118;${T};box-shadow:0 0 0 0 #f6efe0;transition:transform .4s cubic-bezier(.3,1.6,.5,1),background .3s,color .3s,box-shadow .3s}
& .t.on{transform:translateY(-18px);background:#e5663a;color:#fff;box-shadow:0 0 0 6px #f6efe0,0 8px 14px -4px rgba(229,102,58,.6)}
${idle(4, 8, [['', 'transform:none;background:#2a2118;color:#b9a98a;box-shadow:0 0 0 0 #f6efe0', 'transform:translateY(-18px);background:#e5663a;color:#fff;box-shadow:0 0 0 6px #f6efe0,0 8px 14px -4px rgba(229,102,58,.6)']])}`);
    add(NV, 'fn-label', 'Label pill', 300, 64, 'The active tab stretches into a pill and shows its name.',
        tabsHtml(4, true),
        `& .bar{position:absolute;inset:0;border-radius:32px;background:var(--ink);display:flex;gap:4px;padding:8px;justify-content:center;box-shadow:0 16px 26px -12px rgba(42,33,24,.65)}
& .t{flex:0 0 52px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:6px;overflow:hidden;color:#b9a98a;background:#2a2118;${T};transition:flex-basis .45s cubic-bezier(.3,1.3,.5,1),background .3s,color .3s}
& .t span{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;max-width:0;opacity:0;transition:max-width .4s,opacity .3s}
& .t.on{flex-basis:112px;background:#e5663a;color:#fff}& .t.on span{max-width:60px;opacity:1}
${idle(4, 8, [['', 'flex-basis:52px;background:#2a2118;color:#b9a98a', 'flex-basis:112px;background:#e5663a;color:#fff'], [' span', 'max-width:0;opacity:0', 'max-width:60px;opacity:1']])}`);
    add(NV, 'fn-tilt', 'Tilted square', 300, 64, 'Outlined bar. The active tab turns into a tilted solid square with a hard shadow.',
        tabsHtml(4, false),
        `& .bar{position:absolute;inset:0;border-radius:22px;background:#f6efe0;border:2px solid var(--ink);display:grid;grid-template-columns:repeat(4,1fr);align-items:center;justify-items:center;box-shadow:4px 4px 0 var(--ink)}
& .t{width:52px;height:42px;border-radius:12px;display:grid;place-items:center;color:#2a2118;background:#f6efe0;${T};box-shadow:0 0 0 #e5663a;transition:transform .35s cubic-bezier(.3,1.8,.5,1),background .25s,color .25s,box-shadow .25s}
& .t.on{background:#2a2118;color:#f6efe0;transform:rotate(-7deg) scale(1.08);box-shadow:3px 3px 0 #e5663a}
${idle(4, 8, [['', 'transform:none;background:#f6efe0;color:#2a2118;box-shadow:0 0 0 #e5663a', 'transform:rotate(-7deg) scale(1.08);background:#2a2118;color:#f6efe0;box-shadow:3px 3px 0 #e5663a']])}`);

    /* ===== Floating action button ===== */
    const AB = 'fab';
    const open = (n: string, a: string, b: string, per = 5) => `&:not(.on) ${n}{animation:$-${a} ${per}s ease-in-out infinite}\n${b}`;
    add('buttons', 'fab-dial', 'Speed dial', 56, 210, 'Round button. Tap and three smaller buttons rise out of it.',
        `<div class="m m3" style="--d:.12s">${PEN}</div><div class="m m2" style="--d:.06s">${IMG}</div><div class="m m1" style="--d:0s">${CAM}</div><div class="f" data-tg="up2">${PLUS}</div>`,
        `& .f{position:absolute;left:0;bottom:0;width:56px;height:56px;border-radius:50%;background:#e5663a;color:#fff;display:grid;place-items:center;${T};box-shadow:0 10px 16px -6px rgba(229,102,58,.7);z-index:2;transition:scale .2s cubic-bezier(.3,1.6,.5,1)}
& .f:active{scale:.92}& .f svg{transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
& .m{position:absolute;left:6px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#2a2118;opacity:0;transform:translateY(44px) scale(.4);transition:transform .4s cubic-bezier(.3,1.5,.5,1) var(--d),opacity .2s var(--d);box-shadow:0 6px 10px -4px rgba(42,33,24,.4)}
& .m1{bottom:62px;background:#6ea4c8}& .m2{bottom:112px;background:#7d9a68}& .m3{bottom:162px;background:#f1bf4b}
&.on .m{opacity:1;transform:none}&.on .f svg{transform:rotate(135deg)}
&:not(.on) .m{animation:$-m 5s ease-in-out infinite;animation-delay:var(--d)}&:not(.on) .f svg{animation:$-p 5s ease-in-out infinite}
@keyframes $-m{0%,12%{opacity:0;transform:translateY(44px) scale(.4)}26%,68%{opacity:1;transform:none}82%,100%{opacity:0;transform:translateY(44px) scale(.4)}}
@keyframes $-p{0%,12%{transform:none}26%,68%{transform:rotate(135deg)}82%,100%{transform:none}}`);
    add('buttons', 'fab-ext', 'Extended button', 150, 56, 'Pill button with a label. Tap and it shrinks to a round button.',
        `<div class="f" data-tg="up2">${PLUS}<span>Create</span></div>`,
        `& .f{position:absolute;right:0;top:0;width:150px;height:56px;border-radius:28px;background:#2a2118;color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;overflow:hidden;${T};box-shadow:0 10px 16px -8px rgba(42,33,24,.6);transition:width .45s cubic-bezier(.3,1.3,.5,1),scale .2s}
& .f:active{scale:.95}& .f span{font-size:16px;font-weight:700;max-width:80px;overflow:hidden;white-space:nowrap;transition:max-width .35s,opacity .25s}
&.on .f{width:56px;gap:0}&.on .f span{max-width:0;opacity:0}
&:not(.on) .f{animation:$-w 4.5s ease-in-out infinite}&:not(.on) .f span{animation:$-s 4.5s ease-in-out infinite}
@keyframes $-w{0%,30%{width:150px}48%,78%{width:56px}95%,100%{width:150px}}
@keyframes $-s{0%,30%{max-width:80px;opacity:1}42%,78%{max-width:0;opacity:0}95%,100%{max-width:80px;opacity:1}}`);
    const RAD = (cx: number, cy: number, dx: number, dy: number, ic: string, bg: string) => `<div class="m" style="left:${cx - 22}px;top:${cy - 22}px;background:${bg};--x:${dx}px;--y:${dy}px">${ic}</div>`;
    add('buttons', 'fab-radial', 'Radial menu', 180, 130, 'Tap and three buttons fan out around the round button in an arc.',
        RAD(26, 65, 64, 37, PEN, '#f1bf4b') + RAD(90, 28, 0, 74, IMG, '#7d9a68') + RAD(154, 65, -64, 37, CAM, '#6ea4c8') + `<div class="f" data-tg="up2">${PLUS}</div>`,
        `& .f{position:absolute;left:62px;bottom:0;width:56px;height:56px;border-radius:50%;background:#2a2118;color:#fff;display:grid;place-items:center;${T};z-index:2;box-shadow:0 10px 16px -6px rgba(42,33,24,.6);transition:scale .2s cubic-bezier(.3,1.6,.5,1)}
& .f:active{scale:.92}& .f svg{transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
& .m{position:absolute;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#2a2118;opacity:0;transform:translate(var(--x),var(--y)) scale(.3);transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .2s;box-shadow:0 6px 10px -4px rgba(42,33,24,.4)}
&.on .m{opacity:1;transform:none}&.on .f svg{transform:rotate(135deg)}
&:not(.on) .m{animation:$-m 5s ease-in-out infinite}&:not(.on) .f svg{animation:$-p 5s ease-in-out infinite}
@keyframes $-m{0%,12%{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}28%,68%{opacity:1;transform:none}82%,100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}}
@keyframes $-p{0%,12%{transform:none}28%,68%{transform:rotate(135deg)}82%,100%{transform:none}}`);
    add('buttons', 'fab-pill', 'Pill menu', 200, 56, 'Tap and the round button stretches sideways into a bar of three actions.',
        `<div class="f" data-tg="up2"><b>${PEN}</b><b>${IMG}</b><b>${CAM}</b><u>${PLUS}</u></div>`,
        `& .f{position:absolute;right:0;top:0;width:56px;height:56px;border-radius:28px;background:#e5663a;color:#fff;overflow:hidden;${T};box-shadow:0 10px 16px -6px rgba(229,102,58,.7);transition:width .5s cubic-bezier(.3,1.3,.5,1)}
& b{position:absolute;top:18px;width:20px;height:20px;opacity:0;transform:translateX(24px);transition:transform .4s cubic-bezier(.3,1.5,.5,1),opacity .25s;font-weight:400}
& b:nth-child(1){left:20px}& b:nth-child(2){left:60px}& b:nth-child(3){left:100px}
& u{position:absolute;right:16px;top:16px;width:24px;height:24px;text-decoration:none;transition:transform .4s cubic-bezier(.3,1.5,.5,1)}
&.on .f{width:200px}&.on b{opacity:1;transform:none}&.on b:nth-child(2){transition-delay:.06s}&.on b:nth-child(3){transition-delay:.12s}&.on u{transform:rotate(135deg)}
&:not(.on) .f{animation:$-w 5s ease-in-out infinite}&:not(.on) b{animation:$-b 5s ease-in-out infinite}&:not(.on) u{animation:$-u 5s ease-in-out infinite}
@keyframes $-w{0%,12%{width:56px}30%,68%{width:200px}84%,100%{width:56px}}
@keyframes $-b{0%,14%{opacity:0;transform:translateX(24px)}32%,66%{opacity:1;transform:none}80%,100%{opacity:0;transform:translateX(24px)}}
@keyframes $-u{0%,12%{transform:none}30%,68%{transform:rotate(135deg)}84%,100%{transform:none}}`);
    add('buttons', 'fab-jelly', 'Jelly plus', 64, 64, 'Round button. Tap and it squashes like jelly while the plus turns into a check.',
        `<div class="f" data-tg="up2"><s>${PLUS}</s><s class="k">${CHK}</s></div>`,
        `& .f{position:absolute;left:4px;top:4px;width:56px;height:56px;border-radius:50%;background:#e5663a;color:#fff;display:grid;place-items:center;${T};box-shadow:0 10px 16px -6px rgba(229,102,58,.7);transition:background .3s}
& s{grid-area:1/1;text-decoration:none;display:grid;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s}
& .k{opacity:0;transform:scale(.3) rotate(-40deg)}
&.on .f{background:#3d8b5a;animation:$-j .6s}&.on s:not(.k){opacity:0;transform:scale(.3) rotate(40deg)}&.on .k{opacity:1;transform:none}
&:not(.on) .f{animation:$-f 4s ease-in-out infinite}&:not(.on) s:not(.k){animation:$-a 4s ease-in-out infinite}&:not(.on) .k{animation:$-b 4s ease-in-out infinite}
@keyframes $-j{0%{scale:1 1}30%{scale:1.18 .82}55%{scale:.92 1.1}80%{scale:1.04 .98}100%{scale:1 1}}
@keyframes $-f{0%,45%,95%,100%{background:#e5663a;scale:1 1}52%{scale:1.18 .82}58%{scale:.92 1.1}64%,85%{background:#3d8b5a;scale:1 1}}
@keyframes $-a{0%,50%,95%,100%{opacity:1;transform:none}60%,85%{opacity:0;transform:scale(.3) rotate(40deg)}}
@keyframes $-b{0%,50%,95%,100%{opacity:0;transform:scale(.3) rotate(-40deg)}60%,85%{opacity:1;transform:none}}`);

    /* ===== Segmented controls and top tabs (240x44) ===== */
    const SG = ['Day', 'Week', 'Month'];
    const sgHtml = (extra = '') => `<div class="bar">${extra}${SG.map((s, i) => `<div class="t t${i}${i ? '' : ' on'}" data-sel>${s}</div>`).join('')}</div>`;
    const sgBase = `font-size:14px;font-weight:700;display:grid;place-items:center;${T}`;
    add(NV, 'sg-slide', 'Sliding thumb', 240, 44, 'Segmented control. A white thumb slides to the tapped segment.',
        sgHtml('<i></i>'),
        `& .bar{position:absolute;inset:0;border-radius:22px;background:#e6d9bd;display:grid;grid-template-columns:repeat(3,1fr);padding:4px}
& i{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px)/3);border-radius:18px;background:#fff;box-shadow:0 3px 6px -2px rgba(42,33,24,.35);transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
& .t{position:relative;z-index:1;${sgBase};color:#7a6a52;transition:color .3s}& .t.on{color:#2a2118}
${slide(3, 6, '%', 100)}
${idle(3, 6, [['', 'color:#7a6a52', 'color:#2a2118']])}`);
    add(NV, 'sg-under', 'Underline tabs', 240, 44, 'Plain text tabs with a coloured underline that slides across.',
        sgHtml('<i></i>'),
        `& .bar{position:absolute;inset:0;border-bottom:2px solid #e6d9bd;display:grid;grid-template-columns:repeat(3,1fr)}
& i{position:absolute;left:0;bottom:-2px;width:calc(100%/3);height:3px;border-radius:2px;background:#e5663a;transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
& .t{${sgBase};color:#9b8d74;transition:color .3s}& .t.on{color:#e5663a}
${slide(3, 6, '%', 100)}
${idle(3, 6, [['', 'color:#9b8d74', 'color:#e5663a']])}`);
    add(NV, 'sg-pill', 'Pill tabs', 240, 44, 'Separate pills. The chosen one turns dark and grows a little.',
        sgHtml(),
        `& .bar{position:absolute;inset:0;display:flex;gap:6px;align-items:center}
& .t{flex:1;height:38px;border-radius:19px;${sgBase};background:#e6d9bd;color:#7a6a52;transition:background .3s,color .3s,transform .35s cubic-bezier(.3,1.8,.5,1)}
& .t:active{transform:scale(.93)}& .t.on{background:#2a2118;color:#fff;transform:scale(1.06)}
${idle(3, 6, [['', 'background:#e6d9bd;color:#7a6a52;transform:none', 'background:#2a2118;color:#fff;transform:scale(1.06)']])}`);
    add(NV, 'sg-folder', 'Folder tabs', 240, 48, 'Folder-style tabs. The chosen tab rises and turns dark.',
        sgHtml(),
        `& .bar{position:absolute;inset:0;display:flex;gap:4px;align-items:flex-end;border-bottom:3px solid #2a2118}
& .t{flex:1;height:34px;border-radius:12px 12px 0 0;${sgBase};background:#e6d9bd;color:#7a6a52;transition:height .35s cubic-bezier(.3,1.6,.5,1),background .3s,color .3s}
& .t.on{height:43px;background:#2a2118;color:#fff}
${idle(3, 6, [['', 'height:34px;background:#e6d9bd;color:#7a6a52', 'height:43px;background:#2a2118;color:#fff']])}`);
    add(NV, 'sg-glow', 'Glow tabs', 240, 44, 'Dark bar. The chosen word brightens, grows and glows.',
        sgHtml(),
        `& .bar{position:absolute;inset:0;border-radius:22px;background:#2a2118;display:grid;grid-template-columns:repeat(3,1fr)}
& .t{${sgBase};color:#8a7b62;text-shadow:0 0 0 rgba(241,191,75,0);transition:color .3s,transform .35s cubic-bezier(.3,1.6,.5,1),text-shadow .3s}
& .t.on{color:#fff;transform:scale(1.18);text-shadow:0 0 12px rgba(241,191,75,.95)}
${idle(3, 6, [['', 'color:#8a7b62;transform:none;text-shadow:0 0 0 rgba(241,191,75,0)', 'color:#fff;transform:scale(1.18);text-shadow:0 0 12px rgba(241,191,75,.95)']])}`);

    /* ===== Toasts (260x64): tap to show or hide ===== */
    const IDLE_T = (n: string, hid: string, per = 5) => `&:not(.on) .x{animation:$-${n} ${per}s ease-in-out infinite}\n@keyframes $-${n}{0%,12%{${hid}}26%,68%{opacity:1;transform:none}82%,100%{${hid}}}`;
    const FD = 'feedback';
    add(FD, 'ts-snack', 'Snackbar', 260, 64, 'Dark bar slides up from the bottom with an Undo link. Tap to show or hide.',
        `<div class="x" data-tg="up2"><span>Message sent</span><b>Undo</b></div>`,
        `& .x{position:absolute;left:0;right:0;bottom:0;height:48px;border-radius:12px;background:#2a2118;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:14px;font-weight:600;${T};opacity:0;transform:translateY(40px);transition:transform .4s cubic-bezier(.3,1.4,.5,1),opacity .25s;box-shadow:0 10px 16px -8px rgba(42,33,24,.6)}
& b{color:#f1bf4b;font-weight:800}&.on .x{opacity:1;transform:none}
${IDLE_T('a', 'opacity:0;transform:translateY(40px)')}`);
    add(FD, 'ts-drop', 'Drop-in pill', 260, 64, 'A small pill with a check drops in from the top and bounces. Tap to show or hide.',
        `<div class="w"><div class="x" data-tg="up2"><i>${CHK}</i><span>Saved</span></div></div>`,
        `& .w{position:absolute;inset:0;display:flex;justify-content:center;align-items:flex-start}
& .x{display:flex;align-items:center;gap:10px;height:48px;padding:0 18px 0 8px;border-radius:24px;background:#fff;border:2px solid #2a2118;font-size:15px;font-weight:700;${T};opacity:0;transform:translateY(-60px) scale(.8);transition:transform .5s cubic-bezier(.3,1.7,.5,1),opacity .2s;box-shadow:3px 3px 0 #2a2118}
& i{width:30px;height:30px;border-radius:50%;background:#7d9a68;color:#fff;display:grid;place-items:center}& i svg{width:18px;height:18px}
&.on .x{opacity:1;transform:none}
${IDLE_T('a', 'opacity:0;transform:translateY(-60px) scale(.8)')}`);
    add(FD, 'ts-pop', 'Bubble pop', 260, 64, 'A round message pops up in the middle with a spring. Tap to show or hide.',
        `<div class="w"><div class="x" data-tg="up2"><i>${HEART}</i><span>Liked</span></div></div>`,
        `& .w{position:absolute;inset:0;display:grid;place-items:center}
& .x{display:flex;align-items:center;gap:8px;height:46px;padding:0 20px 0 14px;border-radius:23px;background:#e5663a;color:#fff;font-size:15px;font-weight:700;${T};opacity:0;transform:scale(.3);transition:transform .5s cubic-bezier(.3,2,.5,1),opacity .2s;box-shadow:0 10px 16px -6px rgba(229,102,58,.7)}
& i{display:grid}&.on .x{opacity:1;transform:none}&.on i{animation:$-h .8s ease-in-out infinite}
${IDLE_T('a', 'opacity:0;transform:scale(.3)')}
@keyframes $-h{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}`);
    add(FD, 'ts-bar', 'Countdown bar', 260, 64, 'Light card with a bar that drains while it waits to go away. Tap to show or hide.',
        `<div class="x" data-tg="up2"><span>Item archived</span><b>Undo</b><em></em></div>`,
        `& .x{position:absolute;left:0;right:0;bottom:0;height:52px;border-radius:14px;background:#fffaf0;border:2px solid #2a2118;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:14px;font-weight:700;overflow:hidden;${T};opacity:0;transform:translateX(30px);transition:transform .4s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& b{color:#e5663a;font-weight:800}& em{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#e5663a;transform-origin:0 50%}
&.on .x{opacity:1;transform:none}&.on em{animation:$-c 3s linear infinite}
&:not(.on) .x{animation:$-a 5s ease-in-out infinite}&:not(.on) em{animation:$-c 5s linear infinite}
@keyframes $-a{0%,12%{opacity:0;transform:translateX(30px)}24%,70%{opacity:1;transform:none}82%,100%{opacity:0;transform:translateX(30px)}}
@keyframes $-c{0%,22%{transform:scaleX(1)}72%,100%{transform:scaleX(0)}}`);

    for (const it of ITEMS.slice(before)) (it as any).real = true;

    const mk = (id: string, label: string, cat: string, sections: { title: string; ids: string[] }[], baseName: string) => {
        FAMS.push({ id, label, cat, sections }); VARIANT_NAME[id] = baseName;
        sections.forEach(s => s.ids.forEach(i => { const it = find(i) as any; if (!it) throw new Error('missing ' + i); it.fam = id; FAM_OF[i] = id; if (i !== id) it.hid = true; }));
    };
    mk('fn-float', 'Floating bottom nav', NV, [
        { title: 'Dark bars', ids: ['fn-float', 'fn-blob', 'fn-lift', 'fn-label'] },
        { title: 'Light bars', ids: ['fn-glass', 'fn-tilt'] }], 'Floating pill');
    mk('fab-dial', 'Floating action button', 'buttons', [
        { title: 'Opens upward', ids: ['fab-dial', 'fab-radial'] },
        { title: 'Changes shape', ids: ['fab-ext', 'fab-pill', 'fab-jelly'] }], 'Speed dial');
    mk('sg-slide', 'Segmented tabs', NV, [
        { title: 'Sliding marker', ids: ['sg-slide', 'sg-under'] },
        { title: 'Each tab changes', ids: ['sg-pill', 'sg-folder', 'sg-glow'] }], 'Sliding thumb');
    mk('ts-snack', 'Toast message', FD, [
        { title: 'Slides in', ids: ['ts-snack', 'ts-bar'] },
        { title: 'Drops or pops', ids: ['ts-drop', 'ts-pop'] }], 'Snackbar');
    if (ITEMS.length - before !== 20) throw new Error('new items ' + (ITEMS.length - before));
}
