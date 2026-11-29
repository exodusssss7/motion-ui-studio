import type { Add } from './types';

export function libB(add: Add) {
    /* ---------------- PROGRESS ---------------- */
    add('progress', 'pring', 'Ring counter', 100, 100, 'Circular progress ring that draws itself while a centre counter runs 0 to 100%. 4s loop.',
        '<svg viewBox="0 0 100 100" width="100" height="100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="a" cx="50" cy="50" r="42" pathLength="100"/></svg><b></b>',
        `@property --$-n{syntax:'<integer>';initial-value:0;inherits:true}
& svg{position:absolute;inset:0;transform:rotate(-90deg)}
& circle{fill:none;stroke-width:9}
& .bg{stroke:var(--sand)}
& .a{stroke:var(--acc);stroke-linecap:round;stroke-dasharray:100;animation:$-a 4s cubic-bezier(.45,0,.2,1) infinite}
& b{position:absolute;inset:0;display:grid;place-items:center;font-size:22px;font-weight:800;animation:$-n 4s cubic-bezier(.45,0,.2,1) infinite}
& b::after{counter-reset:n var(--$-n);content:counter(n) "%"}
@keyframes $-a{0%{stroke-dashoffset:100}70%,100%{stroke-dashoffset:0}}
@keyframes $-n{0%{--$-n:0}70%,100%{--$-n:100}}`);

    add('progress', 'stripe', 'Candy bar', 220, 28, 'Rounded progress bar with moving diagonal stripes that fills and resets. 3.5s loop.',
        '<div class="t"><div class="f"><i></i></div></div>',
        `& .t{position:absolute;inset:0;border-radius:14px;background:var(--sand);overflow:hidden}
& .f{position:absolute;inset:0;clip-path:inset(0 100% 0 0 round 14px);background:var(--acc);overflow:hidden;animation:$-c 3.5s cubic-bezier(.45,0,.2,1) infinite}
& i{position:absolute;top:0;bottom:0;left:0;width:calc(100% + 56px);background:repeating-linear-gradient(45deg,rgba(255,255,255,.28) 0 14px,transparent 14px 28px);animation:$-s 1s linear infinite}
@keyframes $-s{to{transform:translateX(-39.6px)}}
@keyframes $-c{0%{clip-path:inset(0 100% 0 0 round 14px)}75%,90%{clip-path:inset(0 0 0 0 round 14px)}100%{clip-path:inset(0 0 0 100% round 14px)}}`);

    add('progress', 'battery', 'Charging battery', 120, 56, 'Battery outline whose four cells light up one by one while a bolt flashes. 3s loop.',
        '<div class="b"><div class="c"></div></div><s></s><svg viewBox="0 0 24 24" width="22" height="22"><path d="M13 2L5 14h6l-1 8 8-12h-6z" fill="#fff"/></svg>',
        `& .b{position:absolute;left:4px;top:4px;width:100px;height:48px;border:3px solid var(--ink);border-radius:13px;padding:4px}
& s{position:absolute;left:106px;top:19px;width:8px;height:18px;border-radius:0 4px 4px 0;background:var(--ink)}
& .c{width:100%;height:100%;border-radius:6px;background:repeating-linear-gradient(90deg,var(--sage) 0 20px,transparent 20px 24px);clip-path:inset(0 100% 0 0);animation:$-f 3s steps(4,end) infinite}
& svg{position:absolute;left:41px;top:17px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4));animation:$-b 1.5s ease-in-out infinite}
@keyframes $-f{0%{clip-path:inset(0 100% 0 0)}85%,100%{clip-path:inset(0 0 0 0)}}
@keyframes $-b{0%,100%{opacity:.35;transform:scale(.9)}50%{opacity:1;transform:scale(1.1)}}`);

    const steps = [0, 1, 2, 3].map(i => `@keyframes $-n${i}{0%,${8 + i * 22}%{background:#fff;border-color:var(--sand);color:transparent;transform:scale(1)}${14 + i * 22}%{transform:scale(1.25)}${20 + i * 22}%,92%{background:var(--sage);border-color:var(--sage);color:#fff;transform:scale(1)}100%{background:#fff;border-color:var(--sand);color:transparent}}`).join('\n');
    add('progress', 'pstep', 'Step tracker', 230, 52, 'Four-step tracker. The connecting line draws and each node pops and turns green with a check. 5s loop.',
        '<div class="l"><i></i></div>' + [0, 1, 2, 3].map(i => `<div class="n n${i}" style="left:${i * 66}px"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`).join(''),
        `& .l{position:absolute;left:14px;top:25px;width:198px;height:4px;border-radius:2px;background:var(--sand)}
& .l i{position:absolute;inset:0;border-radius:2px;background:var(--sage);transform-origin:0 50%;animation:$-l 5s linear infinite}
& .n{position:absolute;top:12px;width:28px;height:28px;border-radius:50%;border:3px solid var(--sand);background:#fff;display:grid;place-items:center}
& .n0{animation:$-n0 5s infinite}& .n1{animation:$-n1 5s infinite}& .n2{animation:$-n2 5s infinite}& .n3{animation:$-n3 5s infinite}
@keyframes $-l{0%,10%{transform:scaleX(0)}28%,32%{transform:scaleX(.333)}50%,54%{transform:scaleX(.667)}72%,92%{transform:scaleX(1)}100%{transform:scaleX(1)}}
${steps}`);

    add('progress', 'wave', 'Water fill', 100, 100, 'Circle that fills with rolling water while the percentage rises. 5s loop.',
        '<div class="c"><div class="lv"><i></i><i class="b"></i></div></div><b></b>',
        `@property --$-n{syntax:'<integer>';initial-value:0;inherits:true}
& .c{position:absolute;inset:4px;border-radius:50%;border:3px solid var(--ink);overflow:hidden;background:#fff}
& .lv{position:absolute;left:-40px;right:-40px;top:0;height:140px;animation:$-r 5s cubic-bezier(.45,0,.2,1) infinite}
& .lv i{position:absolute;left:0;top:0;width:180px;height:180px;margin-left:-20px;border-radius:42%;background:var(--sky);opacity:.55;animation:$-w 4s linear infinite}
& .lv .b{opacity:.9;animation-duration:6s;animation-direction:reverse}
& b{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;font-weight:800;animation:$-n 5s cubic-bezier(.45,0,.2,1) infinite}
& b::after{counter-reset:n var(--$-n);content:counter(n) "%"}
@keyframes $-w{to{transform:rotate(360deg)}}
@keyframes $-r{0%{transform:translateY(90px)}75%,100%{transform:translateY(-40px)}}
@keyframes $-n{0%{--$-n:0}75%,100%{--$-n:100}}`);

    /* ---------------- CARDS ---------------- */
    add('cards', 'toast', 'Toast notification', 260, 84, 'Notification card drops in from the top, holds while its timer bar drains, then slides away. 5s loop.',
        '<div class="k"><div class="i"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="t"><b>Payment received</b><span>$48.00 from Maya</span></div><u></u></div>',
        `& {overflow:hidden}
& .k{position:absolute;left:6px;right:6px;top:10px;height:62px;border-radius:18px;background:#fff;border:1px solid #ece3d0;box-shadow:0 10px 24px -10px rgba(42,33,24,.35);display:flex;align-items:center;gap:12px;padding:0 14px;overflow:hidden;animation:$-k 5s cubic-bezier(.3,1.2,.5,1) infinite}
& .i{width:34px;height:34px;border-radius:50%;background:var(--sage);display:grid;place-items:center;flex:none}
& .t{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#7a6b55}
& .t b{font-size:14px;color:var(--ink)}
& u{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--acc);transform-origin:0 50%;animation:$-u 5s linear infinite}
@keyframes $-k{0%{transform:translateY(-90px)}12%,78%{transform:translateY(0)}92%,100%{transform:translateY(-90px)}}
@keyframes $-u{0%,12%{transform:scaleX(1)}78%,100%{transform:scaleX(0)}}`);

    add('cards', 'music', 'Now playing', 270, 112, 'Dark player card: a vinyl disc spins, equaliser bars dance and the progress line advances. Continuous loops.',
        '<div class="d"><i></i></div><div class="t"><b>Late Bloom</b><span>Sunday Static</span><div class="p"><s></s></div></div><div class="e"><i></i><i></i><i></i><i></i></div>',
        `& {background:var(--ink);border-radius:24px;color:#fff;overflow:hidden}
& .d{position:absolute;left:14px;top:14px;width:84px;height:84px;border-radius:50%;background:conic-gradient(from 30deg,#3a2f25,#6b5a46,#3a2f25,#8a735a,#3a2f25);animation:$-r 5s linear infinite;box-shadow:0 8px 18px rgba(0,0,0,.4)}
& .d::before{content:"";position:absolute;inset:6px;border-radius:50%;border:1px solid rgba(255,255,255,.12);box-shadow:0 0 0 8px rgba(0,0,0,.2)}
& .d i{position:absolute;inset:30px;border-radius:50%;background:var(--acc)}
& .d i::after{content:"";position:absolute;inset:8px;border-radius:50%;background:var(--ink)}
& .t{position:absolute;left:112px;right:14px;top:22px;display:flex;flex-direction:column;gap:4px}
& .t b{font-size:16px}
& .t span{font-size:12px;color:#b9a98a}
& .p{margin-top:12px;height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}
& .p s{display:block;height:100%;background:var(--sun);transform-origin:0 50%;animation:$-p 8s linear infinite}
& .e{position:absolute;right:16px;top:20px;display:flex;gap:3px;align-items:flex-end;height:14px}
& .e i{width:3px;height:14px;border-radius:2px;background:var(--acc);transform-origin:50% 100%;animation:$-e .8s ease-in-out infinite}
& .e i:nth-child(2){animation-delay:-.2s}& .e i:nth-child(3){animation-delay:-.4s}& .e i:nth-child(4){animation-delay:-.6s}
@keyframes $-r{to{transform:rotate(360deg)}}
@keyframes $-p{from{transform:scaleX(.05)}to{transform:scaleX(1)}}
@keyframes $-e{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}`);

    add('cards', 'weather', 'Weather card', 200, 132, 'Sky gradient card: sun rotates its rays, a cloud drifts across, temperature sits steady. Continuous loops.',
        '<div class="s"><i></i></div><div class="c"></div><div class="c c2"></div><b>24°</b><span>Clear and warm</span>',
        `& {border-radius:26px;overflow:hidden;background:linear-gradient(160deg,#7fb6dc,#c9e0ee)}
& .s{position:absolute;right:20px;top:18px;width:52px;height:52px;border-radius:50%;background:#f7cf55;box-shadow:0 0 0 8px rgba(247,207,85,.3),0 0 30px rgba(247,207,85,.7)}
& .s i{position:absolute;inset:-14px;border-radius:50%;background:repeating-conic-gradient(rgba(247,207,85,.9) 0 6deg,transparent 6deg 30deg);-webkit-mask:radial-gradient(circle,transparent 29px,#000 30px,#000 38px,transparent 39px);mask:radial-gradient(circle,transparent 29px,#000 30px,#000 38px,transparent 39px);animation:$-r 12s linear infinite}
& .c{position:absolute;left:0;top:44px;width:70px;height:24px;border-radius:12px;background:#fff;opacity:.95;animation:$-d 9s linear infinite}
& .c::before{content:"";position:absolute;left:12px;top:-12px;width:30px;height:30px;border-radius:50%;background:#fff}
& .c2{top:70px;transform:scale(.7);opacity:.7;animation-duration:14s;animation-delay:-5s}
& b{position:absolute;left:18px;bottom:30px;font-size:38px;font-weight:800;color:#fff;letter-spacing:-.03em}
& span{position:absolute;left:20px;bottom:12px;font-size:12px;font-weight:600;color:rgba(255,255,255,.9)}
@keyframes $-r{to{transform:rotate(360deg)}}
@keyframes $-d{from{transform:translateX(-90px)}to{transform:translateX(220px)}}
& .c2{animation-name:$-d2}
@keyframes $-d2{from{transform:translateX(-90px) scale(.7)}to{transform:translateX(220px) scale(.7)}}`);

    add('cards', 'stats', 'Growth stats', 220, 150, 'Revenue card whose bars grow in sequence and a green trend chip pulses. 4s loop.',
        '<div class="h"><span>Revenue</span><em>+12.4%</em></div><b>$12,480</b><div class="g"><i style="height:38%"></i><i style="height:55%"></i><i style="height:44%"></i><i style="height:72%"></i><i style="height:60%"></i><i style="height:90%" class="a"></i></div>',
        `& {background:#fff;border:1px solid #ece3d0;border-radius:22px;box-shadow:0 14px 28px -16px rgba(42,33,24,.4)}
& .h{position:absolute;left:16px;right:16px;top:14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#7a6b55}
& em{font-style:normal;background:#dfead6;color:#4c6b3f;padding:3px 8px;border-radius:99px;animation:$-p 2s ease-in-out infinite}
& b{position:absolute;left:16px;top:34px;font-size:26px;font-weight:800;letter-spacing:-.02em}
& .g{position:absolute;left:16px;right:16px;bottom:14px;height:68px;display:flex;align-items:flex-end;gap:8px}
& .g i{flex:1;border-radius:6px;background:var(--sand);transform-origin:50% 100%;animation:$-g 4s cubic-bezier(.3,1.3,.5,1) infinite}
& .g i.a{background:var(--acc)}
& .g i:nth-child(2){animation-delay:.08s}& .g i:nth-child(3){animation-delay:.16s}& .g i:nth-child(4){animation-delay:.24s}& .g i:nth-child(5){animation-delay:.32s}& .g i:nth-child(6){animation-delay:.4s}
@keyframes $-g{0%{transform:scaleY(0)}25%,85%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes $-p{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}`);

    add('cards', 'story', 'Story ring', 130, 130, 'Avatar with a rotating gradient story ring and a pulsing live badge. Continuous loops.',
        '<div class="r"></div><div class="a">A</div><u>LIVE</u>',
        `& .r{position:absolute;inset:6px;border-radius:50%;background:conic-gradient(var(--acc),var(--sun),var(--plum),var(--acc));animation:$-r 3s linear infinite}
& .a{position:absolute;inset:14px;border-radius:50%;background:var(--sage);border:5px solid #fff;display:grid;place-items:center;color:#fff;font-size:38px;font-weight:800}
& u{position:absolute;left:50%;bottom:0;margin-left:-22px;width:44px;height:20px;border-radius:10px;background:var(--acc);color:#fff;border:3px solid #fff;font-size:10px;font-weight:800;text-decoration:none;display:grid;place-items:center;animation:$-b 1.4s ease-in-out infinite}
@keyframes $-r{to{transform:rotate(360deg)}}
@keyframes $-b{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}`);

    add('cards', 'pay', 'Floating card', 240, 156, 'Payment card hovers and tilts in 3D while a light shimmer sweeps across its face. 5s loop.',
        '<div class="w"><div class="c"><i class="g"></i><s></s><b>•••• 4821</b><span>MAYA R.</span><u></u></div></div>',
        `& .w{position:absolute;inset:0;perspective:600px}
& .c{position:absolute;left:10px;top:8px;width:220px;height:136px;border-radius:20px;background:linear-gradient(135deg,#2a2118,#5a4632);color:#fff;overflow:hidden;box-shadow:0 22px 30px -14px rgba(42,33,24,.6);animation:$-f 5s ease-in-out infinite}
& s{position:absolute;left:18px;top:20px;width:34px;height:26px;border-radius:6px;background:linear-gradient(135deg,#f1bf4b,#c58e1c)}
& b{position:absolute;left:18px;bottom:36px;font-size:17px;letter-spacing:.14em;font-weight:600}
& span{position:absolute;left:18px;bottom:16px;font-size:11px;letter-spacing:.1em;color:#d9c9a8}
& u{position:absolute;right:18px;bottom:14px;width:34px;height:22px;background:radial-gradient(circle at 12px 11px,var(--acc) 11px,transparent 12px),radial-gradient(circle at 22px 11px,rgba(241,191,75,.9) 11px,transparent 12px)}
& .g{position:absolute;top:-20px;bottom:-20px;left:0;width:60px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-80px) skewX(-18deg);animation:$-s 5s ease-in-out infinite}
@keyframes $-f{0%,100%{transform:translateY(0) rotateX(8deg) rotateY(-12deg)}50%{transform:translateY(-8px) rotateX(-4deg) rotateY(10deg)}}
@keyframes $-s{0%,45%{transform:translateX(-80px) skewX(-18deg)}80%,100%{transform:translateX(280px) skewX(-18deg)}}`);
}
