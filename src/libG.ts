import type { Add } from './types';
import { ITEMS } from './library';

/* Round 2 additions: more items in every section. Interactive ones use the shared data-* behaviours.
   Decorative ones (loaders, glow text) deliberately have no tap handler. */
const CK = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>';
const ICO = (d: string) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export function libG(add: Add) {
    const before = ITEMS.length;

    /* ---------- Live controls ---------- */
    add('live', 'l-chips', 'Filter chips', 260, 40, 'LIVE. Tap a chip to turn it on or off: it fills dark with a pop.',
        '<b data-tg>Design</b><b data-tg class="on">Motion</b><b data-tg>Code</b>',
        `& {display:flex;gap:8px;align-items:center}
& b{min-width:0;flex:none;max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:36px;padding:0 14px;display:block;line-height:33px;text-align:center;border-radius:18px;border:1.5px solid var(--sand);background:#fff;font-size:14px;font-weight:600;cursor:pointer;transition:background .25s,color .25s,border-color .25s,transform .2s cubic-bezier(.3,1.8,.5,1)}
& b:active{transform:scale(.92)}
& b.on{background:var(--ink);border-color:var(--ink);color:#fff}`);
    add('live', 'l-radio', 'Radio cards', 260, 96, 'LIVE. Tap a plan: the chosen card gets an orange outline and a filled dot.',
        '<div data-sel class="on"><i></i><b>Starter</b><span>Free</span></div><div data-sel><i></i><b>Studio</b><span>12 a month</span></div>',
        `& {display:flex;gap:10px}
& div{flex:1;position:relative;border-radius:18px;border:2px solid var(--sand);background:#fff;padding:36px 12px 0;cursor:pointer;transition:border-color .25s,transform .25s cubic-bezier(.3,1.6,.5,1),background .25s}
& div:active{transform:scale(.96)}
& i{position:absolute;left:12px;top:12px;width:18px;height:18px;border-radius:50%;border:2px solid var(--sand);transition:border-color .25s,box-shadow .25s}
& b{display:block;font-size:15px}
& span{font-size:12.5px;color:#8a7a62}
& div.on{border-color:var(--acc);background:#fff7f1}
& div.on i{border-color:var(--acc);box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 10px var(--acc)}`);
    add('live', 'l-check', 'Checkbox', 240, 36, 'LIVE. Tap: the box fills green and the tick draws itself.',
        `<div class="r" data-tg><s>${CK}</s><span>I agree to the terms</span></div>`,
        `& .r{display:flex;align-items:center;gap:12px;cursor:pointer;height:36px}
& s{width:26px;height:26px;border-radius:8px;border:2px solid var(--sand);background:#fff;display:grid;place-items:center;transition:background .25s,border-color .25s,transform .25s cubic-bezier(.3,1.8,.5,1)}
& path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s ease .08s}
& .r:active s{transform:scale(.85)}
& .r span{font-size:15px;font-weight:600}
& .r.on s{background:var(--sage);border-color:var(--sage)}
& .r.on path{stroke-dashoffset:0}`);

    /* ---------- Buttons ---------- */
    add('buttons', 'b-3d', 'Pressable 3D button', 170, 62, 'Chunky button with a hard shadow: pressing pushes it down into the shadow, release springs it back.',
        '<b>Continue</b>',
        `& b{position:absolute;left:0;right:0;top:0;height:54px;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:18px;background:var(--acc);color:#fff;display:flex;justify-content:center;align-items:center;font-size:18px;font-weight:800;cursor:pointer;box-shadow:0 7px 0 #b8451f;transition:transform .12s,box-shadow .12s}
& b:active{transform:translateY(6px);box-shadow:0 1px 0 #b8451f}`);
    add('buttons', 'b-copy', 'Copy button', 160, 48, 'Tap to copy: the label swaps to a green Copied with a check, tap again to reset.',
        '<div class="k" data-tg data-copy="https://motion.ui/share"><span class="a">Copy link</span><span class="b">Copied</span></div>',
        `& .k{position:absolute;inset:0;border-radius:24px;border:2px solid var(--ink);overflow:hidden;cursor:pointer;transition:background .3s,border-color .3s,transform .2s cubic-bezier(.3,1.6,.5,1)}
& .k:active{transform:scale(.94)}
& span{position:absolute;inset:0;display:grid;place-items:center;font-size:15px;font-weight:700;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& .b{transform:translateY(100%);opacity:0;color:#fff}
& .k.on{background:var(--sage);border-color:var(--sage)}
& .k.on .a{transform:translateY(-100%);opacity:0}
& .k.on .b{transform:none;opacity:1}`);

    /* ---------- Toggles ---------- */
    add('toggles', 't-pill', 'Labelled pill switch', 120, 44, 'Tap: the knob slides over the other label while the track changes colour.',
        '<div class="k" data-tg><i></i><span>OFF</span><span>ON</span></div>',
        `& .k{position:absolute;inset:0;border-radius:22px;background:var(--sand);cursor:pointer;transition:background .3s}
& span{position:absolute;top:0;height:44px;width:60px;display:grid;place-items:center;font-size:13px;font-weight:800;letter-spacing:.06em;color:#8a7a62;transition:color .3s}
& span:nth-of-type(1){left:0}& span:nth-of-type(2){right:0}
& i{position:absolute;left:4px;top:4px;width:56px;height:36px;border-radius:18px;background:#fff;box-shadow:0 3px 8px rgba(42,33,24,.25);transition:transform .4s cubic-bezier(.3,1.5,.5,1)}
& .k.on{background:var(--ink)}
& .k.on i{transform:translateX(52px)}
& .k.on span:nth-of-type(1){color:#9b8d74}
& .k:not(.on) span:nth-of-type(1){color:var(--ink)}
& .k.on span:nth-of-type(2){color:var(--ink)}
& .k:not(.on) span:nth-of-type(2){color:#8a7a62}`);
    add('toggles', 't-box', 'Bounce checkbox', 44, 44, 'Tap: the box pops, fills orange and the check draws in. Tap again to clear.',
        `<div class="k" data-tg>${CK.replace('width="16" height="16"', 'width="24" height="24"')}</div>`,
        `& .k{position:absolute;inset:2px;border-radius:12px;border:2.5px solid var(--ink);display:grid;place-items:center;cursor:pointer;transition:background .25s,border-color .25s}
& path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s ease .1s}
& .k.on{background:var(--acc);border-color:var(--acc);animation:$-b .4s cubic-bezier(.3,1.8,.5,1)}
& .k.on path{stroke-dashoffset:0}
@keyframes $-b{0%{transform:scale(.8)}60%{transform:scale(1.15)}100%{transform:scale(1)}}`);

    /* ---------- Sliders (native range: real dragging) ---------- */
    const RNG = (min: number, max: number, v: number) => `<input type="range" min="${min}" max="${max}" value="${v}">`;
    add('sliders', 's-rainbow', 'Rainbow slider', 250, 40, 'Drag: the thumb glides along a colour track and takes on the colour under it.',
        `<div class="w" data-rng>${RNG(0, 100, 50)}</div>`,
        `& .w{--v:50%;position:absolute;inset:0;display:grid;align-items:center}
& input{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:6px;outline:0;background:linear-gradient(90deg,#6ea4c8,#7d9a68,#f1bf4b,#e5663a,#8b5e83);cursor:pointer;touch-action:pan-y;margin:0}
& input::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:#fff;border:4px solid var(--ink);box-shadow:0 3px 8px rgba(42,33,24,.3);transition:transform .15s}
& input:active::-webkit-slider-thumb{transform:scale(1.2)}
& input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:4px solid var(--ink)}`);
    add('sliders', 's-temp', 'Temperature slider', 250, 70, 'Drag: the fill and the degree readout follow your finger.',
        `<div class="w" data-rng><div class="top"><span>Temperature</span><span class="v"><output>21</output>&deg;C</span></div>${RNG(16, 30, 21)}</div>`,
        `& .w{--v:35.7%}
& .top{display:flex;justify-content:space-between;font-weight:600;font-size:14px;margin-bottom:12px}
& .v{color:var(--acc);font-variant-numeric:tabular-nums}
& input{-webkit-appearance:none;appearance:none;width:100%;height:10px;border-radius:5px;outline:0;background:linear-gradient(90deg,var(--sky),var(--sun) calc(var(--v)*.6),var(--acc) var(--v),var(--sand) var(--v));cursor:pointer;touch-action:pan-y;margin:0}
& input::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 8px rgba(42,33,24,.35)}
& input::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#fff;border:0}`);

    /* ---------- Loaders (decorative, never respond to taps) ---------- */
    add('loaders', 'ld-pulse', 'Pulse dots', 86, 30, 'Three dots swell one after another in a soft wave.',
        '<i></i><i></i><i></i>',
        `& {display:flex;gap:10px;align-items:center;justify-content:center}
& i{width:16px;height:16px;border-radius:50%;background:var(--acc);animation:$-p 1.1s ease-in-out infinite}
& i:nth-child(2){animation-delay:.15s;background:var(--sun)}& i:nth-child(3){animation-delay:.3s;background:var(--sage)}
@keyframes $-p{0%,70%,100%{transform:scale(.55);opacity:.5}35%{transform:scale(1.15);opacity:1}}`);
    add('loaders', 'ld-bar', 'Sliding bar loader', 200, 10, 'A bright segment slides along a track while it stretches and shrinks.',
        '<i></i>',
        `& {border-radius:5px;background:var(--sand);overflow:hidden}
& i{position:absolute;top:0;bottom:0;left:0;width:40%;border-radius:5px;background:var(--acc);animation:$-s 1.5s cubic-bezier(.65,0,.35,1) infinite}
@keyframes $-s{0%{transform:translateX(-100%) scaleX(.5)}50%{transform:translateX(70%) scaleX(1.4)}100%{transform:translateX(260%) scaleX(.5)}}`);
    add('loaders', 'ld-skel', 'Skeleton card', 220, 80, 'Placeholder avatar and text lines with a light sweep passing over them.',
        '<i class="a"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i>',
        `& {overflow:hidden;border-radius:16px;background:#fff;border:1.5px solid var(--sand)}
& i{position:absolute;border-radius:8px;background:var(--sand);overflow:hidden}
& .a{left:14px;top:16px;width:46px;height:46px;border-radius:50%}
& .l1{left:74px;top:18px;width:110px;height:12px}& .l2{left:74px;top:38px;width:80px;height:10px}& .l3{left:74px;top:54px;width:124px;height:10px}
& i::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 20%,rgba(255,255,255,.8) 50%,transparent 80%);transform:translateX(-100%);animation:$-w 1.6s ease-in-out infinite}
@keyframes $-w{to{transform:translateX(100%)}}`);
    add('loaders', 'ld-ring', 'Gradient ring', 64, 64, 'A ring with a colour-fading tail spins at a steady pace.',
        '<i></i>',
        `& i{position:absolute;inset:4px;border-radius:50%;background:conic-gradient(from 0deg,transparent 0,var(--acc) 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 8px),#000 calc(100% - 7px));mask:radial-gradient(farthest-side,transparent calc(100% - 8px),#000 calc(100% - 7px));animation:$-r .9s linear infinite}
@keyframes $-r{to{transform:rotate(360deg)}}`);

    /* ---------- Progress (drag to set) ---------- */
    add('progress', 'p-percent', 'Upload bar with percent', 240, 54, 'Drag across the bar to set the value: the fill and the percent follow.',
        '<div class="top"><span>Uploading</span><b><em data-val>60</em>%</b></div><div class="tr"><div class="f"></div></div><i class="z" data-drag="h"></i>',
        `& .top{display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:10px}
& em{font-style:normal;color:var(--acc);font-variant-numeric:tabular-nums}
& .tr{height:14px;border-radius:7px;background:var(--sand);overflow:hidden}
& .f{height:100%;border-radius:7px;background:linear-gradient(90deg,var(--sun),var(--acc));transform-origin:0 0;transform:scaleX(var(--p,.6));transition:transform .15s}
& .z{position:absolute;inset:0;cursor:ew-resize;touch-action:none;z-index:9}`);
    add('progress', 'p-seg', 'Segment meter', 240, 30, 'Drag across it: segments light up one by one with a pop, five steps.',
        '<s class="s"><i></i><i></i><i></i><i></i><i></i></s><i class="z" data-drag="h" data-snap="5"></i>',
        `& .s{position:absolute;inset:0;display:flex;gap:6px}
& .s i{flex:1;border-radius:8px;background:var(--sand);transition:background .25s,transform .3s cubic-bezier(.3,1.8,.5,1)}
& .s i:nth-child(-n+2){background:var(--acc)}
&[data-q] .s i{background:var(--sand);transform:none}
&[data-q="1"] .s i:nth-child(-n+1),&[data-q="2"] .s i:nth-child(-n+2),&[data-q="3"] .s i:nth-child(-n+3),&[data-q="4"] .s i:nth-child(-n+4),&[data-q="5"] .s i:nth-child(-n+5){background:var(--acc);transform:scaleY(1.12)}
& .z{position:absolute;inset:0;cursor:ew-resize;touch-action:none;z-index:9}`);

    /* ---------- Cards ---------- */
    add('cards', 'c-profile', 'Profile card', 230, 112, 'Avatar, name and role. Tap Follow: it turns into a green Following chip.',
        '<i class="av"></i><b class="nm">Maya Chen</b><span class="rl">Product designer</span><div class="fb" data-tg><span>Follow</span><span>Following</span></div>',
        `& {border-radius:20px;background:#fff;border:1.5px solid var(--sand);box-shadow:0 14px 24px -16px rgba(42,33,24,.35)}
& .av{position:absolute;left:16px;top:14px;width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,var(--sun),var(--acc))}
& .nm{position:absolute;left:72px;right:10px;top:18px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& .rl{position:absolute;left:72px;right:10px;top:40px;font-size:13px;color:#8a7a62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& .fb{position:absolute;left:16px;right:16px;bottom:12px;height:32px;border-radius:16px;background:var(--ink);color:#fff;overflow:hidden;cursor:pointer;transition:background .3s,transform .2s cubic-bezier(.3,1.6,.5,1)}
& .fb:active{transform:scale(.96)}
& .fb span{position:absolute;inset:0;display:grid;place-items:center;font-size:14px;font-weight:700;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& .fb span:nth-child(2){transform:translateY(100%);opacity:0}
& .fb.on{background:var(--sage)}
& .fb.on span:nth-child(1){transform:translateY(-100%);opacity:0}
& .fb.on span:nth-child(2){transform:none;opacity:1}`);
    add('cards', 'c-price', 'Pricing card', 210, 156, 'Tap Monthly or Yearly: the price flips with a springy swap.',
        '<div class="sw"><b data-sel class="on m">Monthly</b><b data-sel class="y">Yearly</b></div><div class="p"><span class="pm">12</span><span class="py">99</span></div><small>per seat, billed in USD</small><div class="go">Choose plan</div>',
        `& {border-radius:22px;background:#fff;border:1.5px solid var(--sand);box-shadow:0 14px 24px -16px rgba(42,33,24,.35)}
& .sw{position:absolute;left:14px;right:14px;top:14px;height:34px;border-radius:17px;background:var(--sand);display:flex;padding:3px;gap:3px}
& .sw b{flex:1;display:grid;place-items:center;border-radius:14px;font-size:13px;color:#7a6a52;cursor:pointer;transition:background .3s,color .3s}
& .sw b.on{background:var(--ink);color:#fff}
& .p{position:absolute;left:0;right:0;top:58px;height:48px;overflow:hidden;text-align:center}
& .p span{position:absolute;inset:0;font-size:40px;font-weight:900;letter-spacing:-.03em;transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .3s}
& .py{transform:translateY(100%);opacity:0}
&:has(.y.on) .pm{transform:translateY(-100%);opacity:0}
&:has(.y.on) .py{transform:none;opacity:1}
& small{position:absolute;left:10px;right:10px;top:106px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;font-size:12px;color:#8a7a62}
& .go{position:absolute;left:14px;right:14px;bottom:14px;height:30px;border-radius:15px;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:700}`);
    add('cards', 'c-notice', 'Dismissable notice', 260, 76, 'Tap the cross: the notice slides away. Tap Undo to bring it back.',
        '<div class="c"><i class="ic"></i><b>New message</b><span>Maya sent you a file</span><u data-tg="up2">&times;</u></div><div class="un" data-tg="up2">Undo</div>',
        `& .c{position:absolute;inset:0;border-radius:18px;background:#fff;border:1.5px solid var(--sand);box-shadow:0 14px 24px -16px rgba(42,33,24,.4);transition:transform .45s cubic-bezier(.65,0,.35,1),opacity .35s}
& .ic{position:absolute;left:14px;top:18px;width:38px;height:38px;border-radius:12px;background:var(--acc)}
& b{position:absolute;left:66px;right:40px;top:16px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& span{position:absolute;left:66px;right:14px;top:38px;font-size:13px;color:#8a7a62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& u{position:absolute;right:10px;top:8px;width:28px;height:28px;display:grid;place-items:center;text-decoration:none;font-size:22px;color:#8a7a62;cursor:pointer;border-radius:50%}
& .un{position:absolute;left:0;right:0;top:24px;text-align:center;font-weight:700;font-size:15px;color:var(--acc);opacity:0;pointer-events:none;cursor:pointer;transition:opacity .3s .15s}
&.on .c{transform:translateX(110%) rotate(6deg);opacity:0;pointer-events:none}
&.on .un{opacity:1;pointer-events:auto}`);

    /* ---------- Navigation ---------- */
    const NV = (l: string, d: string, on = false) => `<div data-sel${on ? ' class="on"' : ''}>${ICO(d)}<span>${l}</span></div>`;
    add('navigation', 'n-bottom', 'Labelled bottom nav', 270, 60, 'Tap a tab: it widens into a pill and shows its label while the others shrink back.',
        NV('Home', '<path d="M3 11l9-8 9 8v9H3z"/>', true) + NV('Search', '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>') + NV('Saved', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>') + NV('Me', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>'),
        `& {display:flex;gap:4px;padding:6px;border-radius:30px;background:var(--ink)}
& div{flex:0 0 48px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:6px;color:#b9a98a;cursor:pointer;overflow:hidden;transition:flex-basis .45s cubic-bezier(.3,1.3,.5,1),background .3s,color .3s}
& span{font-size:13px;font-weight:700;max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s}
& div.on{flex:0 0 104px;background:var(--acc);color:#fff}
& div.on span{max-width:60px}`);
    add('navigation', 'n-pills', 'Category pills', 270, 40, 'Tap a pill: the dark highlight moves to it with a small bounce.',
        '<b data-sel class="on">All</b><b data-sel>Buttons</b><b data-sel>Cards</b><b data-sel>Charts</b>',
        `& {display:flex;gap:8px;align-items:center}
& b{min-width:0;flex:none;max-width:90px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:36px;padding:0 12px;display:block;line-height:36px;text-align:center;border-radius:18px;background:var(--sand);font-size:13.5px;font-weight:700;color:#7a6a52;cursor:pointer;transition:background .3s,color .3s,transform .3s cubic-bezier(.3,1.8,.5,1)}
& b:active{transform:scale(.92)}
& b.on{background:var(--ink);color:#fff}`);

    /* ---------- Inputs ---------- */
    add('inputs', 'i-pass', 'Password field', 250, 54, 'Type a password (dots by default). Tap Show to reveal it, Hide to cover it again.',
        '<div class="f"><input type="password" value="hunter2go" autocomplete="off" spellcheck="false"><b data-pw>Show</b></div>',
        `& .f{position:absolute;inset:0;border-radius:16px;border:2px solid var(--sand);background:#fff;transition:border-color .25s}
& .f:focus-within{border-color:var(--acc)}
& input{position:absolute;left:16px;right:64px;top:0;height:50px;border:0;outline:0;background:none;padding:0;font:600 16px inherit;color:var(--ink);letter-spacing:.04em}
& b{position:absolute;right:6px;top:8px;height:34px;padding:0 12px;display:grid;place-items:center;border-radius:12px;font-size:13px;color:var(--acc);cursor:pointer;transition:background .2s}
& b:active{background:#fdeee6}`);
    add('inputs', 'i-area', 'Text area with counter', 250, 112, 'Write a note: the character counter counts up and turns orange near the limit.',
        '<textarea maxlength="80" data-count placeholder="Say something kind" spellcheck="false"></textarea><span class="ct"><i>0</i>/80</span>',
        `& textarea{position:absolute;inset:0;width:100%;height:100%;resize:none;border-radius:16px;border:2px solid var(--sand);background:#fff;padding:12px 14px 30px;font:500 15px/1.4 inherit;color:var(--ink);outline:0;transition:border-color .25s}
& textarea:focus{border-color:var(--acc)}
& .ct{position:absolute;right:14px;bottom:9px;font-size:12px;font-weight:700;color:#9b8d74;font-variant-numeric:tabular-nums;pointer-events:none}
& .ct.hot{color:var(--acc)}`);

    /* ---------- Feedback ---------- */
    add('feedback', 'f-thumbs', 'Thumbs feedback', 130, 56, 'Tap thumbs up (green) or down (red): the chosen one fills with a pop.',
        `<div data-sel class="up">${ICO('<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1.5 2.5 4H19a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.7 17H7"/>')}</div><div data-sel class="dn">${ICO('<path d="M7 13V4H4v9zM7 13l4 8c2 0 3-1.5 2.5-4H19a2 2 0 0 0 2-2.4l-1.3-6A2 2 0 0 0 17.7 7H7"/>')}</div>`,
        `& {display:flex;gap:14px}
& div{width:56px;height:56px;border-radius:50%;border:2px solid var(--sand);background:#fff;display:grid;place-items:center;color:#8a7a62;cursor:pointer;transition:background .25s,color .25s,border-color .25s,transform .3s cubic-bezier(.3,1.8,.5,1)}
& div:active{transform:scale(.88)}
& div.on{color:#fff;transform:scale(1.08)}
& .up.on{background:var(--sage);border-color:var(--sage)}
& .dn.on{background:#d9503a;border-color:#d9503a}
& div.on svg{fill:currentColor}`);
    add('feedback', 'f-vote', 'Upvote counter', 64, 124, 'Tap the arrows: the number bumps up or down.',
        '<b data-step="1">&#9650;</b><span class="n">12</span><b data-step="-1">&#9660;</b>',
        `& {display:flex;flex-direction:column;align-items:center;justify-content:space-between;border-radius:32px;background:var(--sand);padding:6px 0}
& b{width:48px;height:36px;display:grid;place-items:center;border-radius:18px;font-size:16px;color:var(--ink);cursor:pointer;user-select:none;transition:background .2s,transform .15s}
& b:active{transform:scale(.86);background:#fff}
& .n{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}
& .n.bump{animation:$-b .3s cubic-bezier(.3,1.8,.5,1)}
@keyframes $-b{0%{transform:scale(.6)}100%{transform:scale(1)}}`);
    add('feedback', 'f-snack', 'Snackbar with undo', 260, 52, 'Item deleted bar. Tap Undo: the message changes to Restored in green.',
        '<div class="c"><span class="a">Item deleted</span><span class="b">Item restored</span><u data-tg="up2">Undo</u></div>',
        `& .c{position:absolute;inset:0;border-radius:14px;background:var(--ink);color:#fff;overflow:hidden;transition:background .3s}
& span{position:absolute;left:18px;right:84px;top:0;height:52px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;font-size:14px;font-weight:600;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .25s}
& .b{transform:translateY(100%);opacity:0}
& u{position:absolute;right:6px;top:8px;height:36px;padding:0 14px;display:grid;place-items:center;text-decoration:none;font-size:14px;font-weight:800;color:var(--sun);cursor:pointer;border-radius:10px}
&.on .c{background:#4d6b3c}
&.on .a{transform:translateY(-100%);opacity:0}
&.on .b{transform:none;opacity:1}
&.on u{opacity:0;pointer-events:none}`);

    /* ---------- Text & backdrops (static, editable) ---------- */
    add('text', 'tx-title', 'Headline', 270, 76, 'Large bold headline. Edit the words from the Edit text button.',
        '<h1>Your headline</h1>', `& h1{font-size:30px;font-weight:900;letter-spacing:-.035em;line-height:1.1;max-height:66px;overflow:hidden;overflow-wrap:anywhere}`);
    add('text', 'tx-sub', 'Subtitle', 270, 48, 'Medium subtitle in a softer ink.',
        '<h2>A short supporting line</h2>', `& h2{font-size:17px;font-weight:600;color:#6a5a44;line-height:1.3;max-height:44px;overflow:hidden;overflow-wrap:anywhere}`);
    add('text', 'tx-body', 'Paragraph', 270, 96, 'Body text block. Edit it to write your own copy.',
        '<p>Write your own paragraph here. Tap the element, then Edit text, and replace this with real copy for your screen.</p>',
        `& p{font-size:15px;line-height:1.5;color:#4a3d2c;overflow:hidden;max-height:96px;overflow-wrap:anywhere}`);
    add('text', 'tx-cap', 'Caption label', 270, 20, 'Small uppercase caption with wide tracking.',
        '<p>Featured collection</p>', `& p{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`);
    add('text', 'tx-badge', 'Badge', 84, 30, 'Small rounded badge for status or counts.',
        '<b>New</b>', `& b{position:absolute;inset:0;border-radius:15px;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:800;letter-spacing:.03em;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`);
    add('text', 'tx-glow', 'Glow headline', 250, 56, 'Bold headline with a slow breathing glow behind it. Decorative: it never responds to taps.',
        '<h1>Glow up</h1>',
        `& h1{font-size:40px;font-weight:900;letter-spacing:-.035em;line-height:56px;text-align:center;color:var(--ink);animation:$-g 2.6s ease-in-out infinite}
@keyframes $-g{0%,100%{text-shadow:0 0 0 rgba(229,102,58,0)}50%{text-shadow:0 0 22px rgba(229,102,58,.8),0 0 4px rgba(241,191,75,.9)}}`);

    /* ---------- Charts ---------- */
    add('charts', 'ch-gauge', 'Gauge', 200, 146, 'Half-circle gauge. Drag across it: the arc fills and the needle swings with the number.',
        '<svg viewBox="0 0 200 110" width="200" height="110"><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="#e6d9bd" stroke-width="16" stroke-linecap="round"/><path class="a" d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="#e5663a" stroke-width="16" stroke-linecap="round" pathLength="1"/><g class="n"><path d="M100 100L100 34" stroke="#2a2118" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#2a2118"/></g></svg><div class="v"><em data-val>60</em><small>%</small></div><i class="z" data-drag="h"></i>',
        `& svg{position:absolute;left:0;top:0}
& .a{stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--p,.6));transition:stroke-dashoffset .12s}
& .n{transform-origin:100px 100px;transform:rotate(calc(var(--p,.6)*180deg - 90deg));transition:transform .12s}
& .v{position:absolute;left:0;right:0;top:112px;text-align:center;font-weight:900;font-size:26px;font-variant-numeric:tabular-nums}
& em{font-style:normal}& small{font-size:14px;margin-left:2px;color:#8a7a62}
& .z{position:absolute;inset:0;cursor:ew-resize;touch-action:none;z-index:9}`);
    const HR = (l: string, v: number, on = false) => `<div data-sel${on ? ' class="on"' : ''}><span>${l}</span><s><i style="width:${v}%"></i></s><b>${v}</b></div>`;
    add('charts', 'ch-hbars', 'Horizontal bars', 250, 112, 'Tap a row: its bar turns orange and its value is highlighted.',
        HR('Design', 82, true) + HR('Motion', 64) + HR('Code', 41),
        `& {display:flex;flex-direction:column;gap:12px;justify-content:center}
& div{display:flex;align-items:center;gap:10px;cursor:pointer;height:28px}
& span{width:54px;font-size:13px;font-weight:700}
& s{flex:1;height:12px;border-radius:6px;background:var(--sand);overflow:hidden}
& i{display:block;height:100%;border-radius:6px;background:#a99677;transition:background .3s,transform .5s cubic-bezier(.3,1.4,.5,1);transform-origin:0 0}
& b{width:26px;text-align:right;font-size:13px;color:#a99677;transition:color .3s}
& div.on i{background:var(--acc)}& div.on b{color:var(--ink)}& div:active i{transform:scaleX(.96)}`);

    /* ---------- Sheets & menus ---------- */
    add('surfaces', 'sf-modal', 'Modal dialog', 260, 200, 'Tap Open dialog: the screen dims and a card pops up. Tap Got it or the dimmed area to close.',
        '<div class="b" data-tg="up2">Open dialog</div><div class="d" data-tg="up2"></div><div class="m"><b>Save changes?</b><p>Your edits will be kept on this device.</p><div class="g" data-tg="up2">Got it</div></div>',
        `& {border-radius:20px;background:#fff;border:1.5px dashed var(--sand);overflow:hidden}
& .b{position:absolute;left:50%;top:14px;transform:translateX(-50%);height:42px;padding:0 20px;display:grid;place-items:center;border-radius:21px;background:var(--ink);color:#fff;font-weight:700;font-size:14px;cursor:pointer;white-space:nowrap}
& .d{position:absolute;inset:0;background:rgba(42,33,24,.5);opacity:0;pointer-events:none;transition:opacity .3s;cursor:pointer}
& .m{position:absolute;left:24px;right:24px;top:56px;padding:16px;border-radius:20px;background:#fff;box-shadow:0 20px 36px -12px rgba(42,33,24,.5);transform:scale(.7) translateY(30px);opacity:0;pointer-events:none;transition:transform .4s cubic-bezier(.3,1.5,.5,1),opacity .25s}
& .m b{display:block;font-size:17px;margin-bottom:6px}
& .m p{font-size:13.5px;line-height:1.4;color:#6a5a44;margin-bottom:14px}
& .g{height:38px;border-radius:19px;background:var(--acc);color:#fff;display:grid;place-items:center;font-weight:700;font-size:14px;cursor:pointer}
&.on .d{opacity:1;pointer-events:auto}
&.on .m{transform:none;opacity:1;pointer-events:auto}`);
    add('surfaces', 'sf-action', 'Action sheet', 250, 210, 'Tap Actions: a sheet rises with options, tap Cancel or the dim to close.',
        '<div class="b" data-tg="up2">Actions</div><div class="d" data-tg="up2"></div><div class="s"><p>Share</p><p>Rename</p><p class="x">Delete</p><div class="c" data-tg="up2">Cancel</div></div>',
        `& {border-radius:20px;background:#fff;border:1.5px dashed var(--sand);overflow:hidden}
& .b{position:absolute;left:50%;top:14px;transform:translateX(-50%);height:40px;padding:0 20px;display:grid;place-items:center;border-radius:20px;background:var(--acc);color:#fff;font-weight:700;font-size:14px;cursor:pointer}
& .d{position:absolute;inset:0;background:rgba(42,33,24,.45);opacity:0;pointer-events:none;transition:opacity .3s;cursor:pointer}
& .s{position:absolute;left:10px;right:10px;bottom:10px;padding:6px;border-radius:20px;background:#fff;box-shadow:0 -10px 30px -10px rgba(42,33,24,.4);transform:translateY(120%);transition:transform .45s cubic-bezier(.3,1.2,.5,1)}
& .s p{height:38px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;border-radius:12px;cursor:pointer}
& .s p:hover{background:var(--cream)}& .s .x{color:#c8442a}
& .c{margin-top:4px;height:38px;border-radius:12px;background:var(--sand);display:grid;place-items:center;font-weight:700;font-size:14px;cursor:pointer}
&.on .d{opacity:1;pointer-events:auto}
&.on .s{transform:none}`);

    for (const it of ITEMS.slice(before)) (it as any).real = true;
}
