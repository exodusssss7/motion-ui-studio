import type { Add } from './types';
import { ITEMS } from './library';

/* Round 10: modern live animations. Every item loops on its own (round 11: all react to taps or pointer). */
const n = (k: number, f: (i: number) => string) => Array.from({ length: k }, (_, i) => f(i)).join('');
const HRT = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/></svg>';

export function libM(add: Add) {
    const before = ITEMS.length;
    const C = 'modern';

    add(C, 'mm-aurora', 'Aurora mesh', 260, 140, 'Soft colour blobs drift and blend.',
        `<i class="a"></i><i class="b"></i><i class="c"></i>`,
        `&{overflow:hidden;border-radius:20px;background:#15121f}
& i{position:absolute;width:120px;height:120px;border-radius:50%;filter:blur(30px);opacity:.9}
& .a{background:#7c5cff;left:-10px;top:-20px;animation:$-a 7s ease-in-out infinite}
& .b{background:#ff5c8a;right:-10px;top:30px;animation:$-b 9s ease-in-out infinite}
& .c{background:#2fd3c0;left:70px;bottom:-50px;animation:$-c 8s ease-in-out infinite}
@keyframes $-a{50%{transform:translate(120px,40px) scale(1.2)}}
@keyframes $-b{50%{transform:translate(-120px,-20px) scale(.8)}}
@keyframes $-c{50%{transform:translate(70px,-60px) scale(1.3)}}`);

    add(C, 'mm-gtext', 'Gradient text', 260, 56, 'Colour flows through the letters.',
        `<b>Motion UI</b>`,
        `& b{position:absolute;inset:0;display:grid;place-items:center;font-size:40px;font-weight:900;letter-spacing:-1px;background:linear-gradient(90deg,#ff5c8a,#f1bf4b,#2fd3c0,#7c5cff,#ff5c8a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:$-f 4s linear infinite}
@keyframes $-f{to{background-position:-300% 0}}`);

    add(C, 'mm-orbs', 'Glass orbs', 240, 140, 'Frosted orbs float over a gradient.',
        `<i class="o1"></i><i class="o2"></i><i class="o3"></i>`,
        `&{overflow:hidden;border-radius:20px;background:linear-gradient(135deg,#ff8a5c,#7c5cff)}
& i{position:absolute;border-radius:50%;background:rgba(255,255,255,.25);border:1.5px solid rgba(255,255,255,.55);backdrop-filter:blur(6px);box-shadow:inset 0 0 18px rgba(255,255,255,.35)}
& .o1{width:70px;height:70px;left:24px;top:40px;animation:$-1 5s ease-in-out infinite}
& .o2{width:46px;height:46px;left:120px;top:20px;animation:$-1 4s ease-in-out -1s infinite reverse}
& .o3{width:90px;height:90px;right:14px;top:56px;animation:$-1 6s ease-in-out -2s infinite}
@keyframes $-1{50%{transform:translateY(-22px) translateX(12px)}}`);

    add(C, 'mm-spot', 'Spotlight card', 240, 120, 'A light sweeps across a dark card. Move over it and the light follows.',
        `<span>Spotlight</span><u data-spot></u>`,
        `&{border-radius:20px;background:#1b1712;overflow:hidden;color:#fff;touch-action:none}
& span{position:absolute;inset:0;display:grid;place-items:center;font-size:24px;font-weight:800;z-index:1;pointer-events:none}
& u{position:absolute;inset:0;background:radial-gradient(circle 70px at 0 50%,rgba(255,220,150,.55),transparent 70%);animation:$-s 3.6s ease-in-out infinite alternate}
&.pt u{animation:none;transform:none;background:radial-gradient(circle 80px at var(--mx) var(--my),rgba(255,220,150,.7),transparent 70%)}
@keyframes $-s{to{transform:translateX(170px)}}`);

    add(C, 'mm-glowedge', 'Glow border', 220, 110, 'A bright arc runs round the edge.',
        `<div><span>Pro</span></div>`,
        `@property --$-a{syntax:'<angle>';initial-value:0deg;inherits:false}
& div{position:absolute;inset:0;border-radius:22px;padding:3px;background:conic-gradient(from var(--$-a),transparent 0 70%,#f1bf4b,#ff5c8a,#7c5cff 100%);animation:$-r 3s linear infinite}
& span{display:grid;place-items:center;width:100%;height:100%;border-radius:19px;background:#15121f;color:#fff;font-size:28px;font-weight:800}
@keyframes $-r{to{--$-a:360deg}}`);

    add(C, 'mm-blob', 'Morph blob', 150, 150, 'A soft shape that keeps changing form.',
        `<i></i>`,
        `& i{position:absolute;inset:10px;background:linear-gradient(135deg,#ff5c8a,#f1bf4b);animation:$-m 6s ease-in-out infinite,$-t 12s linear infinite;box-shadow:0 18px 30px -12px rgba(255,92,138,.6)}
@keyframes $-m{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%}}
@keyframes $-t{to{transform:rotate(360deg)}}`);

    add(C, 'mm-type', 'Type and erase', 240, 48, 'Text types out, then clears.',
        `<b>Hello, world</b>`,
        `& b{position:absolute;left:8px;top:6px;height:36px;display:block;overflow:hidden;white-space:nowrap;font:700 24px ui-monospace,Menlo,monospace;border-right:3px solid #e5663a;width:0;animation:$-t 5s steps(12) infinite,$-c .6s step-end infinite}
@keyframes $-t{0%{width:0}45%,60%{width:12ch}90%,100%{width:0}}
@keyframes $-c{50%{border-color:transparent}}`);

    add(C, 'mm-radar', 'Radar pulse', 150, 150, 'Rings spread out from a centre dot.',
        `<i></i><i></i><i></i><b></b>`,
        `& i{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:2px solid #2fd3c0;opacity:0;animation:$-p 3s ease-out infinite}
& i:nth-child(2){animation-delay:1s}& i:nth-child(3){animation-delay:2s}
& b{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#2fd3c0;box-shadow:0 0 16px #2fd3c0}
@keyframes $-p{0%{transform:scale(1);opacity:.9}100%{transform:scale(7);opacity:0}}`);

    add(C, 'mm-wave', 'Wave bars', 200, 80, 'Bars rise and fall in a ripple.',
        n(14, i => `<i style="--i:${i}"></i>`),
        `&{display:flex;align-items:center;gap:5px;justify-content:center}
& i{width:7px;height:14px;border-radius:4px;background:linear-gradient(#7c5cff,#ff5c8a);animation:$-w 1.4s ease-in-out calc(var(--i)*.09s) infinite}
@keyframes $-w{50%{height:70px}}`);

    add(C, 'mm-count', 'Number count', 200, 60, 'A number counts up, then restarts.',
        `<b></b>`,
        `@property --$-n{syntax:'<integer>';initial-value:0;inherits:false}
& b{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;font-weight:900;font-variant-numeric:tabular-nums;counter-reset:n var(--$-n);animation:$-c 4s ease-out infinite}
& b::after{content:counter(n)}
@keyframes $-c{0%{--$-n:0}70%,100%{--$-n:2480}}`);

    add(C, 'mm-dots', 'Dot wave grid', 200, 110, 'A wave of light crosses a dot grid.',
        n(40, i => `<i style="--d:${(i % 10) + Math.floor(i / 10)}"></i>`),
        `&{display:grid;grid-template-columns:repeat(10,1fr);align-content:center;justify-items:center;gap:10px;padding:0 6px}
& i{width:10px;height:10px;border-radius:50%;background:#2a2118;opacity:.2;animation:$-d 2.4s ease-in-out calc(var(--d)*.1s) infinite}
@keyframes $-d{50%{opacity:1;transform:scale(1.6);background:#e5663a}}`);

    add(C, 'mm-glitch', 'Glitch text', 200, 56, 'Text splits into colour layers.',
        `<b data-t="GLITCH">GLITCH</b>`,
        `& b{position:absolute;inset:0;display:grid;place-items:center;font-size:40px;font-weight:900;letter-spacing:2px;color:#2a2118}
& b::before,& b::after{content:attr(data-t);position:absolute;inset:0;display:grid;place-items:center}
& b::before{color:#ff2d6f;animation:$-g1 2.2s steps(1) infinite;mix-blend-mode:multiply}
& b::after{color:#18b6d9;animation:$-g2 2.2s steps(1) infinite;mix-blend-mode:multiply}
@keyframes $-g1{0%,80%,100%{transform:none;clip-path:inset(0)}82%{transform:translate(-4px,1px);clip-path:inset(10% 0 55% 0)}88%{transform:translate(3px,-1px);clip-path:inset(60% 0 5% 0)}94%{transform:translate(-2px,0);clip-path:inset(30% 0 40% 0)}}
@keyframes $-g2{0%,80%,100%{transform:none;clip-path:inset(0)}84%{transform:translate(4px,-1px);clip-path:inset(50% 0 10% 0)}90%{transform:translate(-3px,1px);clip-path:inset(5% 0 70% 0)}96%{transform:translate(2px,0);clip-path:inset(40% 0 30% 0)}}`);

    add(C, 'mm-ring', 'Gradient spinner', 100, 100, 'A fading ring turns smoothly.',
        `<i></i>`,
        `& i{position:absolute;inset:8px;border-radius:50%;background:conic-gradient(from 0deg,transparent,#7c5cff 90%,#ff5c8a);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 10px),#000 calc(100% - 9px));mask:radial-gradient(farthest-side,transparent calc(100% - 10px),#000 calc(100% - 9px));animation:$-r 1.1s linear infinite}
@keyframes $-r{to{transform:rotate(360deg)}}`);

    add(C, 'mm-float', 'Floating card', 180, 130, 'A card hovers and tilts in 3D.',
        `<div><b></b><u></u><u></u></div>`,
        `&{perspective:600px}
& div{position:absolute;inset:10px 10px 22px;border-radius:16px;background:#fff;border:2px solid #2a2118;padding:14px;display:flex;flex-direction:column;gap:8px;animation:$-f 4.5s ease-in-out infinite;box-shadow:0 20px 20px -14px rgba(42,33,24,.55)}
& b{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#f1bf4b,#e5663a)}
& u{height:8px;border-radius:4px;background:#e6d9bd}& u+u{width:60%}
@keyframes $-f{0%,100%{transform:translateY(0) rotateX(8deg) rotateY(-14deg)}50%{transform:translateY(-12px) rotateX(-6deg) rotateY(14deg)}}`);

    add(C, 'mm-confetti', 'Confetti burst', 200, 130, 'Pieces burst out and fall, on repeat.',
        n(16, i => { const a = (i / 16) * Math.PI * 2, r = 46 + (i % 3) * 14; return `<i style="--x:${Math.round(Math.cos(a) * r)}px;--y:${Math.round(Math.sin(a) * r - 10)}px;--c:${['#ff5c8a', '#f1bf4b', '#2fd3c0', '#7c5cff'][i % 4]};--r:${i * 47}deg"></i>`; }),
        `& i{position:absolute;left:96px;top:60px;width:8px;height:12px;border-radius:2px;background:var(--c);opacity:0;animation:$-b 2.4s cubic-bezier(.2,.8,.3,1) infinite}
@keyframes $-b{0%{opacity:1;transform:translate(0,0) rotate(0)}45%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--x)*1.2),calc(var(--y) + 50px)) rotate(calc(var(--r)*2))}}`);

    add(C, 'mm-grid', 'Neon grid', 240, 120, 'A retro grid glides toward you.',
        `<i></i><b></b>`,
        `&{overflow:hidden;border-radius:20px;background:linear-gradient(#1a0f3a,#5a1f7a 60%,#ff5c8a)}
& b{position:absolute;left:70px;top:14px;width:100px;height:50px;border-radius:50px 50px 0 0;background:linear-gradient(#f1bf4b,#ff5c8a)}
& i{position:absolute;left:-60%;right:-60%;top:62px;bottom:-60px;background-color:#1a0f3a;background-image:linear-gradient(#ff5cd6 2px,transparent 2px),linear-gradient(90deg,#ff5cd6 2px,transparent 2px);background-size:36px 36px;transform:perspective(160px) rotateX(60deg);transform-origin:50% 0;animation:$-g 1s linear infinite}
@keyframes $-g{to{background-position:0 36px}}`);

    add(C, 'mm-marq', 'Chip marquee', 260, 48, 'Chips glide past with faded edges.',
        `<div>${n(2, () => ['Design', 'Motion', 'Build', 'Ship', 'Play'].map(t => `<span>${t}</span>`).join(''))}</div>`,
        `&{overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
& div{position:absolute;left:0;top:8px;display:flex;gap:8px;width:max-content;animation:$-m 9s linear infinite}
& span{height:32px;padding:0 16px;display:grid;place-items:center;border-radius:16px;background:#2a2118;color:#fff;font-size:14px;font-weight:700}
& span:nth-child(even){background:#e5663a}
@keyframes $-m{to{transform:translateX(-50%)}}`);

    add(C, 'mm-like', 'Like burst', 120, 100, 'A heart pops with rings. Tap to like or unlike.',
        `<i></i><b data-tg="up2">${HRT}</b>`,
        `& i{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:3px solid #ff5c8a;opacity:0;pointer-events:none}
& b{position:absolute;inset:0;display:grid;place-items:center;color:#ff5c8a;cursor:pointer;-webkit-tap-highlight-color:transparent}
&:not(.on) i{animation:$-r 2s ease-out infinite}&:not(.on) b{animation:$-h 2s cubic-bezier(.3,1.8,.5,1) infinite}
&.on i{animation:$-r2 .7s ease-out}&.on b{animation:$-h2 .6s cubic-bezier(.3,1.8,.5,1)}
@keyframes $-h{0%,10%{transform:scale(.7);color:#cbbd9f}25%{transform:scale(1.3);color:#ff5c8a}40%,90%{transform:scale(1);color:#ff5c8a}100%{transform:scale(.7);color:#cbbd9f}}
@keyframes $-r{0%,10%{transform:scale(.5);opacity:0}15%{opacity:1}50%,100%{transform:scale(2);opacity:0}}
@keyframes $-h2{0%{transform:scale(.6)}50%{transform:scale(1.4)}100%{transform:scale(1)}}
@keyframes $-r2{0%{transform:scale(.5);opacity:1}100%{transform:scale(2.4);opacity:0}}`);

    /* Round 11: tap reactions. A full-cover tap layer toggles .on; each item reacts (speed, colour or replay). */
    const R: Record<string, string> = {
        'mm-aurora': `&.on i{animation-duration:2s}&.on{background:#2a1230}`,
        'mm-gtext': `& b{transition:letter-spacing .3s}&.on b{animation-duration:.9s;letter-spacing:3px}`,
        'mm-orbs': `&.on{background:linear-gradient(135deg,#2fd3c0,#ff5c8a)}&.on i{animation-duration:1.3s}`,
        'mm-glowedge': `&.on div{animation-duration:.7s}`,
        'mm-blob': `&.on i{animation:$-m 1.5s ease-in-out infinite,$-t 3s linear infinite;background:linear-gradient(135deg,#7c5cff,#2fd3c0)}`,
        'mm-type': `&.on b{animation:$-t 2s steps(12) infinite,$-c .3s step-end infinite;border-color:#7c5cff}`,
        'mm-radar': `&.on i{animation-duration:1.2s;border-color:#ff5c8a}&.on i:nth-child(2){animation-delay:.4s}&.on i:nth-child(3){animation-delay:.8s}&.on b{background:#ff5c8a;box-shadow:0 0 16px #ff5c8a}`,
        'mm-wave': `&.on i{animation-duration:.5s;background:linear-gradient(#2fd3c0,#7c5cff)}`,
        'mm-count': `&.on b{animation-name:$-c2;color:#e5663a}@keyframes $-c2{0%{--$-n:0}70%,100%{--$-n:2480}}`,
        'mm-dots': `&.on i{animation-name:$-d2;animation-duration:1s}@keyframes $-d2{50%{opacity:1;transform:scale(1.6);background:#7c5cff}}`,
        'mm-glitch': `&.on b::before,&.on b::after{animation-duration:.5s}`,
        'mm-ring': `&.on i{animation-duration:.35s}`,
        'mm-confetti': `&.on i{animation-name:$-b2}@keyframes $-b2{0%{opacity:1;transform:translate(0,0) rotate(0)}45%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--x)*1.2),calc(var(--y) + 50px)) rotate(calc(var(--r)*2))}}`,
        'mm-grid': `&.on i{animation-duration:.35s}`,
        'mm-marq': `&.on div{animation-duration:2.5s}`,
    };
    const TAP = `& s{position:absolute;inset:0;z-index:5;cursor:pointer;-webkit-tap-highlight-color:transparent}`;
    for (const it of ITEMS.slice(before)) {
        const x = R[it.id];
        if (!x) continue;
        it.html += '<s data-tg="up2"></s>';
        it.css += '\n' + (TAP + x).replace(/&/g, '.u-' + it.id).replace(/\$/g, it.id);
    }
    /* Floating card tilts with the pointer */
    const fl = ITEMS.find(i => i.id === 'mm-float')!;
    fl.html += '<s data-tilt></s>';
    fl.css += '\n' + `& s{position:absolute;inset:0;z-index:5}&:hover div,&:active div{animation:none;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .12s}`.replace(/&/g, '.u-mm-float');

    for (const it of ITEMS.slice(before)) (it as any).real = true;
    if (ITEMS.length - before !== 18) throw new Error('new items ' + (ITEMS.length - before));
}
