import type { Add } from './types';

export function libD(add: Add) {
    /* ---------------- TEXT & BACKGROUND ---------------- */
    add('text', 'shimmer', 'Gradient shimmer', 230, 48, 'Large headline filled with a gradient whose highlight keeps sliding through the letters. 3s loop.',
        '<b>Motion UI</b>',
        `& b{display:block;font-size:40px;font-weight:900;letter-spacing:-.03em;line-height:48px;background:linear-gradient(100deg,#2a2118 30%,#e5663a 45%,#f1bf4b 50%,#e5663a 55%,#2a2118 70%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:$-s 3s linear infinite}
@keyframes $-s{from{background-position:100% 0}to{background-position:0 0}}`);

    add('text', 'typewriter', 'Typewriter', 270, 44, 'Monospace line types itself out letter by letter with a caret, holds, then deletes. 6s loop.',
        '<div class="t"><span>Design in motion.</span><u></u></div>',
        `& .t{position:absolute;left:4px;top:8px;height:28px;font:700 22px/28px ui-monospace,Menlo,Consolas,monospace;white-space:nowrap}
& span{display:block;clip-path:inset(0 100% 0 0);animation:$-t 6s infinite}
& u{position:absolute;left:0;top:3px;width:3px;height:22px;background:var(--acc);animation:$-c 6s infinite,$-k .9s step-end infinite}
@keyframes $-t{0%{clip-path:inset(0 100% 0 0);animation-timing-function:steps(17,end)}38%,60%{clip-path:inset(0 0 0 0);animation-timing-function:steps(17,end)}90%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes $-c{0%{transform:translateX(0);animation-timing-function:steps(17,end)}38%,60%{transform:translateX(17ch);animation-timing-function:steps(17,end)}90%,100%{transform:translateX(0)}}
@keyframes $-k{50%{opacity:0}}`);

    add('text', 'roller', 'Word roller', 240, 56, 'Headline where the last word rolls vertically through Fast, Smooth, Bold like a slot reel. 6s loop.',
        '<div class="l"><span>Build</span><div class="w"><div class="r"><i>fast</i><i>smooth</i><i>bold</i><i>fast</i></div></div></div>',
        `& .l{position:absolute;inset:0;display:flex;align-items:center;gap:10px;font-size:34px;font-weight:900;letter-spacing:-.03em}
& .w{height:44px;overflow:hidden;position:relative}
& .r{animation:$-r 6s cubic-bezier(.7,0,.2,1) infinite}
& i{display:block;height:44px;line-height:44px;font-style:normal;color:var(--acc)}
@keyframes $-r{0%,25%{transform:translateY(0)}33%,58%{transform:translateY(-44px)}66%,91%{transform:translateY(-88px)}100%{transform:translateY(-132px)}}`);

    add('text', 'wavy', 'Wavy letters', 250, 56, 'Each letter hops in a travelling wave, like a bouncing marquee. 1.6s loop.',
        'MOTION'.split('').map((c, i) => `<i style="animation-delay:${i * 0.1}s">${c}</i>`).join(''),
        `&{display:flex;justify-content:center;align-items:center;gap:2px;font-size:40px;font-weight:900;letter-spacing:-.02em}
& i{font-style:normal;display:block;animation:$-w 1.6s ease-in-out infinite}
& i:nth-child(odd){color:var(--acc)}
@keyframes $-w{0%,50%,100%{transform:translateY(0) scale(1)}25%{transform:translateY(-12px) scale(1.12)}}`);

    add('text', 'marquee', 'Ticker tape', 270, 44, 'Infinite scrolling ticker with faded edges and star separators. 8s loop.',
        '<div class="m"><div class="t">' + [0, 1].map(() => '<span>DESIGN</span><s></s><span>MOTION</span><s></s><span>SHIP</span><s></s>').join('') + '</div></div>',
        `& .m{position:absolute;inset:0;overflow:hidden;border-radius:12px;background:var(--ink);-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
& .t{position:absolute;left:0;top:0;height:44px;display:flex;align-items:center;gap:18px;padding-left:18px;color:#fff;font-weight:800;font-size:16px;letter-spacing:.14em;white-space:nowrap;animation:$-m 8s linear infinite}
& s{width:10px;height:10px;background:var(--acc);transform:rotate(45deg);flex:none}
@keyframes $-m{to{transform:translateX(-50%)}}`);

    add('text', 'aurora', 'Aurora backdrop', 240, 140, 'Soft aurora background: three huge blurred colour blobs drift and breathe behind a title. Continuous loops.',
        '<i class="a"></i><i class="b"></i><i class="c"></i><b>Aurora</b>',
        `& {border-radius:24px;overflow:hidden;background:#1d1712}
& i{position:absolute;border-radius:50%;width:170px;height:170px}
& .a{left:-40px;top:-30px;background:radial-gradient(circle,rgba(229,102,58,.95),transparent 68%);animation:$-a 8s ease-in-out infinite alternate}
& .b{right:-50px;top:10px;background:radial-gradient(circle,rgba(110,164,200,.9),transparent 68%);animation:$-b 10s ease-in-out infinite alternate}
& .c{left:30px;bottom:-80px;background:radial-gradient(circle,rgba(241,191,75,.85),transparent 68%);animation:$-c 9s ease-in-out infinite alternate}
& b{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:34px;font-weight:900;letter-spacing:-.02em;mix-blend-mode:soft-light}
@keyframes $-a{to{transform:translate(90px,50px) scale(1.2)}}
@keyframes $-b{to{transform:translate(-90px,40px) scale(.85)}}
@keyframes $-c{to{transform:translate(110px,-40px) scale(1.3)}}`);

    /* ---------------- CHARTS ---------------- */
    add('charts', 'line', 'Line chart draw', 240, 120, 'Smooth line chart draws itself, the area fades in below it and a dot rides the line. 4s loop.',
        '<svg viewBox="0 0 240 120" width="240" height="120"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5663a" stop-opacity=".35"/><stop offset="1" stop-color="#e5663a" stop-opacity="0"/></linearGradient></defs><path class="g" d="M10 100H230M10 70H230M10 40H230"/><path class="ar" d="M10 90 C40 90 50 40 80 50 S120 100 150 60 S200 20 230 30 V110 H10Z" fill="url(#lg)"/><path class="ln" d="M10 90 C40 90 50 40 80 50 S120 100 150 60 S200 20 230 30" pathLength="1"/></svg><i></i>',
        `& .g{stroke:var(--sand);stroke-width:1;stroke-dasharray:3 4;fill:none}
& .ln{fill:none;stroke:var(--acc);stroke-width:3.5;stroke-linecap:round;stroke-dasharray:1;animation:$-l 4s cubic-bezier(.45,0,.3,1) infinite}
& .ar{animation:$-a 4s ease-out infinite}
& i{position:absolute;left:0;top:0;width:12px;height:12px;margin:-6px;border-radius:50%;background:#fff;border:3px solid var(--acc);offset-path:path("M10 90 C40 90 50 40 80 50 S120 100 150 60 S200 20 230 30");animation:$-d 4s cubic-bezier(.45,0,.3,1) infinite}
@keyframes $-l{0%{stroke-dashoffset:1}65%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes $-a{0%,30%{opacity:0}65%,90%{opacity:1}100%{opacity:0}}
@keyframes $-d{0%{offset-distance:0%;opacity:1}65%,90%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}`);

    add('charts', 'donut', 'Donut sweep', 120, 120, 'Three-segment donut whose arcs sweep in one after another, with a centre value. 4s loop.',
        '<svg viewBox="0 0 120 120" width="120" height="120"><circle class="b" cx="60" cy="60" r="44"/><circle class="s s1" cx="60" cy="60" r="44" pathLength="100"/><circle class="s s2" cx="60" cy="60" r="44" pathLength="100"/><circle class="s s3" cx="60" cy="60" r="44" pathLength="100"/></svg><b>72%</b>',
        `& svg{transform:rotate(-90deg)}
& circle{fill:none;stroke-width:14}
& .b{stroke:var(--sand);opacity:.5}
& .s{stroke-dasharray:0 100}
& .s1{stroke:var(--acc);animation:$-1 4s cubic-bezier(.4,0,.2,1) infinite}
& .s2{stroke:var(--sun);transform:rotate(162deg);transform-origin:60px 60px;animation:$-2 4s cubic-bezier(.4,0,.2,1) infinite}
& .s3{stroke:var(--sage);transform:rotate(270deg);transform-origin:60px 60px;animation:$-3 4s cubic-bezier(.4,0,.2,1) infinite}
& b{position:absolute;inset:0;display:grid;place-items:center;font-size:24px;font-weight:900;animation:$-t 4s infinite}
@keyframes $-1{0%{stroke-dasharray:0 100}25%,90%{stroke-dasharray:44 100}100%{stroke-dasharray:0 100}}
@keyframes $-2{0%,20%{stroke-dasharray:0 100}45%,90%{stroke-dasharray:26 100}100%{stroke-dasharray:0 100}}
@keyframes $-3{0%,40%{stroke-dasharray:0 100}65%,90%{stroke-dasharray:24 100}100%{stroke-dasharray:0 100}}
@keyframes $-t{0%,20%{opacity:0;transform:scale(.7)}40%,90%{opacity:1;transform:scale(1)}100%{opacity:0}}`);

    add('charts', 'bars', 'Bar race', 220, 120, 'Seven rounded bars spring up in a wave from the baseline and settle. 3.5s loop.',
        '<div class="g">' + [40, 62, 48, 80, 58, 92, 70].map((h, i) => `<i class="${i === 5 ? 'a' : ''}" style="height:${h}%;animation-delay:${i * 0.08}s"></i>`).join('') + '</div><u></u>',
        `& .g{position:absolute;left:8px;right:8px;top:6px;bottom:12px;display:flex;align-items:flex-end;gap:9px}
& .g i{flex:1;border-radius:8px 8px 4px 4px;background:var(--sand);transform-origin:50% 100%;animation:$-g 3.5s cubic-bezier(.3,1.4,.5,1) infinite}
& .g i.a{background:var(--acc)}
& u{position:absolute;left:4px;right:4px;bottom:8px;height:2px;border-radius:1px;background:var(--ink)}
@keyframes $-g{0%{transform:scaleY(0)}28%,82%{transform:scaleY(1)}100%{transform:scaleY(0)}}`);

    add('charts', 'ecg', 'Heartbeat line', 220, 80, 'ECG-style line where a bright pulse of light travels along a heartbeat trace. 2s loop.',
        '<svg viewBox="0 0 220 80" width="220" height="80"><path class="b" d="M0 40H40l8-22 12 46 10-34 7 10H120l8-22 12 46 10-34 7 10H220" pathLength="100"/><path class="l" d="M0 40H40l8-22 12 46 10-34 7 10H120l8-22 12 46 10-34 7 10H220" pathLength="100"/></svg>',
        `& path{fill:none;stroke-linecap:round;stroke-linejoin:round}
& .b{stroke:var(--sand);stroke-width:3}
& .l{stroke:var(--acc);stroke-width:4;stroke-dasharray:18 82;animation:$-l 2s linear infinite;filter:drop-shadow(0 0 4px rgba(229,102,58,.7))}
@keyframes $-l{from{stroke-dashoffset:18}to{stroke-dashoffset:-82}}`);

    /* ---------------- SURFACES ---------------- */
    add('surfaces', 'sheet', 'Bottom sheet', 220, 220, 'Phone screen dims and a bottom sheet springs up with a handle and three list rows that slide in, then it closes. 5s loop.',
        '<div class="d"></div><div class="s"><i class="h"></i><b>Share to</b><p><s></s>Messages</p><p><s></s>Mail</p><p><s></s>Copy link</p></div>',
        `& {border-radius:20px;overflow:hidden;background:#fff;border:1px solid #ece3d0}
& .d{position:absolute;inset:0;background:rgba(42,33,24,.45);animation:$-d 5s infinite}
& .s{position:absolute;left:0;right:0;bottom:0;height:150px;border-radius:22px 22px 0 0;background:#fff;box-shadow:0 -10px 30px rgba(42,33,24,.2);padding:10px 16px;animation:$-s 5s cubic-bezier(.3,1.1,.5,1) infinite}
& .h{display:block;width:40px;height:4px;border-radius:2px;background:var(--sand);margin:0 auto 10px}
& b{font-size:15px;display:block;margin-bottom:6px}
& p{display:flex;align-items:center;gap:10px;font-weight:600;font-size:14px;height:30px;animation:$-r 5s infinite}
& p:nth-of-type(2){animation-delay:.08s}& p:nth-of-type(3){animation-delay:.16s}
& s{width:22px;height:22px;border-radius:7px;background:var(--acc)}
& p:nth-of-type(2) s{background:var(--sky)}& p:nth-of-type(3) s{background:var(--sage)}
@keyframes $-d{0%,8%{opacity:0}20%,76%{opacity:1}90%,100%{opacity:0}}
@keyframes $-s{0%,8%{transform:translateY(160px)}24%,74%{transform:translateY(0)}90%,100%{transform:translateY(160px)}}
@keyframes $-r{0%,18%{opacity:0;transform:translateY(10px)}30%,74%{opacity:1;transform:none}86%,100%{opacity:0}}`);

    const fab = [0, 1, 2].map(i => {
        const ang = [200, 250, 300][i] * Math.PI / 180, r = 72;
        const x = Math.round(Math.cos(ang) * r), y = Math.round(Math.sin(ang) * r);
        return `@keyframes $-m${i}{0%,12%{transform:translate(0,0) scale(0);opacity:0}28%{transform:translate(${Math.round(x * 1.15)}px,${Math.round(y * 1.15)}px) scale(1.1);opacity:1}34%,70%{transform:translate(${x}px,${y}px) scale(1);opacity:1}86%,100%{transform:translate(0,0) scale(0);opacity:0}}`;
    }).join('\n');
    add('surfaces', 'fab', 'Speed dial', 190, 150, 'Floating action button. It rotates into a cross while three mini buttons fan out in an arc with spring, then fold back. 4s loop.',
        '<i class="m m0"></i><i class="m m1"></i><i class="m m2"></i><div class="f"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></div>',
        `& .f{position:absolute;right:16px;bottom:16px;width:58px;height:58px;border-radius:50%;background:var(--ink);display:grid;place-items:center;box-shadow:0 10px 20px -6px rgba(42,33,24,.6);animation:$-f 4s cubic-bezier(.4,1.4,.5,1) infinite}
& .m{position:absolute;right:26px;bottom:26px;width:38px;height:38px;border-radius:50%;background:var(--acc);box-shadow:0 6px 12px -4px rgba(42,33,24,.4)}
& .m1{background:var(--sage)}& .m2{background:var(--sky)}
& .m0{animation:$-m0 4s infinite}& .m1{animation:$-m1 4s infinite}& .m2{animation:$-m2 4s infinite}
@keyframes $-f{0%,12%{transform:rotate(0)}30%,70%{transform:rotate(135deg)}86%,100%{transform:rotate(0)}}
${fab}`);

    add('surfaces', 'menu', 'Dropdown menu', 180, 190, 'Popup menu scales open from its button corner and its items cascade in one by one, then closes. 5s loop.',
        '<div class="b">Options</div><div class="p"><p>Edit</p><p>Duplicate</p><p>Share</p><p class="r">Delete</p></div>',
        `& .b{position:absolute;right:0;top:0;height:38px;padding:0 16px;border-radius:19px;background:var(--ink);color:#fff;display:flex;align-items:center;font-weight:700;font-size:14px}
& .p{position:absolute;right:0;top:46px;width:156px;border-radius:18px;background:#fff;border:1px solid #ece3d0;box-shadow:0 18px 30px -12px rgba(42,33,24,.4);padding:6px;transform-origin:100% 0;animation:$-p 5s cubic-bezier(.3,1.3,.5,1) infinite}
& p{height:34px;border-radius:10px;display:flex;align-items:center;padding:0 12px;font-weight:600;font-size:14px;animation:$-i 5s infinite}
& p:nth-child(2){animation-delay:.05s}& p:nth-child(3){animation-delay:.1s}& p:nth-child(4){animation-delay:.15s}
& .r{color:#d6452b}
@keyframes $-p{0%,10%{transform:scale(.4);opacity:0}22%,76%{transform:scale(1);opacity:1}88%,100%{transform:scale(.4);opacity:0}}
@keyframes $-i{0%,14%{opacity:0;transform:translateX(-10px)}28%,76%{opacity:1;transform:none}88%,100%{opacity:0}}`);

    add('surfaces', 'tooltip', 'Pop tooltip', 200, 110, 'Info button with a speech-bubble tooltip that pops up with overshoot and floats gently. 3.6s loop.',
        '<div class="b"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M12 11v6M12 7v.5"/></svg></div><div class="t">Tap to see details<i></i></div>',
        `& .b{position:absolute;left:84px;bottom:6px;width:32px;height:32px;border-radius:50%;background:var(--ink);display:grid;place-items:center}
& .t{position:absolute;left:30px;bottom:48px;width:140px;height:40px;border-radius:12px;background:var(--acc);color:#fff;font-weight:700;font-size:13px;display:grid;place-items:center;transform-origin:50% 100%;animation:$-t 3.6s cubic-bezier(.3,1.6,.5,1) infinite}
& .t i{position:absolute;left:50%;bottom:-5px;width:12px;height:12px;margin-left:-6px;background:var(--acc);transform:rotate(45deg);border-radius:2px}
@keyframes $-t{0%,10%{transform:scale(0) translateY(10px);opacity:0}25%{transform:scale(1) translateY(0);opacity:1}55%{transform:scale(1) translateY(-4px)}75%{transform:scale(1) translateY(0);opacity:1}90%,100%{transform:scale(.6) translateY(8px);opacity:0}}`);
}
