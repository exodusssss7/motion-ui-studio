import type { Add } from './types';

const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function libA(add: Add) {
    /* ---------------- BUTTONS ---------------- */
    add('buttons', 'liquid', 'Liquid fill', 180, 56, 'Dark pill. An orange circle swells from the bottom-left corner, floods the button, then drains. 3s loop.',
        '<div class="b"><i></i><span>Get started</span></div>',
        `& .b{position:absolute;inset:0;border-radius:28px;background:var(--ink);overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px}
& i{position:absolute;left:-30px;bottom:-60px;width:120px;height:120px;border-radius:50%;background:var(--acc);animation:$-f 3s cubic-bezier(.65,0,.35,1) infinite}
& span{position:relative}
@keyframes $-f{0%,15%{transform:scale(0)}55%,75%{transform:scale(3.4)}100%{transform:scale(0)}}`);

    add('buttons', 'shine', 'Gloss sweep', 170, 54, 'Orange glossy button with a diagonal highlight that sweeps across every 2.6s.',
        '<div class="b"><span>Upgrade now</span><i></i></div>',
        `& .b{position:absolute;inset:0;border-radius:16px;background:linear-gradient(180deg,#ee7a4f,#d95a2c);box-shadow:0 8px 20px -6px rgba(217,90,44,.6),inset 0 1px 0 rgba(255,255,255,.35);overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:700;font-size:16px}
& i{position:absolute;top:-10px;bottom:-10px;left:0;width:46px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:translateX(-80px) skewX(-20deg);animation:$-s 2.6s ease-in-out infinite}
@keyframes $-s{0%,30%{transform:translateX(-80px) skewX(-20deg)}70%,100%{transform:translateX(220px) skewX(-20deg)}}`);

    add('buttons', 'pulse', 'Sonar play', 96, 96, 'Round play button that emits two staggered sonar rings. 2s loop.',
        '<div class="r"></div><div class="r d"></div><div class="c"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></div>',
        `& .r{position:absolute;inset:18px;border-radius:50%;background:var(--acc);opacity:0;animation:$-r 2s ease-out infinite}
& .d{animation-delay:1s}
& .c{position:absolute;inset:18px;border-radius:50%;background:var(--acc);display:grid;place-items:center;box-shadow:0 8px 18px -6px rgba(229,102,58,.7)}
@keyframes $-r{0%{transform:scale(1);opacity:.45}100%{transform:scale(1.9);opacity:0}}`);

    add('buttons', 'arrow', 'Arrow swap', 176, 54, 'Outlined pill. The arrow slides out to the right while a fresh one slides in from the left. 2.4s loop.',
        `<div class="b"><span>Continue</span><div class="a">${ARROW}${ARROW}</div></div>`,
        `& .b{position:absolute;inset:0;border-radius:27px;background:var(--cream);border:1.5px solid var(--ink);display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 22px;font-weight:600;font-size:16px}
& .a{width:36px;height:36px;border-radius:50%;background:var(--ink);overflow:hidden;position:relative;color:#fff}
& .a svg{position:absolute;left:9px;top:9px}
& .a svg:first-child{animation:$-o 2.4s cubic-bezier(.65,0,.35,1) infinite}
& .a svg:last-child{animation:$-i 2.4s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-o{0%,20%{transform:translateX(0)}50%,100%{transform:translateX(30px)}}
@keyframes $-i{0%,20%{transform:translateX(-30px)}50%,100%{transform:translateX(0)}}`);

    add('buttons', 'ripple', 'Tap ripple', 170, 54, 'Green button. A touch dot lands, then a ripple expands from the contact point. 2.4s loop.',
        '<div class="b"><i></i><u></u><span>Tap to pay</span></div>',
        `& .b{position:absolute;inset:0;border-radius:14px;background:#4c6b3f;overflow:hidden;display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px}
& i{position:absolute;left:120px;top:27px;width:20px;height:20px;margin:-10px;border-radius:50%;background:rgba(255,255,255,.4);animation:$-p 2.4s ease-out infinite}
& u{position:absolute;left:120px;top:27px;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff;animation:$-t 2.4s ease-out infinite}
& span{position:relative;right:20px}
@keyframes $-p{0%,25%{transform:scale(0);opacity:.7}60%,100%{transform:scale(12);opacity:0}}
@keyframes $-t{0%,15%{transform:translateY(16px);opacity:0}25%{transform:translateY(0);opacity:.9}32%{transform:scale(.7);opacity:.9}45%,100%{transform:scale(1);opacity:0}}`);

    add('buttons', 'neon', 'Orbit border', 180, 56, 'Dark button with a glowing gradient that travels around its border. 2.4s linear loop.',
        '<div class="b"><i></i><span>Join waitlist</span></div>',
        `& .b{position:absolute;inset:0;border-radius:28px;overflow:hidden}
& i{position:absolute;left:50%;top:50%;width:320px;height:320px;margin:-160px;background:conic-gradient(from 0deg,transparent 0 55%,var(--acc) 85%,var(--sun) 100%);animation:$-r 2.4s linear infinite}
& span{position:absolute;inset:2px;border-radius:26px;background:var(--ink);display:grid;place-items:center;color:#fff;font-weight:600;font-size:16px}
@keyframes $-r{to{transform:rotate(360deg)}}`);

    add('buttons', 'hold', 'Hold to confirm', 190, 56, 'Press-and-hold button. Hold it and the green fill charges up to Confirmed. Idle: 3s demo loop.',
        '<div class="b" data-hold><i></i><span>Hold to confirm</span><span class="d">Confirmed</span></div>',
        `& .b{position:absolute;inset:0;border-radius:18px;background:var(--sand);overflow:hidden;display:grid;place-items:center;font-weight:700;font-size:16px}
& i{position:absolute;inset:0;background:var(--sage);transform-origin:0 50%;animation:$-f 3s cubic-bezier(.4,0,.2,1) infinite}
& span{position:relative}
@keyframes $-f{0%{transform:scaleX(0)}60%,78%{transform:scaleX(1)}100%{transform:scaleX(0)}}`);

    /* ---------------- TOGGLES ---------------- */
    add('toggles', 'sunmoon', 'Day / night', 92, 48, 'Switch whose knob slides while the sky fades from day to a starry night and the sun turns to a moon. 4s loop.',
        '<div class="k"><div class="n"></div><i></i></div>',
        `& .k{position:absolute;inset:0;border-radius:24px;overflow:hidden;background:#8fc7e8}
& .n{position:absolute;inset:0;background:#2b2f57;opacity:0;animation:$-n 4s ease-in-out infinite}
& .n::before{content:"";position:absolute;left:14px;top:12px;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:12px 8px 0 #fff,24px -2px 0 #fff,30px 16px 0 #fff,6px 20px 0 #fff}
& i{position:absolute;left:4px;top:4px;width:40px;height:40px;border-radius:50%;background:#f5c542;animation:$-h 4s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-h{0%,15%{transform:translateX(0);background:#f5c542}45%,65%{transform:translateX(44px);background:#e9e4d0}95%,100%{transform:translateX(0);background:#f5c542}}
@keyframes $-n{0%,15%{opacity:0}45%,65%{opacity:1}95%,100%{opacity:0}}`);

    add('toggles', 'squish', 'Elastic squish', 84, 46, 'Knob stretches like jelly while crossing the track, then settles. Track changes colour. 3s loop.',
        '<div class="k"><i></i></div>',
        `& .k{position:absolute;inset:0;border-radius:23px;background:var(--sand);animation:$-bg 3s ease-in-out infinite}
& i{position:absolute;left:4px;top:4px;width:38px;height:38px;border-radius:19px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2);transform-origin:0 50%;animation:$-k 3s ease-in-out infinite}
@keyframes $-k{0%,12%{transform:translateX(0) scaleX(1)}26%{transform:translateX(16px) scaleX(1.55)}38%,62%{transform:translateX(38px) scaleX(1)}76%{transform:translateX(18px) scaleX(1.5)}88%,100%{transform:translateX(0) scaleX(1)}}
@keyframes $-bg{0%,20%{background:var(--sand)}38%,62%{background:var(--acc)}80%,100%{background:var(--sand)}}`);

    add('toggles', 'tick', 'Check switch', 88, 48, 'Switch that turns green as the knob slides and a check mark draws itself inside. 3s loop.',
        `<div class="k"><i><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#4c6b3f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></i></div>`,
        `& .k{position:absolute;inset:0;border-radius:24px;background:var(--sand);animation:$-bg 3s ease-in-out infinite}
& i{position:absolute;left:4px;top:4px;width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.2);animation:$-k 3s cubic-bezier(.65,0,.35,1) infinite}
& path{stroke-dasharray:1;stroke-dashoffset:1;animation:$-d 3s ease-in-out infinite}
@keyframes $-k{0%,15%{transform:translateX(0)}35%,70%{transform:translateX(40px)}90%,100%{transform:translateX(0)}}
@keyframes $-bg{0%,15%{background:var(--sand)}35%,70%{background:var(--sage)}90%,100%{background:var(--sand)}}
@keyframes $-d{0%,32%{stroke-dashoffset:1}45%,70%{stroke-dashoffset:0}82%,100%{stroke-dashoffset:1}}`);

    add('toggles', 'seg', 'Sliding segments', 210, 46, 'Three-way selector. A white thumb glides between Day, Week and Month. 6s loop.',
        '<div class="k"><i></i><span>Day</span><span>Week</span><span>Month</span></div>',
        `& .k{position:absolute;inset:0;border-radius:23px;background:var(--sand);display:grid;grid-template-columns:repeat(3,1fr);padding:4px}
& i{position:absolute;left:4px;top:4px;width:calc((100% - 8px)/3);height:38px;border-radius:19px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.15);animation:$-t 6s cubic-bezier(.65,0,.35,1) infinite}
& span{position:relative;display:grid;place-items:center;font-weight:600;font-size:14px}
@keyframes $-t{0%,20%{transform:translateX(0)}33%,53%{transform:translateX(100%)}66%,86%{transform:translateX(200%)}100%{transform:translateX(0)}}`);

    add('toggles', 'power', 'Power glow', 72, 72, 'Round power button. Glow ring blooms and the icon lights up as it switches on. 3s loop.',
        '<div class="g"></div><div class="c"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 3v8M6.6 6.8a8 8 0 1 0 10.8 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></div>',
        `& .g{position:absolute;inset:6px;border-radius:50%;background:var(--acc);opacity:0;animation:$-g 3s ease-out infinite}
& .c{position:absolute;inset:8px;border-radius:50%;background:var(--ink);display:grid;place-items:center;color:#8a7d6a;animation:$-c 3s ease-in-out infinite}
@keyframes $-g{0%,25%{transform:scale(1);opacity:0}30%{opacity:.5}70%,100%{transform:scale(1.5);opacity:0}}
@keyframes $-c{0%,25%{color:#8a7d6a;transform:scale(1)}30%{transform:scale(.9)}38%,75%{color:var(--acc);transform:scale(1)}90%,100%{color:#8a7d6a}}`);

    /* ---------------- SLIDERS ---------------- */
    add('sliders', 'fill', 'Gradient fill', 240, 44, 'Slider with a sun-to-orange gradient fill and a white thumb that glides back and forth. 4s ping-pong.',
        '<div class="t"><i class="f"></i><i class="h"></i></div>',
        `& .t{position:absolute;left:10px;width:220px;top:18px;height:8px;border-radius:4px;background:var(--sand)}
& .f{position:absolute;inset:0;border-radius:4px;background:linear-gradient(90deg,var(--sun),var(--acc));transform-origin:0 50%;animation:$-f 4s ease-in-out infinite alternate}
& .h{position:absolute;left:-10px;top:-8px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.28);animation:$-h 4s ease-in-out infinite alternate}
@keyframes $-f{from{transform:scaleX(.1)}to{transform:scaleX(.9)}}
@keyframes $-h{from{transform:translateX(20px)}to{transform:translateX(196px)}}`);

    add('sliders', 'bubble', 'Value bubble', 240, 76, 'Dark thumb carrying a live value bubble that counts from 0 to 100 as it travels. 4s ping-pong.',
        '<div class="t"></div><div class="h"><b></b></div>',
        `@property --$-n{syntax:'<integer>';initial-value:0;inherits:true}
& .t{position:absolute;left:10px;width:220px;top:55px;height:6px;border-radius:3px;background:var(--sand)}
& .h{position:absolute;left:10px;top:47px;width:22px;height:22px;border-radius:50%;background:var(--ink);animation:$-h 4s ease-in-out infinite alternate}
& b{position:absolute;left:-9px;bottom:30px;width:40px;height:28px;border-radius:9px;background:var(--acc);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center}
& b::after{counter-reset:n var(--$-n);content:counter(n)}
& b::before{content:"";position:absolute;left:50%;bottom:-4px;width:10px;height:10px;margin-left:-5px;background:var(--acc);transform:rotate(45deg);border-radius:2px}
@keyframes $-h{from{transform:translateX(0);--$-n:0}to{transform:translateX(198px);--$-n:100}}`);

    add('sliders', 'steps', 'Hop steps', 240, 56, 'Five-step slider. A round thumb hops from stop to stop while the line fills. 6s ping-pong.',
        '<div class="l"><i></i></div><div class="d"><s></s><s></s><s></s><s></s><s></s></div><div class="k"></div>',
        `& .l{position:absolute;left:20px;width:200px;top:27px;height:3px;border-radius:2px;background:var(--sand)}
& .l i{position:absolute;inset:0;background:var(--acc);transform-origin:0 50%;animation:$-l 6s ease-in-out infinite alternate}
& .d{position:absolute;left:14px;width:212px;top:22px;display:flex;justify-content:space-between}
& .d s{width:12px;height:12px;border-radius:50%;background:var(--sand);border:2px solid var(--cream)}
& .k{position:absolute;left:7px;top:15px;width:26px;height:26px;border-radius:50%;background:var(--ink);box-shadow:0 4px 10px rgba(0,0,0,.25);animation:$-k 6s ease-in-out infinite alternate}
@keyframes $-l{0%,8%{transform:scaleX(0)}16%,32%{transform:scaleX(.25)}40%,56%{transform:scaleX(.5)}64%,80%{transform:scaleX(.75)}88%,100%{transform:scaleX(1)}}
@keyframes $-k{0%,8%{transform:translate(0,0)}12%{transform:translate(25px,-14px)}16%,32%{transform:translate(50px,0)}36%{transform:translate(75px,-14px)}40%,56%{transform:translate(100px,0)}60%{transform:translate(125px,-14px)}64%,80%{transform:translate(150px,0)}84%{transform:translate(175px,-14px)}88%,100%{transform:translate(200px,0)}}`);

    add('sliders', 'vol', 'Vertical volume', 70, 124, 'Vertical volume slider. The fill rises and falls with a thumb riding its top edge. 3.5s ping-pong.',
        '<div class="t"><i class="f"></i></div><i class="h"></i><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9.5v5h4l5 4v-13l-5 4z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        `& .t{position:absolute;left:31px;top:10px;width:8px;height:80px;border-radius:4px;background:var(--sand)}
& .f{position:absolute;inset:0;border-radius:4px;background:var(--sage);transform-origin:50% 100%;animation:$-f 3.5s ease-in-out infinite alternate}
& .h{position:absolute;left:21px;top:0;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.3);animation:$-h 3.5s ease-in-out infinite alternate}
& svg{position:absolute;left:24px;top:98px}
@keyframes $-f{from{transform:scaleY(.2)}to{transform:scaleY(.9)}}
@keyframes $-h{from{transform:translateY(60px)}to{transform:translateY(4px)}}`);

    add('sliders', 'range', 'Dual range', 250, 50, 'Two-thumb range slider. The orange band between the thumbs stretches and slides as both move. 5s loop.',
        '<div class="t"><i class="f"></i><i class="a"></i><i class="b"></i></div>',
        `& .t{position:absolute;left:15px;width:220px;top:21px;height:8px;border-radius:4px;background:var(--sand)}
& .f{position:absolute;left:0;top:0;width:220px;height:8px;border-radius:4px;background:var(--acc);transform-origin:0 50%;animation:$-f 5s ease-in-out infinite}
& .a,& .b{position:absolute;left:-12px;top:-8px;width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid var(--acc);box-shadow:0 2px 6px rgba(0,0,0,.2)}
& .a{animation:$-a 5s ease-in-out infinite}
& .b{animation:$-b 5s ease-in-out infinite}
@keyframes $-f{0%,100%{transform:translateX(30px) scaleX(.5)}33%{transform:translateX(70px) scaleX(.59)}66%{transform:translateX(20px) scaleX(.364)}}
@keyframes $-a{0%,100%{transform:translateX(30px)}33%{transform:translateX(70px)}66%{transform:translateX(20px)}}
@keyframes $-b{0%,100%{transform:translateX(140px)}33%{transform:translateX(200px)}66%{transform:translateX(100px)}}`);

    /* ---------------- LOADERS ---------------- */
    add('loaders', 'orbit', 'Triple orbit', 90, 90, 'Three dots on concentric rings orbit at different speeds with eased acceleration.',
        '<div class="o"><i></i></div><div class="o"><i></i></div><div class="o"><i></i></div>',
        `& .o{position:absolute;inset:6px;border-radius:50%;border:1.5px solid var(--sand);animation:$-r 1.8s cubic-bezier(.5,0,.5,1) infinite}
& .o:nth-child(2){inset:20px;animation-duration:1.4s}
& .o:nth-child(3){inset:34px;animation-duration:1s}
& .o i{position:absolute;left:50%;top:-5px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:var(--acc)}
& .o:nth-child(2) i{background:var(--ink)}
& .o:nth-child(3) i{background:var(--sage)}
@keyframes $-r{to{transform:rotate(360deg)}}`);

    add('loaders', 'morph', 'Shape morph', 80, 80, 'A single shape morphs square, circle and blob while rotating and shifting colour. 2.4s loop.',
        '<i></i>',
        `& i{position:absolute;left:16px;top:16px;width:48px;height:48px;background:var(--acc);animation:$-m 2.4s ease-in-out infinite}
@keyframes $-m{0%{border-radius:8px;transform:rotate(0) scale(1);background:var(--acc)}33%{border-radius:50%;transform:rotate(120deg) scale(.7);background:var(--sun)}66%{border-radius:30% 70% 70% 30%/30% 30% 70% 70%;transform:rotate(240deg) scale(1.05);background:var(--sage)}100%{border-radius:8px;transform:rotate(360deg) scale(1);background:var(--acc)}}`);

    add('loaders', 'eq', 'Equalizer', 84, 64, 'Five rounded bars bounce like an audio equalizer with staggered phase.',
        '<i></i><i></i><i></i><i></i><i></i>',
        `&{display:flex;align-items:center;justify-content:center;gap:6px}
& i{width:9px;height:44px;border-radius:5px;background:var(--ink);animation:$-b 1s ease-in-out infinite}
& i:nth-child(2){background:var(--acc);animation-delay:-.8s}
& i:nth-child(3){animation-delay:-.6s}
& i:nth-child(4){background:var(--acc);animation-delay:-.4s}
& i:nth-child(5){animation-delay:-.2s}
@keyframes $-b{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}`);

    add('loaders', 'ring', 'Dash spinner', 80, 80, 'Ring spinner whose arc grows and shrinks while the whole ring rotates.',
        '<svg viewBox="0 0 50 50" width="64" height="64"><circle class="bg" cx="25" cy="25" r="20"/><circle class="a" cx="25" cy="25" r="20" pathLength="100"/></svg>',
        `& svg{position:absolute;left:8px;top:8px;animation:$-r 1.4s linear infinite}
& circle{fill:none;stroke-width:5}
& .bg{stroke:var(--sand)}
& .a{stroke:var(--acc);stroke-linecap:round;stroke-dasharray:10 90;animation:$-d 1.4s ease-in-out infinite}
@keyframes $-r{to{transform:rotate(360deg)}}
@keyframes $-d{0%{stroke-dasharray:6 94;stroke-dashoffset:0}50%{stroke-dasharray:70 30;stroke-dashoffset:-20}100%{stroke-dasharray:6 94;stroke-dashoffset:-100}}`);

    add('loaders', 'bounce', 'Bouncing balls', 100, 84, 'Three balls bounce with squash on landing while soft shadows shrink and grow.',
        '<div class="r"><s></s><s></s><s></s></div><div class="sh"><u></u><u></u><u></u></div>',
        `& .r{position:absolute;left:0;right:0;top:50px;display:flex;justify-content:space-around;padding:0 6px}
& .r s{width:20px;height:20px;border-radius:50%;background:var(--acc);transform-origin:50% 100%;animation:$-b .9s cubic-bezier(.3,0,.7,1) infinite alternate}
& .r s:nth-child(2){background:var(--ink);animation-delay:.15s}
& .r s:nth-child(3){background:var(--sage);animation-delay:.3s}
& .sh{position:absolute;left:0;right:0;top:72px;display:flex;justify-content:space-around;padding:0 6px}
& .sh u{width:20px;height:5px;border-radius:50%;background:rgba(42,33,24,.18);animation:$-s .9s cubic-bezier(.3,0,.7,1) infinite alternate}
& .sh u:nth-child(2){animation-delay:.15s}
& .sh u:nth-child(3){animation-delay:.3s}
@keyframes $-b{0%{transform:translateY(0) scale(1.25,.75)}12%{transform:translateY(-6px) scale(.95,1.1)}100%{transform:translateY(-44px) scale(1)}}
@keyframes $-s{0%{transform:scaleX(1.2);opacity:.9}100%{transform:scaleX(.45);opacity:.3}}`);

    add('loaders', 'grid', 'Grid wave', 72, 72, 'Nine tiles scale down in a diagonal wave and spring back.',
        '<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>',
        `& {display:grid;grid-template-columns:repeat(3,18px);grid-template-rows:repeat(3,18px);gap:4px;padding:2px}
& i{border-radius:5px;background:var(--acc);animation:$-g 1.3s ease-in-out infinite}
& i:nth-child(2),& i:nth-child(4){animation-delay:.1s}
& i:nth-child(3),& i:nth-child(5),& i:nth-child(7){animation-delay:.2s;background:var(--ink)}
& i:nth-child(6),& i:nth-child(8){animation-delay:.3s}
& i:nth-child(9){animation-delay:.4s}
@keyframes $-g{0%,70%,100%{transform:scale(1);opacity:1}35%{transform:scale(.25);opacity:.4}}`);

    add('loaders', 'cradle', "Newton's cradle", 100, 74, 'Five steel balls. The outer ones swing out and clack in turn, like a desk toy. 2s loop.',
        '<i class="p"></i><i class="p"></i><i class="p"></i><i class="p"></i><i class="p"></i><b></b>',
        `& b{position:absolute;left:8px;right:8px;top:2px;height:4px;border-radius:2px;background:var(--ink)}
& .p{position:absolute;top:4px;width:16px;height:60px;transform-origin:50% 0}
& .p:nth-child(1){left:10px;animation:$-f 2s infinite}
& .p:nth-child(2){left:26px}
& .p:nth-child(3){left:42px}
& .p:nth-child(4){left:58px}
& .p:nth-child(5){left:74px;animation:$-l 2s infinite}
& .p::before{content:"";position:absolute;left:7.25px;top:0;width:1.5px;height:44px;background:#8a7d6a}
& .p::after{content:"";position:absolute;left:0;top:44px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#bfb4a0 45%,#7c7160)}
@keyframes $-f{0%{transform:rotate(36deg);animation-timing-function:cubic-bezier(.5,0,1,.6)}25%,75%{transform:rotate(0);animation-timing-function:cubic-bezier(0,.4,.5,1)}100%{transform:rotate(36deg)}}
@keyframes $-l{0%,25%{transform:rotate(0);animation-timing-function:cubic-bezier(0,.4,.5,1)}50%{transform:rotate(-36deg);animation-timing-function:cubic-bezier(.5,0,1,.6)}75%,100%{transform:rotate(0)}}`);

    add('loaders', 'typing', 'Typing bubble', 76, 44, 'Chat bubble with three dots that ripple up and down like someone is typing.',
        '<div class="b"><i></i><i></i><i></i></div>',
        `& .b{position:absolute;inset:0;border-radius:22px 22px 22px 6px;background:var(--sand);display:flex;align-items:center;justify-content:center;gap:6px}
& i{width:9px;height:9px;border-radius:50%;background:var(--ink);animation:$-d 1.2s ease-in-out infinite}
& i:nth-child(2){animation-delay:.15s}
& i:nth-child(3){animation-delay:.3s}
@keyframes $-d{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-6px);opacity:1}}`);
}
export { CHECK };
