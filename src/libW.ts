import type { Add } from './types';
import { ITEMS } from './library';
import { FAMS, FAM_OF, VARIANT_NAME } from './libV';

/* Round 8: touch/press interactivity for the button variants, plus design families for the remaining buttons
   (Sonar play, Hold to confirm, Copy button, Paper buttons). Idle looping previews stay exactly as they were. */

/* Originals that already have their own tap behaviour keep it: they only get press feedback and the ripple. */
const REAL = new Set(['liquid', 'shine', 'neon', 'arrow']);
/* [corner radius, bottom inset, confirm colour, press style] */
const FXT: Record<string, [number, number, string, string]> = {
    liquid: [28, 0, '#3d8b5a', 'shrink'], 'lq-wave': [28, 0, '#2a2118', 'shrink'], 'lq-bubbles': [28, 0, '#e5663a', 'shrink'], 'lq-slide': [28, 0, '#3d8b5a', 'squash'],
    'lq-stripe': [28, 0, '#2a2118', 'shrink'], 'lq-drip': [28, 0, '#3d8b5a', 'squash'], 'lq-ink': [28, 0, '#e5663a', 'shrink'], 'lq-mint': [16, 0, '#2a2118', 'shrink'],
    shine: [27, 0, '#3d8b5a', 'tilt'], 'sh-metal': [27, 0, '#3d8b5a', 'tilt'], 'sh-glass': [13, 0, '#2a2118', 'shrink'], 'sh-flow': [27, 0, '#2a2118', 'grow'],
    'sh-pulse': [27, 0, '#3d8b5a', 'grow'], 'sh-glitter': [28, 0, '#2a2118', 'tilt'],
    neon: [28, 0, '#3d8b5a', 'grow'], 'nb-dual': [28, 0, '#3d8b5a', 'grow'], 'nb-rainbow': [28, 0, '#2a2118', 'grow'], 'nb-dash': [28, 0, '#3d8b5a', 'shrink'],
    'nb-draw': [28, 0, '#3d8b5a', 'shrink'], 'nb-sign': [28, 0, '#2a2118', 'grow'],
    arrow: [27, 0, '#3d8b5a', 'shrink'], 'ar-push': [16, 0, '#3d8b5a', 'squash'], 'ar-chev': [27, 0, '#2a2118', 'shrink'], 'ar-grow': [27, 0, '#3d8b5a', 'shrink'], 'ar-link': [14, 0, '#3d8b5a', 'shrink'],
    'rp-rings': [27, 0, '#2a2118', 'grow'], 'rp-glow': [27, 0, '#3d8b5a', 'grow'], 'rp-pop': [14, 0, '#2a2118', 'squash'], 'rp-paid': [20, 0, '#2a2118', 'grow'],
    'b-3d': [18, 8, '#3d8b5a', 'sink'], 'pr-auto': [18, 8, '#e5663a', 'sink'], 'pr-neo': [18, 8, '#3d8b5a', 'sink'], 'pr-jelly': [18, 8, '#3d8b5a', 'squash'], 'pr-pixel': [0, 8, '#3d8b5a', 'sink'], 'pr-flip': [18, 8, '#e5663a', 'sink'],
};

export const FXCSS = `.u[data-fx]{cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;transition:scale .18s cubic-bezier(.3,1.5,.5,1),translate .14s,rotate .22s}
.u[data-fx] x-w{display:block;position:absolute;left:0;top:0;right:0;bottom:var(--fb,0);border-radius:var(--fr,16px);overflow:hidden;pointer-events:none;z-index:6}
.u[data-fx] x-r{display:block;position:absolute;left:var(--px,50%);top:var(--py,50%);width:20px;height:20px;margin:-10px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.8) 0,rgba(255,255,255,.4) 45%,rgba(255,255,255,0) 70%);transform:scale(0);opacity:0}
.u[data-fx].fire x-r{animation:fx-rip .75s ease-out}
.u[data-fx] x-w::before{content:"";position:absolute;inset:0;background:var(--fxc,#3d8b5a);clip-path:circle(0 at var(--px,50%) var(--py,50%));transition:clip-path .55s cubic-bezier(.5,0,.2,1)}
.u[data-fx] x-w::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:18px;border:solid #fff;border-width:0 3.5px 3.5px 0;border-radius:1px;transform:translate(-50%,-62%) rotate(45deg) scale(0);transition:transform .25s cubic-bezier(.3,1.8,.5,1)}
.u[data-fx=t].on x-w::before{clip-path:circle(150% at var(--px,50%) var(--py,50%))}
.u[data-fx=t].on x-w::after{transform:translate(-50%,-62%) rotate(45deg) scale(1);transition-delay:.3s}
.u[data-fx].dn{scale:.94}
.u[data-fp=sink].dn{scale:1;translate:0 5px}
.u[data-fp=squash].dn{scale:1.07 .88}
.u[data-fp=grow].dn{scale:1.06}
.u[data-fp=tilt].dn{scale:.96;rotate:-3deg}
.u[data-fp=squash].fire{animation:fx-jelly .55s}
.u[data-fp=grow].fire{animation:fx-hop .45s}
@keyframes fx-rip{0%{transform:scale(0);opacity:1}100%{transform:scale(16);opacity:0}}
@keyframes fx-jelly{0%{scale:1 1}30%{scale:1.1 .86}55%{scale:.94 1.08}80%{scale:1.03 .98}100%{scale:1 1}}
@keyframes fx-hop{0%{translate:0 0}40%{translate:0 -5px}100%{translate:0 0}}`;

/* Used by the canvas: a tap on a placed button plays the ripple (no toggle, so saved layouts never change). */
export function fxFire(u: any, cx: number, cy: number) {
    const r = u.getBoundingClientRect(), k = r.width / (u.offsetWidth || r.width) || 1;
    u.style.setProperty('--px', ((cx - r.left) / k) + 'px'); u.style.setProperty('--py', ((cy - r.top) / k) + 'px');
    u.classList.remove('fire'); void u.offsetWidth; u.classList.add('fire');
    clearTimeout(u._ft); u._ft = setTimeout(() => u.classList.remove('fire'), 1100);
}

const COPY = '<svg class="c1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
const CHECK = '<svg class="c2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const GRAIN = 'background-image:repeating-linear-gradient(0deg,rgba(120,90,40,.04) 0 1px,transparent 1px 3px)';
const SH = '0 1px 0 #fff inset,0 3px 0 #d6c59c,0 9px 10px -4px rgba(60,40,10,.45)';

export function libW(add: Add) {
    const before = ITEMS.length;
    const find = (id: string) => ITEMS.find(x => x.id === id)!;
    const extra = (id: string, css: string) => { const it = find(id); it.css += '\n' + css.replace(/&/g, '.u-' + id).replace(/\$/g, id); };

    /* ---------- interactivity for the thirty existing variants ---------- */
    Object.keys(FXT).forEach(id => {
        const it = find(id) as any; if (!it) throw new Error('fx missing ' + id);
        const [r, fb, c, fp] = FXT[id];
        it.html += '<x-w><x-r></x-r></x-w>'; it.fx = REAL.has(id) ? 'r' : 't'; it.fp = fp;
        it.css += `\n.u-${id}{--fr:${r}px;--fb:${fb}px;--fxc:${c}}`;
    });

    const K = 'buttons';
    /* idle demo loops for originals whose previews were still (they pause while hovered, pressed or switched on) */
    extra('liquid', `&:not(.on) .b:not(:hover):not(:active) i{animation:$-d 3s ease-in-out infinite}@keyframes $-d{0%,15%{transform:scale(0)}55%,75%{transform:scale(3.4)}100%{transform:scale(0)}}`);
    extra('shine', `& .b:not(:hover):not(:active) i{animation:$-d 2.6s ease-in-out infinite}@keyframes $-d{0%,30%{transform:translateX(-80px) skewX(-20deg)}70%,100%{transform:translateX(220px) skewX(-20deg)}}`);
    extra('arrow', `& .b:not(:hover):not(:active) .a svg:first-child{animation:$-o 2.4s cubic-bezier(.65,0,.35,1) infinite}& .b:not(:hover):not(:active) .a svg:last-child{animation:$-i 2.4s cubic-bezier(.65,0,.35,1) infinite}@keyframes $-o{0%,20%{transform:translateX(0)}50%,100%{transform:translateX(30px)}}@keyframes $-i{0%,20%{transform:translateX(-30px)}50%,100%{transform:translateX(0)}}`);
    /* ================= Sonar play (96x96) ================= */
    add(K, 'sn-eq', 'Equalizer', 96, 96, 'Dark round button with four bouncing bars. Tap to freeze the bars, tap again to play.',
        '<div class="c" data-tg="up2"><i></i><i></i><i></i><i></i></div>',
        `& .c{position:absolute;inset:14px;border-radius:50%;background:var(--ink);display:flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;box-shadow:0 8px 18px -6px rgba(42,33,24,.6);transition:scale .2s cubic-bezier(.3,1.5,.5,1),background .3s}
& .c:active{scale:.92}
& i{width:6px;height:30px;border-radius:3px;background:var(--acc);animation:$-b .9s ease-in-out infinite;transition:transform .3s}
& i:nth-child(2){animation-delay:-.3s;background:var(--sun)}& i:nth-child(3){animation-delay:-.6s}& i:nth-child(4){animation-delay:-.15s;background:var(--sun)}
&.on i{animation:none;transform:scaleY(.18)}&.on .c{background:#5a4c3b}
@keyframes $-b{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}`);
    add(K, 'sn-ring', 'Progress ring', 96, 96, 'Round button with a progress ring that fills. Tap to pause it, tap again to resume.',
        '<div class="c" data-tg="up2"><svg class="rg" viewBox="0 0 96 96"><circle class="t" cx="48" cy="48" r="38"/><circle class="f" cx="48" cy="48" r="38"/></svg><svg class="ps" viewBox="0 0 24 24" width="26" height="26"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="#fff"/></svg><svg class="pl" viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l11-6.5z" fill="#fff"/></svg></div>',
        `& .c{position:absolute;inset:4px;border-radius:50%;background:var(--sky);display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 18px -8px rgba(60,100,140,.8);transition:scale .2s cubic-bezier(.3,1.5,.5,1)}
& .c:active{scale:.93}
& .rg{position:absolute;inset:-4px;width:96px;height:96px;transform:rotate(-90deg);fill:none;stroke-width:5;stroke-linecap:round}
& .t{stroke:rgba(110,164,200,.25)}& .f{stroke:var(--acc);stroke-dasharray:239;stroke-dashoffset:239;animation:$-f 4s linear infinite}
& svg:not(.rg){grid-area:1/1;transition:opacity .2s,transform .3s cubic-bezier(.3,1.5,.5,1)}
& .pl{opacity:0;transform:scale(.4)}
&.on .f{animation-play-state:paused}&.on .ps{opacity:0;transform:scale(.4)}&.on .pl{opacity:1;transform:none}
@keyframes $-f{0%{stroke-dashoffset:239}85%,100%{stroke-dashoffset:0}}`);
    add(K, 'sn-beat', 'Heartbeat', 96, 96, 'Coral heart button with a double thump and echo rings. Tap to quicken the beat.',
        '<div class="r"></div><div class="c" data-tg="up2"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="#fff"/></svg></div>',
        `& .r{position:absolute;inset:16px;border-radius:50%;border:3px solid #e5663a;opacity:0;animation:$-e 1.6s ease-out infinite}
& .c{position:absolute;inset:16px;border-radius:50%;background:#e5663a;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 18px -6px rgba(229,102,58,.7);animation:$-t 1.6s ease-in-out infinite;transition:background .3s}
& .c:active{filter:brightness(.92)}
&.on .c{background:#d93a3a;animation-duration:.7s}&.on .r{animation-duration:.7s;border-color:#d93a3a}
@keyframes $-t{0%,40%,100%{transform:scale(1)}10%{transform:scale(1.14)}22%{transform:scale(1.02)}30%{transform:scale(1.1)}}
@keyframes $-e{0%,5%{transform:scale(1);opacity:.6}100%{transform:scale(1.8);opacity:0}}`);
    add(K, 'sn-vinyl', 'Vinyl spin', 96, 96, 'Spinning record with a play button. Tap to stop the record, tap again to spin.',
        '<div class="c" data-tg="up2"><div class="d"><b></b></div></div>',
        `& .c{position:absolute;inset:6px;border-radius:50%;cursor:pointer;box-shadow:0 8px 16px -6px rgba(0,0,0,.6);transition:scale .2s cubic-bezier(.3,1.5,.5,1)}
& .c:active{scale:.94}
& .d{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,transparent 0 20px,#1b1612 21px),repeating-radial-gradient(circle,#2a2118 0 2px,#17120e 2px 4px);animation:$-s 2.4s linear infinite;overflow:hidden}
& .d::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 20deg,transparent 0 30%,rgba(255,255,255,.18) 38%,transparent 46% 80%,rgba(255,255,255,.14) 88%,transparent)}
& b{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 3px rgba(255,255,255,.12)}
& b::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:var(--cream)}
&.on .d{animation-play-state:paused;filter:brightness(.7)}
@keyframes $-s{to{transform:rotate(360deg)}}`);
    /* ================= Hold to confirm (real press and hold) ================= */
    const HB = 'position:absolute;inset:0;border-radius:18px;overflow:hidden;display:grid;place-items:center;font-weight:700;font-size:16px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none';
    add(K, 'hd-ring', 'Hold ring', 84, 84, 'Round button. Press and hold and the ring closes, then a check pops. Idle demo loops.',
        '<div class="b" data-hold><svg class="rg" viewBox="0 0 84 84"><circle class="t" cx="42" cy="42" r="34"/><circle class="f" cx="42" cy="42" r="34"/></svg><svg class="ic" viewBox="0 0 24 24" width="30" height="30"><circle cx="12" cy="12" r="3.4" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/></svg><svg class="ok" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>',
        `& .b{position:absolute;inset:4px;border-radius:50%;background:var(--sand);display:grid;place-items:center;cursor:pointer;touch-action:none;transition:background .3s,scale .2s}
& .rg{position:absolute;inset:-4px;width:84px;height:84px;transform:rotate(-90deg);fill:none;stroke-width:5;stroke-linecap:round}
& .t{stroke:rgba(42,33,24,.12)}& .f{stroke:var(--sage);stroke-dasharray:214;stroke-dashoffset:214;animation:$-l 3.2s ease-in-out infinite}
& .ic,& .ok{grid-area:1/1;transition:opacity .2s,transform .3s cubic-bezier(.3,1.8,.5,1)}& .ok{opacity:0;transform:scale(.3)}
&.holding .b{scale:.92}&.holding .f{animation:$-h 1.2s linear forwards}
&.done .f{animation:none;stroke-dashoffset:0}&.done .b{background:var(--sage)}&.done .ic{opacity:0;transform:scale(.3)}&.done .ok{opacity:1;transform:none}
@keyframes $-l{0%{stroke-dashoffset:214}55%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:214}}
@keyframes $-h{from{stroke-dashoffset:214}to{stroke-dashoffset:0}}`);
    add(K, 'hd-danger', 'Hold to delete', 190, 56, 'Red button. Hold and a darker red rises while the button trembles, then Deleted.',
        '<div class="b" data-hold><i></i><span>Hold to delete</span><span class="d">Deleted</span></div>',
        `& .b{${HB};background:#f4dcd3;color:#8a2a14}
& i{position:absolute;inset:0;background:#d93a3a;transform-origin:50% 100%;transform:scaleY(0);animation:$-l 3.2s cubic-bezier(.4,0,.2,1) infinite}
& span{grid-area:1/1;position:relative;transition:opacity .25s,transform .3s,color .2s}& .d{opacity:0;transform:translateY(10px);color:#fff}
&.holding .b{animation:$-sh .09s linear infinite}&.holding i{animation:$-h 1.2s linear forwards}&.holding span:first-of-type{color:#fff}
&.done i{animation:none;transform:scaleY(1)}&.done span:first-of-type{opacity:0;transform:translateY(-10px)}&.done .d{opacity:1;transform:none}
@keyframes $-l{0%{transform:scaleY(0)}55%,78%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes $-h{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes $-sh{0%,100%{translate:0 0}25%{translate:-1.5px 1px}75%{translate:1.5px -1px}}`);
    add(K, 'hd-squeeze', 'Squeeze', 190, 56, 'Dark pill. Hold and it squeezes while a glow ring grows, then pops to green.',
        '<div class="b" data-hold><i></i><span>Hold to pay</span><span class="d">Paid</span></div>',
        `& .b{${HB};background:var(--ink);color:var(--cream);overflow:visible;transition:background .25s,scale .3s cubic-bezier(.3,1.6,.5,1);animation:$-l 3.2s ease-in-out infinite}
& i{position:absolute;inset:0;border-radius:18px;box-shadow:0 0 0 0 rgba(229,102,58,.5);animation:$-g 3.2s ease-in-out infinite}
& span{grid-area:1/1;position:relative;transition:opacity .25s,transform .3s}& .d{opacity:0;transform:scale(.6)}
&.holding .b{animation:none;scale:.9;transition:scale 1.2s ease-in}&.holding i{animation:none;box-shadow:0 0 0 12px rgba(229,102,58,.35);transition:box-shadow 1.2s ease-in}
&.done .b{animation:none;background:var(--sage);scale:1.06;transition:background .2s,scale .3s cubic-bezier(.3,1.8,.5,1)}&.done i{animation:none}&.done span:first-of-type{opacity:0;transform:scale(1.4)}&.done .d{opacity:1;transform:none}
@keyframes $-l{0%,10%{scale:1}55%,75%{scale:.9}100%{scale:1}}
@keyframes $-g{0%,10%{box-shadow:0 0 0 0 rgba(229,102,58,.5)}55%,75%{box-shadow:0 0 0 12px rgba(229,102,58,.3)}100%{box-shadow:0 0 0 0 rgba(229,102,58,0)}}`);
    add(K, 'hd-stripe', 'Charging stripes', 190, 56, 'Green striped fill charges across while you hold, then Done.',
        '<div class="b" data-hold><i></i><span>Hold to send</span><span class="d">Sent</span></div>',
        `& .b{${HB};background:#e6d9bd;border:2px solid var(--ink);border-radius:28px}
& i{position:absolute;inset:0;background:repeating-linear-gradient(-45deg,#7d9a68 0 10px,#6a8856 10px 20px);background-size:28px 28px;transform-origin:0 50%;transform:scaleX(0);animation:$-l 3.2s cubic-bezier(.4,0,.2,1) infinite,$-m .6s linear infinite}
& span{grid-area:1/1;position:relative;transition:opacity .25s,transform .3s}& .d{opacity:0;transform:translateY(10px);color:#fff}
&.holding{scale:.97}&.holding i{animation:$-h 1.2s linear forwards,$-m .5s linear infinite}
&.done i{animation:none;transform:scaleX(1)}&.done span:first-of-type{opacity:0;transform:translateY(-10px)}&.done .d{opacity:1;transform:none}
@keyframes $-l{0%{transform:scaleX(0)}55%,78%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes $-h{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes $-m{to{background-position:28px 0}}`);
    /* ================= Copy button (taps really copy the text) ================= */
    const LOOPK = (n: string) => `@keyframes $-${n}{0%,50%,95%,100%{opacity:1;transform:none}60%,85%{opacity:0;transform:scale(.3) rotate(40deg)}}`;
    add(K, 'cp-icon', 'Icon swap', 56, 56, 'Square icon button. Tap and the copy icon morphs into a check; the link is copied.',
        `<div class="k" data-tg data-copy="https://motion.ui/share">${COPY}${CHECK}</div>`,
        `& .k{position:absolute;inset:0;border-radius:16px;background:var(--cream);border:2px solid var(--ink);display:grid;place-items:center;cursor:pointer;overflow:hidden;transition:background .3s,border-color .3s,scale .2s cubic-bezier(.3,1.6,.5,1)}
& .k:active{scale:.9}
& svg{grid-area:1/1;width:26px;height:26px;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s}
& .c2{opacity:0;transform:scale(.3) rotate(-40deg);color:#fff}
& .k.on{background:var(--sage);border-color:var(--sage)}& .k.on .c1{opacity:0;transform:scale(.3) rotate(40deg)}& .k.on .c2{opacity:1;transform:none}
& .k:not(.on){animation:$-bg 4s ease-in-out infinite}& .k:not(.on) .c1{animation:$-a 4s ease-in-out infinite}& .k:not(.on) .c2{animation:$-b 4s ease-in-out infinite}
@keyframes $-bg{0%,50%,95%,100%{background:var(--cream);border-color:var(--ink)}60%,85%{background:var(--sage);border-color:var(--sage)}}
${LOOPK('a')}
@keyframes $-b{0%,50%,95%,100%{opacity:0;transform:scale(.3) rotate(-40deg)}60%,85%{opacity:1;transform:none}}`);
    add(K, 'cp-code', 'Code snippet', 200, 48, 'Dark code pill with a copy icon. Tap: the text flips to Copied and the icon turns into a check.',
        `<div class="k" data-tg data-copy="npm i motion-ui"><code>npm i motion-ui</code><span class="d">Copied!</span>${COPY}${CHECK}</div>`,
        `& .k{position:absolute;inset:0;border-radius:14px;background:var(--ink);color:var(--cream);display:flex;align-items:center;justify-content:space-between;padding:0 14px;cursor:pointer;overflow:hidden;transition:scale .2s cubic-bezier(.3,1.6,.5,1)}
& .k:active{scale:.95}
& code{font:600 14px/1 ui-monospace,SFMono-Regular,Menlo,monospace;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& .d{position:absolute;left:14px;font-weight:700;font-size:15px;color:#9be3ad;opacity:0;transform:translateY(100%);transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& svg{width:22px;height:22px;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .2s;flex:none}& .c2{position:absolute;right:14px;opacity:0;transform:scale(.3);color:#9be3ad}
& .k.on code{transform:translateY(-100%);opacity:0}& .k.on .d{opacity:1;transform:none}& .k.on .c1{opacity:0;transform:scale(.3)}& .k.on .c2{opacity:1;transform:none}
& .k:not(.on) code{animation:$-t 4s ease-in-out infinite}& .k:not(.on) .d{animation:$-d 4s ease-in-out infinite}
@keyframes $-t{0%,50%,95%,100%{transform:none;opacity:1}60%,85%{transform:translateY(-100%);opacity:0}}
@keyframes $-d{0%,50%,95%,100%{transform:translateY(100%);opacity:0}60%,85%{transform:none;opacity:1}}`);
    add(K, 'cp-fill', 'Fill sweep', 160, 48, 'Outlined pill. Tap and a green fill sweeps across with a check; the label says Copied.',
        '<div class="k" data-tg data-copy="https://motion.ui/share"><i></i><span class="a">Copy link</span><span class="b">Copied</span></div>',
        `& .k{position:absolute;inset:0;border-radius:24px;border:2px solid var(--ink);overflow:hidden;cursor:pointer;transition:scale .2s cubic-bezier(.3,1.6,.5,1)}
& .k:active{scale:.94}
& i{position:absolute;inset:0;background:var(--sage);transform-origin:0 50%;transform:scaleX(0);transition:transform .45s cubic-bezier(.6,0,.2,1)}
& span{position:absolute;inset:0;display:grid;place-items:center;font-size:15px;font-weight:700;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s,color .2s}
& .b{opacity:0;transform:translateX(-14px);color:#fff}
& .k.on i{transform:scaleX(1)}& .k.on .a{opacity:0;transform:translateX(14px)}& .k.on .b{opacity:1;transform:none;transition-delay:.15s}
& .k:not(.on) i{animation:$-i 4s ease-in-out infinite}& .k:not(.on) .a{animation:$-a 4s ease-in-out infinite}& .k:not(.on) .b{animation:$-b 4s ease-in-out infinite}
@keyframes $-i{0%,45%,95%,100%{transform:scaleX(0)}60%,85%{transform:scaleX(1)}}
@keyframes $-a{0%,50%,95%,100%{opacity:1}60%,85%{opacity:0}}
@keyframes $-b{0%,55%,95%,100%{opacity:0;transform:translateX(-14px)}65%,85%{opacity:1;transform:none}}`);
    add(K, 'cp-tip', 'Tooltip pop', 160, 76, 'Copy button with a speech bubble. Tap and a Copied bubble pops above it.',
        '<div class="k" data-tg data-copy="https://motion.ui/share"><span>Copy link</span></div><em>Copied!</em>',
        `& .k{position:absolute;left:0;right:0;bottom:0;height:48px;border-radius:24px;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:15px;font-weight:700;cursor:pointer;transition:scale .2s cubic-bezier(.3,1.6,.5,1)}
& .k:active{scale:.94}
& em{position:absolute;left:50%;top:0;margin-left:-40px;width:80px;height:26px;border-radius:13px;background:var(--sage);color:#fff;font-style:normal;font-size:13px;font-weight:700;display:grid;place-items:center;opacity:0;transform:translateY(10px) scale(.7);transition:transform .35s cubic-bezier(.3,1.8,.5,1),opacity .2s;pointer-events:none}
& em::after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;width:10px;height:10px;background:var(--sage);transform:rotate(45deg)}
& .k.on+em{opacity:1;transform:none}& .k.on{background:#2f5a40}
& .k:not(.on)+em{animation:$-e 4s ease-in-out infinite}
@keyframes $-e{0%,50%,95%,100%{opacity:0;transform:translateY(10px) scale(.7)}60%,85%{opacity:1;transform:none}}`);
    /* the original copy button gets the same idle demo */
    extra('b-copy', `& .k:not(.on) .a{animation:$-a 4s ease-in-out infinite}& .k:not(.on) .b{animation:$-b 4s ease-in-out infinite}
@keyframes $-a{0%,50%,95%,100%{transform:none;opacity:1}60%,85%{transform:translateY(-100%);opacity:0}}
@keyframes $-b{0%,50%,95%,100%{transform:translateY(100%);opacity:0}60%,85%{transform:none;opacity:1}}`);

    /* ================= Paper buttons ================= */
    add('paper', 'pp-btn-emboss', 'Letterpress', 190, 62, 'Embossed paper button. Press and the lettering sinks into the page; tap to keep it pressed.',
        '<div class="b" data-tg="up2"><span>Letterpress</span></div>',
        `& .b{position:absolute;left:0;right:0;top:0;height:52px;display:grid;place-items:center;border-radius:12px;background:#f7f0df;${GRAIN};box-shadow:${SH};cursor:pointer;transition:transform .15s,box-shadow .15s}
& span{font-size:17px;font-weight:800;letter-spacing:.04em;color:#d6c8a2;text-shadow:0 -1px 0 rgba(90,70,30,.45),0 1px 0 #fff;transition:color .2s,text-shadow .2s}
& .b:active,&.on .b{transform:translateY(3px);box-shadow:0 1px 0 #fff inset,0 0 0 #d6c59c,0 2px 3px -2px rgba(60,40,10,.4),inset 0 3px 6px rgba(90,70,30,.25)}
&.on span{color:#b8a780;text-shadow:0 1px 0 #fff}
& .b{animation:$-n 3.6s ease-in-out infinite}&.on .b{animation:none}
@keyframes $-n{0%,55%,100%{translate:0 0}68%,82%{translate:0 3px}}`);
    add('paper', 'pp-btn-sticky', 'Sticky note', 190, 62, 'Yellow sticky-note button. Tap and the corner peels up; tap again to stick it back.',
        '<div class="b" data-tg="up2"><span>Peel me</span><i></i></div>',
        `& .b{position:absolute;left:0;right:0;top:0;height:54px;background:#ffe27a;box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 6px 8px -4px rgba(80,60,10,.45);display:grid;place-items:center;font-size:17px;font-weight:700;cursor:pointer;transform:rotate(-1deg);transition:transform .25s cubic-bezier(.3,1.5,.5,1);overflow:hidden;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--c,12px)),calc(100% - var(--c,12px)) 100%,0 100%)}
& i{position:absolute;right:0;bottom:0;width:var(--c,12px);height:var(--c,12px);background:linear-gradient(315deg,#fff3b8 50%,#d9b840 50%);box-shadow:-2px -2px 3px rgba(80,60,10,.25);transition:width .3s cubic-bezier(.3,1.6,.5,1),height .3s cubic-bezier(.3,1.6,.5,1)}
& .b:active{transform:rotate(0) scale(.97)}
&{--c:12px}&.on{--c:30px}
& .b{animation:$-p 3.6s ease-in-out infinite}&.on .b{animation:none;transform:rotate(1deg)}
@keyframes $-p{0%,50%,100%{transform:rotate(-1deg)}65%,85%{transform:rotate(1.5deg)}}`);
    add('paper', 'pp-btn-layers', 'Cut-paper layers', 190, 62, 'Three cut-paper sheets stacked. Press and they fan out; tap to hold them open.',
        '<div class="b" data-tg="up2"><i class="l1"></i><i class="l2"></i><span>Explore</span></div>',
        `& .b{position:absolute;left:0;right:0;top:0;height:52px;cursor:pointer}
& i,& span{position:absolute;inset:0;border-radius:12px;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
& .l1{background:#6ea4c8;transform:translateY(4px);box-shadow:0 5px 6px -3px rgba(40,60,90,.4)}
& .l2{background:#e5663a;transform:translateY(2px)}
& span{background:#fbf5e6;${GRAIN};display:grid;place-items:center;font-size:17px;font-weight:700;box-shadow:0 1px 0 #fff inset}
& .b:active span{transform:translateY(2px)}
&.on .l1{transform:translateY(8px) rotate(-3deg)}&.on .l2{transform:translateY(4px) rotate(2.5deg)}&.on span{transform:translateY(-2px) rotate(-1deg)}
& .b:not(:active) .l1{animation:$-a 3.6s ease-in-out infinite}& .b:not(:active) .l2{animation:$-b 3.6s ease-in-out infinite}
&.on .l1,&.on .l2{animation:none}
@keyframes $-a{0%,50%,100%{transform:translateY(4px)}65%,85%{transform:translateY(8px) rotate(-3deg)}}
@keyframes $-b{0%,50%,100%{transform:translateY(2px)}65%,85%{transform:translateY(4px) rotate(2.5deg)}}`);
    add('paper', 'pp-btn-ticket', 'Ticket tear', 200, 62, 'Ticket button with a perforated stub. Tap and the stub tears off; tap again to put it back.',
        '<div class="b" data-tg="up2"><span class="m">Get ticket</span><span class="s">GO</span></div>',
        `& .b{position:absolute;left:0;right:0;top:0;height:54px;cursor:pointer;filter:drop-shadow(0 4px 3px rgba(60,40,10,.3))}
& span{position:absolute;top:0;bottom:0;display:grid;place-items:center;background:#fffaf0;${GRAIN};font-weight:700}
& .m{left:0;right:62px;font-size:16px;border-radius:10px 0 0 10px;-webkit-mask:radial-gradient(circle 6px at 100% 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 6px at 100% 100%,transparent 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 6px at 100% 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 6px at 100% 100%,transparent 98%,#000) bottom/100% 51% no-repeat}
& .s{right:0;width:60px;font-size:18px;letter-spacing:.08em;color:#fff;background:#e5663a;border-radius:0 10px 10px 0;transform-origin:100% 100%;transition:transform .45s cubic-bezier(.4,1.6,.5,1),opacity .35s;border-left:2px dashed rgba(60,40,10,.35)}
& .b:active .s{transform:rotate(3deg)}
&.on .s{transform:translate(3px,9px) rotate(9deg);opacity:.25}
& .s{animation:$-t 3.6s ease-in-out infinite}&.on .s{animation:none}
@keyframes $-t{0%,50%,100%{transform:none;opacity:1}62%{transform:rotate(7deg)}72%,85%{transform:translate(3px,9px) rotate(9deg);opacity:.25}}`);
    /* gentle idle nudge for the older paper buttons so their previews move too */
    ['pp-btn', 'pp-btn-kraft', 'pp-btn-torn', 'pp-btn-tape'].forEach(id => extra(id, `& b{animation:$-n 3.6s ease-in-out infinite}\n@keyframes $-n{0%,55%,100%{translate:0 0}68%,82%{translate:0 3px}}`));

    /* ---------- families ---------- */
    const mk = (id: string, label: string, cat: string, base: string, sections: { title: string; ids: string[] }[], baseName: string) => {
        FAMS.push({ id, label, cat, sections }); VARIANT_NAME[id] = baseName;
        sections.forEach(s => s.ids.forEach(i => { const it = find(i) as any; if (!it) throw new Error('missing ' + i); it.fam = id; FAM_OF[i] = id; if (i !== id) it.hid = true; }));
        if (base !== id) throw new Error('base');
    };
    mk('pulse', 'Sonar play', K, 'pulse', [
        { title: 'Pulses outward', ids: ['pulse', 'sn-beat'] },
        { title: 'Tap to play or pause', ids: ['sn-eq', 'sn-ring', 'sn-vinyl'] }], 'Sonar rings');
    mk('hold', 'Hold to confirm', K, 'hold', [
        { title: 'Fills as you hold', ids: ['hold', 'hd-stripe', 'hd-danger'] },
        { title: 'Ring and squeeze', ids: ['hd-ring', 'hd-squeeze'] }], 'Charging bar');
    mk('b-copy', 'Copy button', K, 'b-copy', [
        { title: 'Label changes', ids: ['b-copy', 'cp-fill', 'cp-code'] },
        { title: 'Icon and bubble', ids: ['cp-icon', 'cp-tip'] }], 'Label swap');
    mk('pp-btn', 'Paper buttons', 'paper', 'pp-btn', [
        { title: 'Pressed flat', ids: ['pp-btn', 'pp-btn-kraft', 'pp-btn-torn', 'pp-btn-tape', 'pp-btn-emboss'] },
        { title: 'Tap changes it', ids: ['pp-btn-fold', 'pp-btn-stamp', 'pp-btn-icon', 'pp-btn-sticky'] },
        { title: 'Layered and tearing', ids: ['pp-btn-layers', 'pp-btn-ticket'] }], 'Stacked sheet');
    if (ITEMS.length - before !== 16) throw new Error('new items ' + (ITEMS.length - before));
}
