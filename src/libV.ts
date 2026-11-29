import type { Add } from './types';
import { ITEMS } from './library';

/* Round 6: design families. Every family has a base item (already in the library) plus extra variants with a different look and animation. */
export type Fam = { id: string; label: string; cat: string; sections: { title: string; ids: string[] }[] };
export const FAMS: Fam[] = [
    { id: 'liquid', label: 'Liquid fill', cat: 'buttons', sections: [
        { title: 'Fills from below', ids: ['lq-wave', 'lq-bubbles'] },
        { title: 'Sweeps across', ids: ['lq-slide', 'lq-stripe', 'lq-drip'] },
        { title: 'Bursts from a point', ids: ['liquid', 'lq-ink', 'lq-mint'] }] },
    { id: 'shine', label: 'Gloss sweep', cat: 'buttons', sections: [
        { title: 'Light moves across', ids: ['shine', 'sh-metal', 'sh-glass'] },
        { title: 'Colour and glow', ids: ['sh-flow', 'sh-pulse', 'sh-glitter'] }] },
    { id: 'neon', label: 'Orbit border', cat: 'buttons', sections: [
        { title: 'Light travels the border', ids: ['neon', 'nb-dual', 'nb-rainbow'] },
        { title: 'Line animation', ids: ['nb-dash', 'nb-draw'] },
        { title: 'Glowing sign', ids: ['nb-sign'] }] },
    { id: 'arrow', label: 'Arrow swap', cat: 'buttons', sections: [
        { title: 'Arrow moves', ids: ['arrow', 'ar-push', 'ar-chev'] },
        { title: 'Shape changes', ids: ['ar-grow', 'ar-link'] }] },
    { id: 'ripple', label: 'Tap ripple', cat: 'buttons', sections: [
        { title: 'Waves from the tap', ids: ['ripple', 'rp-rings', 'rp-glow'] },
        { title: 'Pop and confirm', ids: ['rp-pop', 'rp-paid'] }] },
    { id: 'b-3d', label: 'Pressable 3D button', cat: 'buttons', sections: [
        { title: 'Pressed look', ids: ['b-3d', 'pr-auto', 'pr-neo'] },
        { title: 'Playful motion', ids: ['pr-jelly', 'pr-pixel', 'pr-flip'] }] },
];
export const FAM_BASE: Record<string, string> = Object.fromEntries(FAMS.map(f => [f.id, f.id]));
export const FAM_OF: Record<string, string> = {};
FAMS.forEach(f => f.sections.forEach(s => s.ids.forEach(i => { FAM_OF[i] = f.id; })));
export const VARIANT_NAME: Record<string, string> = { liquid: 'Circle flood', shine: 'Diagonal gloss', neon: 'Orbit comet', arrow: 'Arrow swap', ripple: 'Tap ripple', 'b-3d': 'Hard shadow' };
export const famCount = (id: string) => FAMS.find(f => f.id === id)!.sections.reduce((n, s) => n + s.ids.length, 0);

export function libV(add: Add) {
    const before = ITEMS.length;
    const K = 'buttons';
    const T = (cls: string) => `& .b{position:absolute;inset:0;${cls}}`;
    /* ===== Liquid fill (180x56) ===== */
    const LB = 'border-radius:28px;background:var(--ink);overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px';
    add(K, 'lq-wave', 'Rising wave', 180, 56, 'Two waves rise from the bottom and slosh until the button is full, then drain. 5s loop.',
        '<div class="b"><i></i><i></i><span>Get started</span></div>',
        `${T(LB)}
& i{position:absolute;left:50%;top:70px;width:340px;height:340px;margin-left:-170px;border-radius:42%;background:rgba(229,102,58,.6);animation:$-r 6s linear infinite,$-u 5s ease-in-out infinite}
& i+i{background:var(--acc);border-radius:44%;animation-duration:9s,5s;animation-direction:reverse,normal}
& span{position:relative}
@keyframes $-r{to{transform:rotate(360deg)}}
@keyframes $-u{0%,10%{top:64px}50%,65%{top:-250px}100%{top:64px}}`);
    add(K, 'lq-bubbles', 'Bubble fill', 180, 56, 'Small bubbles float up, grow and merge until the button is full of colour. 4s loop.',
        `<div class="b">${[8, 28, 48, 66, 86].map((l, n) => `<i style="left:${l}%;animation-delay:${(n * 0.28).toFixed(2)}s"></i>`).join('')}<span>Get started</span></div>`,
        `${T(LB.replace('var(--ink)', '#1f3b4d'))}
& i{position:absolute;bottom:-14px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#59b6c9;animation:$-b 4s ease-in infinite}
& span{position:relative}
@keyframes $-b{0%{transform:translateY(0) scale(.3)}60%{transform:translateY(-20px) scale(3.2)}85%,100%{transform:translateY(-30px) scale(4);opacity:0}}`);
    add(K, 'lq-slide', 'Slide wipe', 180, 56, 'A slanted block of colour wipes in from the left, holds, then exits to the right. 3s loop.',
        '<div class="b"><i></i><span>Get started</span></div>',
        `${T(LB)}
& i{position:absolute;top:0;bottom:0;left:-40px;width:260px;background:var(--acc);transform:translateX(-100%) skewX(-18deg);animation:$-w 3s cubic-bezier(.7,0,.3,1) infinite}
& span{position:relative}
@keyframes $-w{0%{transform:translateX(-110%) skewX(-18deg)}35%,60%{transform:translateX(0) skewX(-18deg)}100%{transform:translateX(110%) skewX(-18deg)}}`);
    add(K, 'lq-stripe', 'Candy stripes', 180, 56, 'Moving candy stripes fill the button left to right while the stripes keep flowing. 3.4s loop.',
        '<div class="b"><i></i><span>Get started</span></div>',
        `${T(LB.replace('var(--ink)', '#6b3a2a'))}
& i{position:absolute;inset:0;background:repeating-linear-gradient(-45deg,var(--acc) 0 10px,#f4905f 10px 20px);background-size:28.28px 28.28px;animation:$-f 3.4s ease-in-out infinite,$-m .7s linear infinite}
& span{position:relative}
@keyframes $-f{0%{clip-path:inset(0 100% 0 0)}45%,70%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 100%)}}
@keyframes $-m{to{background-position:28.28px 0}}`);
    add(K, 'lq-drip', 'Paint drip', 180, 56, 'Five columns of paint drip down at different speeds and join into one fill, then lift off. 3.6s loop.',
        `<div class="b">${[0, 1, 2, 3, 4].map(n => `<i style="left:${n * 20}%;animation-delay:${[0, .25, .1, .4, .18][n]}s"></i>`).join('')}<span>Get started</span></div>`,
        `${T(LB)}
& i{position:absolute;top:0;width:21%;height:100%;border-radius:0 0 18px 18px;background:#e5a23a;transform-origin:top;transform:scaleY(0);animation:$-d 3.6s cubic-bezier(.5,0,.3,1) infinite}
& span{position:relative;color:var(--ink);animation:$-c 3.6s infinite}
@keyframes $-d{0%{transform:scaleY(0)}40%,70%{transform:scaleY(1.05)}100%{transform:scaleY(0)}}
@keyframes $-c{0%,30%{color:#fff}45%,70%{color:var(--ink)}100%{color:#fff}}`);
    add(K, 'lq-ink', 'Ink drop', 180, 56, 'A drop lands in the centre and spreads in a ring, filling the button outward. 3s loop.',
        '<div class="b"><i></i><u></u><span>Get started</span></div>',
        `${T(LB.replace('var(--ink)', '#2d2147'))}
& i{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;background:#8b5e83;animation:$-s 3s ease-out infinite}
& u{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;border:2px solid #d8b4e8;animation:$-s 3s .12s ease-out infinite}
& span{position:relative}
@keyframes $-s{0%,10%{transform:scale(0);opacity:1}60%{transform:scale(9);opacity:1}100%{transform:scale(9);opacity:0}}`);
    add(K, 'lq-mint', 'Mint fill (light)', 180, 56, 'Light cream button. A green dome swells up from the bottom centre and the label turns white. 3s loop.',
        '<div class="b"><i></i><span>Get started</span></div>',
        `${T(LB.replace('var(--ink)', 'var(--cream)').replace('color:#fff', 'color:var(--ink)') + ';border:1.5px solid var(--ink)')}
& i{position:absolute;left:50%;bottom:-70px;width:140px;height:140px;margin-left:-70px;border-radius:50%;background:#4c6b3f;animation:$-g 3s cubic-bezier(.65,0,.35,1) infinite}
& span{position:relative;animation:$-c 3s infinite}
@keyframes $-g{0%,15%{transform:scale(0)}55%,75%{transform:scale(3.2)}100%{transform:scale(0)}}
@keyframes $-c{0%,30%{color:var(--ink)}50%,75%{color:#fff}100%{color:var(--ink)}}`);

    /* ===== Gloss sweep (170x54) ===== */
    const SB = 'border-radius:16px;overflow:hidden;display:grid;place-items:center;font-weight:700;font-size:16px';
    add(K, 'sh-metal', 'Metal sheen', 170, 54, 'Brushed silver button. A bright highlight glides across the metal and back. 3s loop.',
        '<div class="b"><span>Upgrade now</span></div>',
        `${T(SB + ';color:#2a2118;background:linear-gradient(110deg,#b9bcc2 0%,#eef0f3 20%,#aeb2b9 40%,#d9dce1 60%,#9ea3ab 80%,#d9dce1 100%);background-size:260% 100%;box-shadow:0 8px 18px -8px rgba(40,40,50,.6),inset 0 1px 0 #fff;animation:$-m 3s ease-in-out infinite alternate')}
& span{text-shadow:0 1px 0 rgba(255,255,255,.7)}
@keyframes $-m{from{background-position:0 0}to{background-position:100% 0}}`);
    add(K, 'sh-glass', 'Glass shimmer', 170, 54, 'Frosted glass pill over a colourful backdrop with a soft light streak that drifts across. 4s loop.',
        '<div class="b"><span>Upgrade now</span><i></i></div>',
        `${T(SB + ';color:#fff;background:linear-gradient(120deg,#6ea4c8,#8b5e83);box-shadow:0 8px 20px -8px rgba(60,40,90,.6)')}
& .b::before{content:"";position:absolute;inset:3px;border-radius:13px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.55)}
& span{position:relative;text-shadow:0 1px 4px rgba(0,0,0,.25)}
& i{position:absolute;top:-20px;bottom:-20px;width:34px;left:0;background:rgba(255,255,255,.45);filter:blur(8px);transform:translateX(-60px) rotate(20deg);animation:$-s 4s ease-in-out infinite}
@keyframes $-s{0%,20%{transform:translateX(-60px) rotate(20deg)}80%,100%{transform:translateX(210px) rotate(20deg)}}`);
    add(K, 'sh-flow', 'Gradient flow', 170, 54, 'The colours inside the button flow slowly from orange to pink to purple and round again. 5s loop.',
        '<div class="b"><span>Upgrade now</span></div>',
        `${T(SB + ';color:#fff;background:linear-gradient(90deg,#f1884a,#e5476e,#8b5e83,#e5476e,#f1884a);background-size:300% 100%;box-shadow:0 8px 20px -8px rgba(229,71,110,.6);animation:$-g 5s linear infinite')}
@keyframes $-g{to{background-position:300% 0}}`);
    add(K, 'sh-pulse', 'Glow pulse', 170, 54, 'The button breathes: it swells slightly while a halo ring spreads out and fades. 2s loop.',
        '<div class="b"><span>Upgrade now</span></div>',
        `& .b{position:absolute;inset:3px 0;${SB};color:#fff;background:#3a7d5c;animation:$-p 2s ease-in-out infinite}
@keyframes $-p{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(58,125,92,.6)}50%{transform:scale(1.04)}100%{transform:scale(1);box-shadow:0 0 0 16px rgba(58,125,92,0)}}`);
    add(K, 'sh-glitter', 'Glitter sparkle', 170, 54, 'Dark gold button with four sparkles that twinkle one after another. 2.4s loop.',
        `<div class="b"><span>Upgrade now</span>${[[14, 10], [140, 8], [60, 40], [112, 38]].map(([x, y], n) => `<i style="left:${x}px;top:${y}px;animation-delay:${n * 0.5}s"></i>`).join('')}</div>`,
        `${T(SB + ';color:#f7e3a1;background:linear-gradient(180deg,#3a2c14,#201508);box-shadow:inset 0 0 0 1.5px #c9a04a,0 8px 18px -8px rgba(0,0,0,.6)')}
& i{position:absolute;width:10px;height:10px;margin:-5px;background:#fff3c4;transform:rotate(45deg) scale(0);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:$-t 2.4s ease-in-out infinite}
@keyframes $-t{0%,60%,100%{transform:rotate(0) scale(0)}25%{transform:rotate(90deg) scale(2)}}`);

    /* ===== Orbit border (180x56) ===== */
    const NS = 'width:180px;height:56px';
    const svgR = (stroke: string, extra: string) => `<svg width="180" height="56" viewBox="0 0 180 56"><rect x="2" y="2" width="176" height="52" rx="26" fill="none" stroke="${stroke}" stroke-width="2.5" ${extra}/></svg>`;
    const NB = 'border-radius:28px;background:var(--ink);display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px';
    add(K, 'nb-dual', 'Dual comet', 180, 56, 'Two comets, one orange and one blue, chase each other around the border. 3s loop.',
        '<div class="b"><i></i><span>Join waitlist</span></div>',
        `& .b{position:absolute;inset:0;border-radius:28px;overflow:hidden}
& i{position:absolute;left:50%;top:50%;width:320px;height:320px;margin:-160px;background:conic-gradient(from 0deg,transparent 0 30%,#e5663a 45%,transparent 50%,transparent 80%,#59b6c9 95%,transparent 100%);animation:$-r 3s linear infinite}
& span{position:absolute;inset:2px;border-radius:26px;background:var(--ink);display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px}
@keyframes $-r{to{transform:rotate(360deg)}}`);
    add(K, 'nb-rainbow', 'Rainbow glow ring', 180, 56, 'A rainbow ring spins around the button with a soft glow behind it. 3.5s loop.',
        '<div class="b"><i></i><span>Join waitlist</span></div>',
        `& .b{position:absolute;inset:0;border-radius:28px}
& i{position:absolute;inset:-1px;border-radius:29px;background:conic-gradient(from 0deg,#e5663a,#f1bf4b,#7d9a68,#6ea4c8,#8b5e83,#e5663a);animation:$-h 3.5s linear infinite;filter:drop-shadow(0 0 6px rgba(229,102,58,.5))}
& span{position:absolute;inset:2.5px;border-radius:26px;background:#1e1712;display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px}
@keyframes $-h{to{filter:drop-shadow(0 0 6px rgba(229,102,58,.5)) hue-rotate(360deg)}}`);
    add(K, 'nb-dash', 'Marching dashes', 180, 56, 'Cream button with a dashed outline whose dashes march steadily around the edge. 1.2s loop.',
        `<div class="b">${svgR('#2a2118', 'stroke-dasharray="9 7"')}<span>Join waitlist</span></div>`,
        `& .b{position:absolute;inset:0;border-radius:28px;background:var(--cream);display:grid;place-items:center;font-weight:600;font-size:16px}
& svg{position:absolute;inset:0}
& rect{animation:$-m 1.2s linear infinite}
@keyframes $-m{to{stroke-dashoffset:-32}}`);
    add(K, 'nb-draw', 'Border draw', 180, 56, 'The outline draws itself around the button, then erases the same way. 3s loop.',
        `<div class="b">${svgR('#e5663a', 'pathLength="100" stroke-dasharray="100" stroke-linecap="round"')}<span>Join waitlist</span></div>`,
        `${T(NB)}
& svg{position:absolute;inset:0}
& rect{animation:$-d 3s ease-in-out infinite}
@keyframes $-d{0%{stroke-dashoffset:100}45%,60%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}`);
    add(K, 'nb-sign', 'Neon sign', 180, 56, 'Pink neon tube sign: the glow hums and the label flickers like a real sign. 4s loop.',
        '<div class="b"><span>Join waitlist</span></div>',
        `& .b{position:absolute;inset:0;border-radius:28px;background:#1a0f1c;border:2.5px solid #ff6fb5;display:grid;place-items:center;color:#ffd1ea;font-weight:700;font-size:16px;box-shadow:0 0 8px #ff6fb5,inset 0 0 8px #ff6fb5;animation:$-g 4s infinite}
& span{text-shadow:0 0 6px #ff6fb5,0 0 14px #ff6fb5;animation:$-f 4s infinite}
@keyframes $-g{0%,100%{box-shadow:0 0 8px #ff6fb5,inset 0 0 8px #ff6fb5}50%{box-shadow:0 0 16px #ff6fb5,inset 0 0 12px #ff6fb5}}
@keyframes $-f{0%,18%,22%,60%,64%,100%{opacity:1}20%,62%{opacity:.35}}`);

    /* ===== Arrow swap (176x54) ===== */
    const ARW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    add(K, 'ar-push', 'Arrow push', 176, 54, 'Solid dark button. The label nudges left while the arrow pushes out to the right and springs back. 1.8s loop.',
        `<div class="b"><span>Continue</span><div class="a">${ARW}</div></div>`,
        `& .b{position:absolute;inset:0;border-radius:16px;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:600;font-size:16px}
& span{animation:$-l 1.8s cubic-bezier(.5,0,.3,1) infinite}
& .a{display:grid;animation:$-r 1.8s cubic-bezier(.5,0,.3,1) infinite}
@keyframes $-l{0%,20%{transform:translateX(0)}45%{transform:translateX(-5px)}100%{transform:translateX(0)}}
@keyframes $-r{0%,20%{transform:translateX(0)}45%{transform:translateX(10px)}100%{transform:translateX(0)}}`);
    add(K, 'ar-chev', 'Chevron stream', 176, 54, 'Terracotta button with three chevrons that light up in sequence, like a flow of direction. 1.5s loop.',
        '<div class="b"><span>Continue</span><div class="c"><i>›</i><i>›</i><i>›</i></div></div>',
        `& .b{position:absolute;inset:0;border-radius:27px;background:var(--acc);color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:16px}
& .c{display:flex;font-size:26px;line-height:1;font-style:normal}
& i{font-style:normal;opacity:.25;animation:$-c 1.5s infinite}
& i:nth-child(2){animation-delay:.2s}& i:nth-child(3){animation-delay:.4s}
@keyframes $-c{0%,60%,100%{opacity:.25}25%{opacity:1}}`);
    add(K, 'ar-grow', 'Circle grow', 176, 54, 'Outlined button. The arrow circle swells to fill the whole button and the label turns light, then shrinks. 3s loop.',
        `<div class="b"><i></i><span>Continue</span><div class="a">${ARW}</div></div>`,
        `& .b{position:absolute;inset:0;border-radius:27px;background:var(--cream);border:1.5px solid var(--ink);overflow:hidden;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 22px;font-weight:600;font-size:16px}
& i{position:absolute;right:8px;top:8px;width:36px;height:36px;border-radius:50%;background:var(--ink);animation:$-g 3s cubic-bezier(.65,0,.35,1) infinite}
& span{position:relative;animation:$-c 3s infinite}
& .a{position:relative;width:36px;height:36px;display:grid;place-items:center;color:#fff}
@keyframes $-g{0%,15%{transform:scale(1)}50%,70%{transform:scale(9)}100%{transform:scale(1)}}
@keyframes $-c{0%,25%{color:var(--ink)}45%,70%{color:#fff}100%{color:var(--ink)}}`);
    add(K, 'ar-link', 'Text link arrow', 176, 54, 'Minimal link style, no box. An underline draws under the label while the arrow slides forward. 2.4s loop.',
        `<div class="b"><span>Continue</span><div class="a">${ARW}</div></div>`,
        `& .b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:17px;color:var(--ink)}
& span{position:relative}
& span::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:2px;background:var(--acc);transform-origin:left;animation:$-u 2.4s ease-in-out infinite}
& .a{display:grid;color:var(--acc);animation:$-a 2.4s ease-in-out infinite}
@keyframes $-u{0%{transform:scaleX(0)}40%,70%{transform:scaleX(1);transform-origin:left}71%{transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}
@keyframes $-a{0%,20%{transform:translateX(0)}50%,70%{transform:translateX(7px)}100%{transform:translateX(0)}}`);

    /* ===== Tap ripple (170x54) ===== */
    const RB = 'border-radius:14px;overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px';
    add(K, 'rp-rings', 'Sonar rings', 170, 54, 'Blue button. Three rings expand from the centre one after another and fade. 2.4s loop.',
        '<div class="b"><i></i><i></i><i></i><span>Tap to pay</span></div>',
        `${T(RB + ';background:#2f5d8a')}
& i{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;border:2px solid rgba(255,255,255,.75);animation:$-r 2.4s ease-out infinite}
& i:nth-child(2){animation-delay:.4s}& i:nth-child(3){animation-delay:.8s}
& span{position:relative}
@keyframes $-r{0%{transform:scale(0);opacity:.9}70%,100%{transform:scale(7);opacity:0}}`);
    add(K, 'rp-glow', 'Spotlight follow', 170, 54, 'Dark button with a soft spotlight that glides across the surface like a finger hovering. 3s loop.',
        '<div class="b"><i></i><span>Tap to pay</span></div>',
        `${T(RB + ';background:#241c16')}
& i{position:absolute;top:50%;left:0;width:90px;height:90px;margin:-45px;border-radius:50%;background:radial-gradient(circle,rgba(241,191,75,.75),transparent 68%);animation:$-g 3s ease-in-out infinite alternate}
& span{position:relative}
@keyframes $-g{from{transform:translateX(10px)}to{transform:translateX(160px)}}`);
    add(K, 'rp-pop', 'Confetti pop', 170, 54, 'Sunny button. Six bits of confetti burst out from the centre in different colours and fall away. 2.6s loop.',
        `<div class="b">${['#e5663a', '#7d9a68', '#6ea4c8', '#8b5e83', '#fff', '#2a2118'].map((c, n) => { const a = n * 60 + 20, d = 52 + (n % 2) * 12; return `<i style="background:${c};--x:${Math.round(Math.cos(a * Math.PI / 180) * d * 1.3)}px;--y:${Math.round(Math.sin(a * Math.PI / 180) * d * 0.5)}px"></i>`; }).join('')}<span>Tap to pay</span></div>`,
        `& .b{position:absolute;inset:0;border-radius:14px;background:#f1bf4b;display:grid;place-items:center;color:var(--ink);font-weight:700;font-size:16px}
& i{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:2px;opacity:0;animation:$-p 2.6s ease-out infinite}
& span{position:relative}
@keyframes $-p{0%,20%{transform:translate(0,0) scale(0);opacity:0}25%{opacity:1;transform:translate(0,0) scale(1)}60%{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 18px)) rotate(360deg);opacity:0}}`);
    add(K, 'rp-paid', 'Tap to confirm', 170, 54, 'Green button. A tap fills the label away and a check mark with the word Paid takes its place, then it resets. 3s loop.',
        '<div class="b"><span class="a">Tap to pay</span><span class="d">Paid</span><i></i></div>',
        `${T(RB + ';background:#4c6b3f')}
& span{grid-area:1/1;position:relative}
& .a{animation:$-a 3s infinite}
& .d{animation:$-d 3s infinite;padding-left:24px}
& .d::before{content:"";position:absolute;left:0;top:50%;width:14px;height:7px;margin-top:-6px;border-left:3px solid #fff;border-bottom:3px solid #fff;transform:rotate(-45deg) scale(.8)}
& i{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:rgba(255,255,255,.35);animation:$-r 3s ease-out infinite}
@keyframes $-a{0%,25%{opacity:1;transform:none}35%,85%{opacity:0;transform:translateY(-12px)}95%,100%{opacity:1;transform:none}}
@keyframes $-d{0%,30%{opacity:0;transform:translateY(12px)}40%,80%{opacity:1;transform:none}90%,100%{opacity:0;transform:translateY(-8px)}}
@keyframes $-r{0%,22%{transform:scale(0);opacity:.7}45%,100%{transform:scale(12);opacity:0}}`);

    /* ===== Pressable 3D (170x62) ===== */
    const PB = 'position:absolute;left:0;right:0;top:0;height:54px;padding:0 10px;white-space:nowrap;border-radius:18px;display:flex;justify-content:center;align-items:center;font-size:18px;font-weight:800;cursor:pointer';
    add(K, 'pr-auto', 'Auto-press', 170, 62, 'The same chunky button, but it presses itself in a loop so you see the motion. Also reacts to a real press. 2s loop.',
        '<b>Continue</b>',
        `& b{${PB};background:var(--acc);color:#fff;box-shadow:0 7px 0 #b8451f;animation:$-p 2s ease-in-out infinite}
& b:active{transform:translateY(6px);box-shadow:0 1px 0 #b8451f}
@keyframes $-p{0%,55%,100%{transform:none;box-shadow:0 7px 0 #b8451f}65%,75%{transform:translateY(6px);box-shadow:0 1px 0 #b8451f}}`);
    add(K, 'pr-neo', 'Soft push (neumorphic)', 170, 62, 'Soft cream button that looks raised, then sinks into the surface with an inner shadow and rises again. 3s loop.',
        '<b>Continue</b>',
        `& b{${PB};height:56px;background:#efe6d2;color:#5a4a36;box-shadow:6px 6px 12px #cfc3a8,-6px -6px 12px #fffaf0;animation:$-p 3s ease-in-out infinite}
& b:active{box-shadow:inset 4px 4px 8px #cfc3a8,inset -4px -4px 8px #fffaf0}
@keyframes $-p{0%,45%,100%{box-shadow:6px 6px 12px #cfc3a8,-6px -6px 12px #fffaf0}60%,80%{box-shadow:inset 4px 4px 8px #cfc3a8,inset -4px -4px 8px #fffaf0}}`);
    add(K, 'pr-jelly', 'Jelly bounce', 170, 62, 'Purple jelly button that squashes and stretches like rubber, with a springy settle. 2s loop.',
        '<b>Continue</b>',
        `& b{${PB};top:4px;background:#8b5e83;color:#fff;box-shadow:0 6px 0 #5f3c59;animation:$-j 2s infinite}
& b:active{transform:scale(1.08,.88)}
@keyframes $-j{0%,50%,100%{transform:none}58%{transform:scale(1.12,.84)}66%{transform:scale(.92,1.12)}74%{transform:scale(1.04,.96)}82%{transform:none}}`);
    add(K, 'pr-pixel', 'Pixel arcade', 170, 62, 'Chunky pixel button with a stepped shadow and a blinking cursor. Steps down in hard frames. 1.6s loop.',
        '<b>START<u></u></b>',
        `& b{${PB};border-radius:0;background:#3a7d5c;color:#e8ffe0;font-family:"Courier New",ui-monospace,monospace;letter-spacing:.14em;box-shadow:4px 0 0 #1c4a33,0 6px 0 #1c4a33,6px 8px 0 #0f2a1d,inset 0 0 0 3px #7fd29c;animation:$-p 1.6s steps(1) infinite}
& b:active{transform:translate(0,4px)}
& u{display:inline-block;width:10px;height:18px;margin-left:8px;background:#e8ffe0;animation:$-k 1s steps(1) infinite}
@keyframes $-p{0%,60%{transform:none}70%,85%{transform:translateY(4px)}100%{transform:none}}
@keyframes $-k{50%{opacity:0}}`);
    add(K, 'pr-flip', 'Flip label', 170, 62, 'Two-sided button. The label flips like a card to reveal the second word, then flips back. 3s loop.',
        '<b><span>Continue</span><span class="n">Let\'s go</span></b>',
        `& b{${PB};background:var(--ink);color:#fff;box-shadow:0 7px 0 #000;perspective:300px;overflow:hidden}
& span{position:absolute;backface-visibility:hidden;animation:$-a 3s ease-in-out infinite}
& .n{color:#f1bf4b;animation-name:$-b}
@keyframes $-a{0%,35%{transform:rotateX(0)}50%,85%{transform:rotateX(-180deg)}100%{transform:rotateX(0)}}
@keyframes $-b{0%,35%{transform:rotateX(180deg)}50%,85%{transform:rotateX(0)}100%{transform:rotateX(180deg)}}`);

    FAMS.forEach(f => f.sections.forEach(s => s.ids.forEach(i => { const it = ITEMS.find(x => x.id === i); if (!it) throw new Error('missing ' + i); (it as any).fam = f.id; if (i !== f.id) (it as any).hid = true; })));
    if (ITEMS.length - before !== 30) throw new Error('variants ' + (ITEMS.length - before));
}
