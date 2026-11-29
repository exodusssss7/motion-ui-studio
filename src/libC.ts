import type { Add } from './types';

const S = (p: string, sw = 2, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const HOME = S('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>');
const SEARCH = S('<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>');
const HEART = S('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>');
const USER = S('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>');

export function libC(add: Add) {
    /* ---------------- NAVIGATION ---------------- */
    const tabKf = [0, 1, 2, 3].map(i => {
        const s0 = i * 25;
        const act = 'color:#fff;transform:translateY(-4px)';
        const off = 'color:#9b8d74;transform:translateY(0)';
        const head = i === 0 ? `0%,22%{${act}}` : `0%,${s0 - 1}%{${off}}${s0 + 4}%{transform:translateY(-6px)}${s0 + 8}%,${s0 + 22}%{${act}}`;
        const tail = i === 3 ? '' : `${s0 + 25}%,100%{${off}}`;
        return `@keyframes $-i${i}{${head}${tail}}`;
    }).join('\n');
    add('navigation', 'tabbar', 'Blob tab bar', 300, 70, 'Bottom tab bar with an orange blob that glides to each tab with a spring while the active icon lifts. 8s loop.',
        `<div class="b"><i></i>${[HOME, SEARCH, HEART, USER].map((s, i) => `<div class="t t${i}">${s}</div>`).join('')}</div>`,
        `& .b{position:absolute;inset:4px 0 0;border-radius:28px;background:var(--ink);display:grid;grid-template-columns:repeat(4,1fr);align-items:center;justify-items:center;padding:0 6px;box-shadow:0 14px 26px -12px rgba(42,33,24,.6)}
& .b i{position:absolute;left:6px;top:9px;width:calc((100% - 12px)/4);height:44px;display:grid;place-items:center}
& .b i::before{content:"";width:48px;height:48px;border-radius:50%;background:var(--acc);animation:$-s 8s cubic-bezier(.5,1.5,.5,1) infinite;position:relative}
& .t{position:relative;z-index:1}
& .t0{animation:$-i0 8s infinite}& .t1{animation:$-i1 8s infinite}& .t2{animation:$-i2 8s infinite}& .t3{animation:$-i3 8s infinite}
@keyframes $-s{0%,22%{transform:translateX(0)}25%,47%{transform:translateX(72px)}50%,72%{transform:translateX(144px)}75%,97%{transform:translateX(216px)}100%{transform:translateX(0)}}
${tabKf}`);

    add('navigation', 'dock', 'Magnify dock', 290, 96, 'macOS-style dock. A wave of magnification rolls across five app icons. 3s loop.',
        '<div class="d">' + ['#e5663a', '#7d9a68', '#6ea4c8', '#f1bf4b', '#8b5e83'].map((c, i) => `<i style="background:${c};animation-delay:${i * 0.18}s"><b style="border-radius:${[50, 6, 50, 6, 50][i]}%"></b></i>`).join('') + '</div>',
        `& .d{position:absolute;left:0;right:0;bottom:0;height:62px;border-radius:24px;background:rgba(230,217,189,.8);border:1px solid var(--sand);display:flex;justify-content:center;align-items:flex-end;gap:12px;padding:0 14px 9px}
& .d i{width:42px;height:42px;border-radius:12px;transform-origin:50% 100%;animation:$-w 3s ease-in-out infinite;display:grid;place-items:center;box-shadow:0 4px 8px -2px rgba(42,33,24,.3)}
& .d b{width:16px;height:16px;background:rgba(255,255,255,.85)}
@keyframes $-w{0%,40%,100%{transform:translateY(0) scale(1)}15%{transform:translateY(-8px) scale(1.4)}}`);

    add('navigation', 'underline', 'Stretch underline', 270, 48, 'Three tabs with an underline that stretches like elastic as it moves between them. 6s loop.',
        '<div class="t"><span class="a0">Home</span><span class="a1">Explore</span><span class="a2">Saved</span><i></i></div>',
        `& .t{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);border-bottom:2px solid var(--sand)}
& span{display:grid;place-items:center;font-weight:700;font-size:15px;color:#9b8d74;padding-bottom:4px}
& .a0{animation:$-a0 6s infinite}& .a1{animation:$-a1 6s infinite}& .a2{animation:$-a2 6s infinite}
& i{position:absolute;left:0;bottom:-2px;width:30px;height:4px;border-radius:2px;background:var(--acc);transform-origin:0 50%;animation:$-u 6s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-u{0%,22%{transform:translateX(30px) scaleX(1)}30%{transform:translateX(30px) scaleX(4)}36%,55%{transform:translateX(120px) scaleX(1)}63%{transform:translateX(120px) scaleX(4)}70%,88%{transform:translateX(210px) scaleX(1)}95%{transform:translateX(30px) scaleX(8)}100%{transform:translateX(30px) scaleX(1)}}
@keyframes $-a0{0%,25%{color:var(--ink)}33%,92%{color:#9b8d74}100%{color:var(--ink)}}
@keyframes $-a1{0%,28%{color:#9b8d74}36%,60%{color:var(--ink)}68%,100%{color:#9b8d74}}
@keyframes $-a2{0%,62%{color:#9b8d74}70%,90%{color:var(--ink)}98%,100%{color:#9b8d74}}`);

    add('navigation', 'burger', 'Menu morph', 56, 56, 'Hamburger icon morphs into a close cross and back, with a soft round backdrop. 3s loop.',
        '<div class="c"><i></i><i></i><i></i></div>',
        `& .c{position:absolute;inset:4px;border-radius:50%;background:var(--ink)}
& i{position:absolute;left:14px;width:20px;height:2.5px;border-radius:2px;background:#fff}
& i:nth-child(1){top:16px;animation:$-a 3s cubic-bezier(.65,0,.35,1) infinite}
& i:nth-child(2){top:23px;animation:$-b 3s cubic-bezier(.65,0,.35,1) infinite}
& i:nth-child(3){top:30px;animation:$-c 3s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-a{0%,20%{transform:translateY(0) rotate(0)}40%,70%{transform:translateY(7px) rotate(45deg)}90%,100%{transform:translateY(0) rotate(0)}}
@keyframes $-b{0%,20%{transform:scaleX(1);opacity:1}40%,70%{transform:scaleX(0);opacity:0}90%,100%{transform:scaleX(1);opacity:1}}
@keyframes $-c{0%,20%{transform:translateY(0) rotate(0)}40%,70%{transform:translateY(-7px) rotate(-45deg)}90%,100%{transform:translateY(0) rotate(0)}}`);

    add('navigation', 'pager', 'Pager dots', 120, 28, 'Page indicator. A long orange pill squeezes and slides from dot to dot. 5s loop.',
        '<div class="d"><s></s><s></s><s></s><s></s></div><i></i>',
        `& .d{position:absolute;left:10px;top:10px;display:flex;gap:10px}
& s{width:8px;height:8px;border-radius:50%;background:var(--sand)}
& i{position:absolute;left:10px;top:10px;width:8px;height:8px;border-radius:4px;background:var(--acc);transform-origin:0 50%;animation:$-p 5s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-p{0%,15%{transform:translateX(0) scaleX(1)}22%{transform:translateX(0) scaleX(4.5)}30%,40%{transform:translateX(18px) scaleX(1)}47%{transform:translateX(18px) scaleX(4.5)}55%,65%{transform:translateX(36px) scaleX(1)}72%{transform:translateX(36px) scaleX(4.5)}80%,90%{transform:translateX(54px) scaleX(1)}96%{transform:translateX(0) scaleX(7.5)}100%{transform:translateX(0) scaleX(1)}}`);

    /* ---------------- INPUTS ---------------- */
    add('inputs', 'field', 'Floating label field', 250, 64, 'Text field: label floats up, border lights, an email types itself with a blinking caret. 6s loop.',
        '<div class="f"><label>Email</label><div class="t"><span>hello@motion.ui</span><u></u></div></div>',
        `& .f{position:absolute;inset:0;border-radius:16px;border:2px solid var(--sand);background:#fff;animation:$-b 6s infinite}
& label{position:absolute;left:16px;top:20px;font-size:15px;font-weight:600;color:#9b8d74;transform-origin:0 0;animation:$-l 6s cubic-bezier(.3,1,.5,1) infinite}
& .t{position:absolute;left:16px;top:28px;font:600 15px/24px ui-monospace,Menlo,Consolas,monospace;height:24px;white-space:nowrap}
& .t span{display:block;clip-path:inset(0 100% 0 0);animation:$-t 6s infinite}
& .t u{position:absolute;left:0;top:3px;width:2px;height:18px;background:var(--acc);animation:$-c 6s infinite,$-k .9s step-end infinite}
@keyframes $-b{0%,6%{border-color:var(--sand)}12%,88%{border-color:var(--acc)}96%,100%{border-color:var(--sand)}}
@keyframes $-l{0%,6%{transform:translateY(0) scale(1);color:#9b8d74}14%,88%{transform:translateY(-14px) scale(.78);color:var(--acc)}96%,100%{transform:translateY(0) scale(1);color:#9b8d74}}
@keyframes $-t{0%,22%{clip-path:inset(0 100% 0 0);animation-timing-function:steps(15,end)}55%,80%{clip-path:inset(0 0 0 0)}90%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes $-c{0%,22%{transform:translateX(0);animation-timing-function:steps(15,end)}55%,80%{transform:translateX(15ch)}90%,100%{transform:translateX(0)}}
@keyframes $-k{50%{opacity:0}}`);

    add('inputs', 'search', 'Expanding search', 250, 52, 'Round search button that stretches into a full search bar, types a query, then collapses. 6s loop.',
        '<div class="b"></div><span>Search designs</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>',
        `& .b{position:absolute;inset:0;border-radius:26px;background:var(--ink);animation:$-b 6s cubic-bezier(.65,0,.35,1) infinite}
& span{position:absolute;left:22px;top:0;height:52px;display:flex;align-items:center;color:#d9c9a8;font-weight:600;font-size:15px;opacity:0;animation:$-t 6s infinite}
& svg{position:absolute;right:15px;top:15px;color:#fff}
@keyframes $-b{0%,12%{clip-path:inset(0 0 0 198px round 26px)}30%,76%{clip-path:inset(0 0 0 0 round 26px)}94%,100%{clip-path:inset(0 0 0 198px round 26px)}}
@keyframes $-t{0%,28%{opacity:0;transform:translateX(12px)}38%,72%{opacity:1;transform:translateX(0)}80%,100%{opacity:0}}`);

    const otpKf = [0, 1, 2, 3].map(i => `@keyframes $-o${i}{0%,${10 + i * 14}%{transform:scale(0);opacity:0}${14 + i * 14}%{transform:scale(1.35);opacity:1}${18 + i * 14}%,86%{transform:scale(1);opacity:1}92%,100%{transform:scale(0);opacity:0}}
@keyframes $-x${i}{0%,${8 + i * 14}%{border-color:var(--sand)}${12 + i * 14}%,${(i < 3 ? 22 + i * 14 : 90)}%{border-color:var(--acc)}${(i < 3 ? 24 + i * 14 : 96)}%,100%{border-color:var(--sand)}}`).join('\n');
    add('inputs', 'otp', 'OTP boxes', 240, 56, 'Four code boxes. Each lights up in turn and its digit pops in. 5s loop.',
        [0, 1, 2, 3].map(i => `<div class="x x${i}"><b>${[4, 8, 2, 7][i]}</b></div>`).join(''),
        `&{display:flex;gap:10px}
& .x{width:51px;height:56px;border-radius:14px;border:2px solid var(--sand);background:#fff;display:grid;place-items:center;font-size:24px;font-weight:800}
& .x0{animation:$-x0 5s infinite}& .x1{animation:$-x1 5s infinite}& .x2{animation:$-x2 5s infinite}& .x3{animation:$-x3 5s infinite}
& .x0 b{animation:$-o0 5s infinite}& .x1 b{animation:$-o1 5s infinite}& .x2 b{animation:$-o2 5s infinite}& .x3 b{animation:$-o3 5s infinite}
${otpKf}`);

    const chk = [0, 1, 2].map(i => `@keyframes $-c${i}{0%,${6 + i * 20}%{background:#fff;border-color:var(--sand)}${12 + i * 20}%{transform:scale(1.2)}${16 + i * 20}%,90%{background:var(--sage);border-color:var(--sage);transform:scale(1)}100%{background:#fff;border-color:var(--sand)}}
@keyframes $-p${i}{0%,${8 + i * 20}%{stroke-dashoffset:1}${18 + i * 20}%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes $-s${i}{0%,${10 + i * 20}%{transform:scaleX(0)}${22 + i * 20}%,90%{transform:scaleX(1)}100%{transform:scaleX(0)}}`).join('\n');
    add('inputs', 'checklist', 'Task checklist', 210, 120, 'Checklist where each box fills green, its tick draws and the label gets struck through. 6s loop.',
        ['Design screen', 'Add motion', 'Ship it'].map((t, i) => `<div class="r r${i}"><s><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></s><span>${t}<i></i></span></div>`).join(''),
        `&{display:flex;flex-direction:column;gap:12px;padding:6px 4px}
& .r{display:flex;align-items:center;gap:12px;font-weight:600;font-size:16px}
& s{width:26px;height:26px;border-radius:8px;border:2px solid var(--sand);background:#fff;display:grid;place-items:center}
& path{stroke-dasharray:1;stroke-dashoffset:1}
& span{position:relative}
& span i{position:absolute;left:0;right:0;top:50%;height:2px;background:var(--ink);transform-origin:0 50%;transform:scaleX(0)}
& .r0 s{animation:$-c0 6s infinite}& .r1 s{animation:$-c1 6s infinite}& .r2 s{animation:$-c2 6s infinite}
& .r0 path{animation:$-p0 6s infinite}& .r1 path{animation:$-p1 6s infinite}& .r2 path{animation:$-p2 6s infinite}
& .r0 i{animation:$-s0 6s infinite}& .r1 i{animation:$-s1 6s infinite}& .r2 i{animation:$-s2 6s infinite}
${chk}`);

    const star = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="currentColor"/></svg>';
    const stKf = [0, 1, 2, 3, 4].map(i => `@keyframes $-r${i}{0%,${8 + i * 12}%{color:var(--sand);transform:scale(1) rotate(0)}${14 + i * 12}%{color:var(--sun);transform:scale(1.5) rotate(-18deg)}${20 + i * 12}%,88%{color:var(--sun);transform:scale(1) rotate(0)}96%,100%{color:var(--sand);transform:scale(1)}}`).join('\n');
    add('inputs', 'stars', 'Star rating', 190, 40, 'Five stars fill with gold one after another, each popping and twisting as it lands. 4s loop.',
        [0, 1, 2, 3, 4].map(i => `<div class="s s${i}">${star}</div>`).join(''),
        `&{display:flex;gap:4px;align-items:center;justify-content:center}
& .s{display:grid;place-items:center;color:var(--sand)}
& .s0{animation:$-r0 4s infinite}& .s1{animation:$-r1 4s infinite}& .s2{animation:$-r2 4s infinite}& .s3{animation:$-r3 4s infinite}& .s4{animation:$-r4 4s infinite}
${stKf}`);

    /* ---------------- FEEDBACK ---------------- */
    const pts = [0, 1, 2, 3, 4, 5].map(i => `<s style="--a:${i * 60}deg"><i style="background:${i % 2 ? '#f1bf4b' : '#e5663a'}"></i></s>`).join('');
    add('feedback', 'heart', 'Heart burst', 90, 90, 'Like button. The heart pops with overshoot, a ring expands and six sparks fly outward. 2.4s loop.',
        `<div class="rg"></div>${pts}<svg viewBox="0 0 24 24" width="44" height="44"><path d="M12 20.5s-7.5-4.6-7.5-10.6a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 6-7.5 10.6-7.5 10.6z" fill="#e5663a"/></svg>`,
        `& svg{position:absolute;left:23px;top:23px;animation:$-h 2.4s cubic-bezier(.3,1.5,.5,1) infinite}
& .rg{position:absolute;left:25px;top:25px;width:40px;height:40px;border-radius:50%;border:3px solid var(--acc);opacity:0;animation:$-g 2.4s ease-out infinite}
& s{position:absolute;left:44px;top:44px;width:2px;height:2px;transform:rotate(var(--a))}
& s i{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;opacity:0;animation:$-s 2.4s ease-out infinite}
@keyframes $-h{0%,10%{transform:scale(.6);filter:grayscale(1) opacity(.5)}25%{transform:scale(1.3);filter:none}35%,90%{transform:scale(1);filter:none}100%{transform:scale(.6);filter:grayscale(1) opacity(.5)}}
@keyframes $-g{0%,15%{transform:scale(.5);opacity:0}20%{opacity:.8}50%,100%{transform:scale(1.9);opacity:0}}
@keyframes $-s{0%,18%{transform:translateY(0) scale(.4);opacity:0}25%{opacity:1}55%,100%{transform:translateY(-36px) scale(1);opacity:0}}`);

    add('feedback', 'success', 'Success check', 90, 90, 'Circle draws around, fills green, then the check mark strokes itself in with a pop. 3s loop.',
        '<svg viewBox="0 0 90 90" width="90" height="90"><circle class="c" cx="45" cy="45" r="34" pathLength="1"/><circle class="f" cx="45" cy="45" r="34"/><path d="M30 46l11 11 20-23" pathLength="1"/></svg>',
        `& svg{animation:$-p 3s infinite}
& .c{fill:none;stroke:var(--sage);stroke-width:5;stroke-linecap:round;stroke-dasharray:1;transform:rotate(-90deg);transform-origin:45px 45px;animation:$-c 3s ease-in-out infinite}
& .f{fill:var(--sage);transform-origin:45px 45px;animation:$-f 3s ease-out infinite}
& path{fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;animation:$-k 3s ease-out infinite}
@keyframes $-c{0%{stroke-dashoffset:1}35%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes $-f{0%,30%{transform:scale(0)}45%,90%{transform:scale(1)}100%{transform:scale(0)}}
@keyframes $-k{0%,42%{stroke-dashoffset:1}58%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes $-p{0%,40%{transform:scale(1)}48%{transform:scale(1.12)}56%,100%{transform:scale(1)}}`);

    add('feedback', 'bell', 'Ringing bell', 72, 72, 'Notification bell swings with damped oscillation and a red badge pops in. 3s loop.',
        '<svg viewBox="0 0 24 24" width="48" height="48"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z" fill="#2a2118"/><path d="M10 21a2 2 0 0 0 4 0z" fill="#2a2118"/></svg><u></u>',
        `& svg{position:absolute;left:12px;top:10px;transform-origin:50% 12%;animation:$-s 3s ease-in-out infinite}
& u{position:absolute;right:14px;top:10px;width:16px;height:16px;border-radius:50%;background:var(--acc);border:3px solid #fff;animation:$-b 3s infinite}
@keyframes $-s{0%,8%{transform:rotate(0)}12%{transform:rotate(22deg)}18%{transform:rotate(-18deg)}24%{transform:rotate(14deg)}30%{transform:rotate(-10deg)}36%{transform:rotate(6deg)}42%{transform:rotate(-3deg)}48%,100%{transform:rotate(0)}}
@keyframes $-b{0%,10%{transform:scale(0)}18%{transform:scale(1.4)}26%,85%{transform:scale(1)}95%,100%{transform:scale(0)}}`);

    add('feedback', 'download', 'Download drop', 80, 80, 'Arrow drops into a tray while a progress line fills, then turns into a check. 3s loop.',
        '<div class="t"></div><div class="l"><i></i></div><svg class="a" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2a2118" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6 10l6 6 6-6"/></svg><svg class="k" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#7d9a68" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
        `& .t{position:absolute;left:14px;right:14px;bottom:14px;height:22px;border:3px solid var(--ink);border-top:0;border-radius:0 0 10px 10px}
& .l{position:absolute;left:20px;right:20px;bottom:22px;height:4px;border-radius:2px;background:var(--sand);overflow:hidden}
& .l i{display:block;height:100%;background:var(--acc);transform-origin:0 50%;animation:$-p 3s linear infinite}
& .a{position:absolute;left:25px;top:10px;animation:$-a 3s ease-in infinite}
& .k{position:absolute;left:23px;top:14px;animation:$-k 3s infinite}
@keyframes $-a{0%{transform:translateY(-14px);opacity:0}15%{opacity:1}55%{transform:translateY(14px);opacity:1}65%,100%{transform:translateY(14px);opacity:0}}
@keyframes $-p{0%,10%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
@keyframes $-k{0%,62%{transform:scale(0)}72%{transform:scale(1.3)}80%,92%{transform:scale(1)}100%{transform:scale(0)}}`);

    const conf = Array.from({ length: 14 }, (_, i) => {
        const col = ['#e5663a', '#f1bf4b', '#7d9a68', '#6ea4c8', '#8b5e83'][i % 5];
        const a = Math.round(i * 360 / 14 + (i % 2 ? 8 : 0));
        const d = 34 + (i % 3) * 14;
        return `<s style="--a:${a}deg;--d:${d}px"><i style="background:${col};animation-delay:${(i % 4) * 0.03}s;${i % 3 === 0 ? 'border-radius:50%' : ''}"></i></s>`;
    }).join('');
    add('feedback', 'confetti', 'Confetti pop', 130, 120, 'Colourful confetti bursts outward from the centre, tumbles and fades. 2.6s loop.',
        conf,
        `& s{position:absolute;left:65px;top:62px;width:1px;height:1px;transform:rotate(var(--a))}
& s i{position:absolute;left:-4px;top:-3px;width:8px;height:6px;border-radius:1.5px;opacity:0;animation:$-c 2.6s cubic-bezier(.1,.7,.3,1) infinite}
@keyframes $-c{0%,6%{transform:translateY(0) rotate(0) scale(.3);opacity:0}10%{opacity:1}55%{transform:translateY(calc(var(--d) * -1)) rotate(260deg) scale(1);opacity:1}100%{transform:translateY(calc(var(--d) * -1 + 22px)) rotate(420deg) scale(.8);opacity:0}}`);

    add('feedback', 'shake', 'Error shake', 210, 56, 'Input rejects a wrong code: the field shakes sideways, turns red and an error icon pops in. 3s loop.',
        '<div class="f"><span>Wrong code</span><u><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg></u></div>',
        `& .f{position:absolute;inset:0;border-radius:16px;border:2px solid var(--sand);background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-weight:700;font-size:16px;animation:$-s 3s infinite}
& u{width:26px;height:26px;border-radius:50%;background:#d6452b;display:grid;place-items:center;animation:$-i 3s infinite}
@keyframes $-s{0%,25%{transform:translateX(0);border-color:var(--sand);color:var(--ink)}28%{transform:translateX(-10px)}32%{transform:translateX(9px)}36%{transform:translateX(-7px)}40%{transform:translateX(5px)}44%{transform:translateX(-2px)}48%,80%{transform:translateX(0);border-color:#d6452b;color:#d6452b}92%,100%{border-color:var(--sand);color:var(--ink)}}
@keyframes $-i{0%,26%{transform:scale(0)}34%{transform:scale(1.3)}42%,80%{transform:scale(1)}90%,100%{transform:scale(0)}}`);
}
