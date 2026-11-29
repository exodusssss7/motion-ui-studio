import type { Add } from './types';
import { ITEMS } from './library';

/* Round 4: Paper UI library. Paper-craft controls: buttons, toggles, inputs, tabs, cards. Uses shared data-tg / data-sel / data-step behaviours. */
const HAND = '"Segoe Print","Bradley Hand","Marker Felt","Comic Sans MS",cursive';
const GRAIN = 'background-image:repeating-linear-gradient(0deg,rgba(120,90,40,.04) 0 1px,transparent 1px 3px)';
const SH = '0 1px 0 #fff inset,0 3px 0 #d6c59c,0 9px 10px -4px rgba(60,40,10,.45)';
const ZIG = (n: number, d = 6) => { const pts = ['0 0', '100% 0']; for (let i = n; i >= 0; i--) pts.push(`${(i * 100 / n).toFixed(2)}% ${i % 2 ? '100%' : `calc(100% - ${d}px)`}`); return `polygon(${pts.join(',')})`; };

export function libH(add: Add) {
    const before = ITEMS.length;
    /* ---------- Buttons ---------- */
    add('paper', 'pp-btn', 'Paper button', 190, 62, 'Cream paper button with a stacked-sheet edge. Pressing pushes it flat into the page, release springs it back.',
        '<b>Get started</b>',
        `& b{position:absolute;left:0;right:0;top:0;height:52px;display:grid;place-items:center;border-radius:12px;background:#fbf5e6;${GRAIN};border:1.5px solid #e3d5b5;box-shadow:${SH};font-size:17px;font-weight:700;cursor:pointer;transition:transform .12s,box-shadow .12s}
&:active b{transform:translateY(3px);box-shadow:0 1px 0 #fff inset,0 0 0 #d6c59c,0 2px 3px -2px rgba(60,40,10,.4)}`);
    add('paper', 'pp-btn-kraft', 'Kraft paper button', 190, 62, 'Brown kraft-paper button with a stitched dashed border. Press to push it down.',
        '<b>Add to bag</b>',
        `& b{position:absolute;left:0;right:0;top:0;height:52px;display:grid;place-items:center;border-radius:12px;background:#c99a62;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 2px,transparent 2px 5px);box-shadow:0 3px 0 #94683a,0 9px 10px -4px rgba(60,40,10,.5);color:#fff8ea;font-size:17px;font-weight:700;cursor:pointer;transition:transform .12s,box-shadow .12s;text-shadow:0 1px 0 rgba(0,0,0,.2)}
& b::before{content:"";position:absolute;inset:5px;border:1.5px dashed rgba(255,248,234,.7);border-radius:8px;pointer-events:none}
&:active b{transform:translateY(3px);box-shadow:0 0 0 #94683a,0 2px 3px -2px rgba(60,40,10,.4)}`);
    add('paper', 'pp-btn-torn', 'Torn-edge button', 200, 60, 'Button with a ragged torn bottom edge, like a ripped strip. Press to nudge it down.',
        '<b>Read more</b>',
        `& b{position:absolute;inset:0 0 4px;display:grid;place-items:center;padding-bottom:6px;background:#fffaf0;${GRAIN};clip-path:${ZIG(22)};filter:drop-shadow(0 4px 3px rgba(40,30,10,.3));font-size:17px;font-weight:700;cursor:pointer;transition:transform .12s}
&:active b{transform:translateY(2px)}`);
    add('paper', 'pp-btn-fold', 'Dog-ear save button', 200, 62, 'Paper button with a folded corner. Tap to save: the corner folds down and the label changes.',
        '<div class="b" data-tg="up2"><span class="a">Save</span><span class="d">Saved</span><i></i></div>',
        `& .b{position:absolute;inset:0 0 4px;background:#fbf5e6;${GRAIN};border:1.5px solid #e3d5b5;border-radius:12px 12px 4px 12px;box-shadow:${SH};display:grid;place-items:center;font-size:17px;font-weight:700;cursor:pointer;overflow:hidden}
& span{grid-area:1/1;transition:opacity .25s,transform .3s}& .d{opacity:0;transform:translateY(10px);color:#2f7a45}
& i{position:absolute;right:0;bottom:0;width:14px;height:14px;background:linear-gradient(315deg,#f3ead2 50%,#d9c99e 50%);box-shadow:-2px -2px 3px rgba(60,40,10,.2);transition:width .3s cubic-bezier(.3,1.6,.5,1),height .3s cubic-bezier(.3,1.6,.5,1)}
&.on .a{opacity:0;transform:translateY(-10px)}&.on .d{opacity:1;transform:none}&.on i{width:30px;height:30px}`);
    add('paper', 'pp-btn-stamp', 'Rubber-stamp button', 200, 62, 'Paper button. Tap and a red rubber-stamp mark thumps onto it, tap again to wipe it.',
        '<div class="b" data-tg="up2"><span>Approve</span><em>APPROVED</em></div>',
        `& .b{position:absolute;inset:0 0 4px;background:#fffaf0;${GRAIN};border:1.5px solid #e3d5b5;border-radius:10px;box-shadow:${SH};display:grid;place-items:center;font-size:17px;font-weight:700;cursor:pointer;overflow:hidden}
& span{grid-area:1/1;transition:opacity .2s}
& em{grid-area:1/1;font-style:normal;font-size:16px;letter-spacing:2px;font-weight:800;color:#c8321f;border:2.5px solid #c8321f;border-radius:6px;padding:3px 10px;opacity:0;transform:rotate(-8deg) scale(2.2)}
&.on span{opacity:.25}&.on em{opacity:.85;transform:rotate(-8deg) scale(1);transition:transform .22s cubic-bezier(.3,1.8,.5,1),opacity .15s}`);
    add('paper', 'pp-btn-tape', 'Taped label button', 200, 62, 'Paper tag button held with a washi-tape strip. Press to push it down.',
        '<b>Download<i></i></b>',
        `& b{position:absolute;left:4px;right:4px;top:8px;height:46px;display:grid;place-items:center;background:#fffdf3;${GRAIN};box-shadow:0 3px 0 #ddd0ad,0 8px 8px -4px rgba(60,40,10,.4);font-size:16px;font-weight:700;cursor:pointer;transform:rotate(-1.5deg);transition:transform .12s}
& i{position:absolute;left:50%;top:-10px;width:46px;height:18px;margin-left:-23px;background:rgba(255,205,215,.85);transform:rotate(3deg);box-shadow:0 1px 2px rgba(0,0,0,.15);background-image:repeating-linear-gradient(90deg,transparent 0 5px,rgba(255,255,255,.4) 5px 7px)}
&:active b{transform:rotate(0) translateY(2px)}`);
    add('paper', 'pp-btn-icon', 'Paper round button', 74, 80, 'Round paper heart button. Tap to like: it turns red with a pop.',
        '<div class="b" data-tg="up2"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="currentColor"/></svg></div>',
        `& .b{position:absolute;left:5px;top:0;width:64px;height:64px;border-radius:50%;background:#fbf5e6;${GRAIN};border:1.5px solid #e3d5b5;box-shadow:${SH};display:grid;place-items:center;color:#d9c9a3;cursor:pointer;transition:color .25s,transform .12s}
& .b:active{transform:translateY(3px)}&.on .b{color:#d93a3a}&.on svg{animation:ms-pop .4s}`);
    /* ---------- Toggles & selection ---------- */
    add('paper', 'pp-toggle', 'Paper toggle', 80, 44, 'Paper switch: a cut-out paper knob slides across a recessed track and the track turns green.',
        '<div class="t" data-tg><i></i></div>',
        `& .t{position:absolute;left:0;top:0;width:76px;height:40px;border-radius:20px;background:#e7dcc0;box-shadow:inset 0 3px 5px rgba(60,40,10,.35);cursor:pointer;transition:background .3s}
& i{position:absolute;left:4px;top:4px;width:32px;height:32px;border-radius:50%;background:#fffaf0;${GRAIN};box-shadow:0 3px 5px rgba(60,40,10,.4);transition:left .3s cubic-bezier(.3,1.5,.5,1)}
& .t.on{background:#8dbb7b}& .t.on i{left:40px}`);
    add('paper', 'pp-check', 'Pencil checkbox', 240, 36, 'Paper checkbox. Tap: a pencil tick is drawn inside and the label gets crossed out.',
        '<div class="r" data-tg><s><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 12.5l5 5L20 6" fill="none" stroke="#3a3a4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></s><span>Pack the camera</span></div>',
        `& .r{display:flex;align-items:center;gap:12px;height:36px;cursor:pointer}
& s{width:28px;height:28px;border-radius:6px;background:#fffaf0;border:2px solid #cdbb90;display:grid;place-items:center;box-shadow:0 2px 0 #d6c59c}
& path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s ease}
& span{font-size:16px;font-weight:600;text-decoration:line-through transparent;transition:color .3s,text-decoration-color .3s}
& .r.on path{stroke-dashoffset:0}& .r.on span{color:#8a8478;text-decoration-color:#3a3a4a}`);
    add('paper', 'pp-radio', 'Paper radio cards', 270, 96, 'Two paper cards. Tap one: it lifts, gets a pressed-in dot and a coloured edge.',
        '<div data-sel class="on"><i></i><b>Basic</b><span>Free</span></div><div data-sel><i></i><b>Pro</b><span>9 a month</span></div>',
        `& {display:flex;gap:12px}
& div{flex:1;position:relative;padding:38px 14px 0;background:#fbf5e6;${GRAIN};border-radius:6px;box-shadow:0 3px 0 #d6c59c,0 6px 8px -4px rgba(60,40,10,.35);border-top:4px solid #e3d5b5;cursor:pointer;transition:transform .25s cubic-bezier(.3,1.6,.5,1),border-color .25s}
& i{position:absolute;left:14px;top:14px;width:18px;height:18px;border-radius:50%;background:#efe4c8;box-shadow:inset 0 2px 3px rgba(60,40,10,.4)}
& b{display:block;font-size:16px}& span{font-size:13px;color:#8a7a62}
& div.on{transform:translateY(-4px);border-top-color:#e5663a}& div.on i{background:#e5663a;box-shadow:inset 0 2px 3px rgba(0,0,0,.3)}`);
    add('paper', 'pp-tabs', 'Folder tabs', 280, 74, 'Manila folder tabs. Tap a tab: it comes to the front and the others sit behind.',
        '<b data-sel class="on">Inbox</b><b data-sel>Sent</b><b data-sel>Drafts</b><i></i>',
        `& {padding-top:6px}
& b{position:relative;display:inline-block;width:88px;height:34px;margin-right:-8px;line-height:34px;text-align:center;font-size:14px;font-weight:700;background:#e3cf9e;border-radius:10px 10px 0 0;box-shadow:inset 0 -4px 5px -3px rgba(60,40,10,.3);cursor:pointer;vertical-align:top;color:#7a6a48;transition:background .2s,color .2s}
& b.on{background:#f3e3b4;color:var(--ink);z-index:2;box-shadow:none;height:38px;margin-top:-4px;line-height:40px}
& i{position:absolute;left:0;right:0;top:40px;height:24px;background:#f3e3b4;border-radius:0 8px 8px 8px;box-shadow:0 5px 6px -3px rgba(60,40,10,.35)}`);
    add('paper', 'pp-chips', 'Paper tag chips', 270, 44, 'Luggage-tag shaped chips with a punched hole. Tap to select: the tag fills with colour.',
        '<b data-tg>Travel</b><b data-tg class="on">Food</b><b data-tg>Work</b>',
        `& {display:flex;gap:8px;align-items:center}
& b{flex:none;max-width:100px;height:38px;padding:0 14px 0 26px;position:relative;line-height:38px;font-size:14px;font-weight:700;background:#fbf5e6;border:1.5px solid #e3d5b5;clip-path:polygon(0 50%,12px 0,100% 0,100% 100%,12px 100%);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .25s,color .25s}
& b::before{content:"";position:absolute;left:11px;top:15px;width:7px;height:7px;border-radius:50%;background:#c9bb98;box-shadow:inset 0 1px 1px rgba(0,0,0,.3)}
& b.on{background:#e5663a;border-color:#e5663a;color:#fff}`);
    /* ---------- Inputs ---------- */
    add('paper', 'pp-input', 'Paper input field', 260, 56, 'Text field cut from paper with a pencil underline. Tap and type; the underline turns blue on focus.',
        '<input type="text" value="" placeholder="Your name"><u></u>',
        `& input{position:absolute;inset:0 0 4px;width:100%;height:52px;padding:0 16px;font:600 16px/1 inherit;font-family:inherit;color:var(--ink);background:#fffaf0;${GRAIN};border:1.5px solid #e3d5b5;border-radius:6px;box-shadow:inset 0 3px 5px -2px rgba(60,40,10,.3);outline:none}
& input::placeholder{color:#b3a283;font-family:${HAND}}
& u{position:absolute;left:12px;right:12px;bottom:10px;height:2px;background:#2f6fb0;transform:scaleX(0);transform-origin:0;transition:transform .35s;pointer-events:none}
& input:focus ~ u{transform:scaleX(1)}`);
    add('paper', 'pp-search', 'Paper search bar', 270, 52, 'Search bar on a strip of paper with a pencil magnifier. Tap and type.',
        '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#7a6a48" stroke-width="2.4"/><path d="M15 15l6 6" stroke="#7a6a48" stroke-width="2.4" stroke-linecap="round"/></svg><input type="text" value="" placeholder="Search notes">',
        `& svg{position:absolute;left:16px;top:16px;z-index:1}
& input{width:100%;height:48px;padding:0 16px 0 46px;font-size:16px;font-weight:600;font-family:inherit;color:var(--ink);background:#fbf5e6;${GRAIN};border:1.5px solid #e3d5b5;border-radius:24px;box-shadow:${SH};outline:none}
& input::placeholder{color:#b3a283}`);
    add('paper', 'pp-stepper', 'Paper stepper', 200, 58, 'Quantity stepper on two paper tabs. Tap minus or plus to change the number.',
        '<b data-step="-1">&minus;</b><span class="n">2</span><b data-step="1">+</b>',
        `& {display:flex;align-items:center;justify-content:space-between}
& b{width:52px;height:48px;display:grid;place-items:center;font-size:26px;font-weight:700;background:#fbf5e6;border:1.5px solid #e3d5b5;border-radius:10px;box-shadow:${SH};cursor:pointer;user-select:none;transition:transform .12s,box-shadow .12s}
& b:active{transform:translateY(3px);box-shadow:0 1px 0 #fff inset,0 0 0 #d6c59c}
& .n{font-size:26px;font-weight:800;min-width:44px;text-align:center;font-family:${HAND}}.n.bump{animation:ms-pop .3s}`);
    /* ---------- Progress, cards, feedback, navigation ---------- */
    add('paper', 'pp-progress', 'Paper progress bar', 260, 40, 'Progress strip made of a torn paper fill on a recessed track. Tap to move it between 30% and 85%.',
        '<div class="t" data-tg="up2"><div class="f"></div><em>Uploading</em></div>',
        `& .t{position:absolute;left:0;right:0;top:4px;height:32px;border-radius:16px;background:#e7dcc0;box-shadow:inset 0 3px 5px rgba(60,40,10,.3);overflow:hidden;cursor:pointer}
& .f{position:absolute;left:0;top:0;bottom:0;width:30%;background:#fffaf0;${GRAIN};clip-path:polygon(0 0,100% 0,calc(100% - 5px) 25%,100% 50%,calc(100% - 5px) 75%,100% 100%,0 100%);box-shadow:0 0 6px rgba(60,40,10,.3);transition:width .7s cubic-bezier(.3,1,.5,1)}
& em{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:700;color:#6a5a44}
&.on .f{width:85%}`);
    add('paper', 'pp-card', 'Paper card', 260, 150, 'Layered paper card (two sheets underneath). Tap: the top sheet lifts and tilts.',
        '<div class="g" data-tg="up2"><i></i><i></i><div class="c"><b>Weekend trip</b><span>3 days, 2 friends, 1 tent</span></div></div>',
        `& .g{position:absolute;inset:0;cursor:pointer}
& i{position:absolute;inset:10px 8px 0;background:#f1e6cb;border-radius:8px;box-shadow:0 2px 4px rgba(60,40,10,.2)}
& i:nth-child(1){transform:rotate(-2.5deg)}& i:nth-child(2){transform:rotate(1.8deg);background:#f6edd6}
& .c{position:absolute;inset:0 0 10px;background:#fffaf0;${GRAIN};border-radius:8px;padding:24px 20px;box-shadow:0 8px 12px -6px rgba(60,40,10,.4);transition:transform .4s cubic-bezier(.3,1.6,.5,1)}
& b{display:block;font-size:20px;margin-bottom:8px}& span{font-size:14px;color:#7a6a48}
&.on .c{transform:translateY(-6px) rotate(-1.5deg)}`);
    add('paper', 'pp-toast', 'Sticky toast', 260, 70, 'Notification on a yellow sticky note. Tap to dismiss it with a flick; tap again to bring it back.',
        '<div class="n" data-tg="up2"><b>Saved</b><span>Your page is on the shelf.</span></div>',
        `& .n{position:absolute;inset:4px 4px 8px;background:linear-gradient(170deg,#ffe98a,#ffd95a);padding:12px 16px;box-shadow:0 8px 10px -6px rgba(60,40,0,.5);transform:rotate(-1.5deg);cursor:pointer;transition:transform .5s cubic-bezier(.5,0,.5,1),opacity .4s;border-bottom-right-radius:24px 8px}
& b{display:block;font-family:${HAND};font-size:16px;margin-bottom:2px}& span{font-size:13px;color:#6a5a28}
&.on .n{transform:translate(120px,-30px) rotate(24deg);opacity:0}`);
    add('paper', 'pp-nav', 'Paper tab bar', 280, 70, 'Bottom tab bar on a strip of paper. Tap a tab: a paper pill slides under it.',
        '<b data-sel class="on"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9H4z"/></svg><span>Home</span></b><b data-sel><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg><span>Find</span></b><b data-sel><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg><span>Me</span></b>',
        `& {display:flex;align-items:center;justify-content:space-around;background:#fbf5e6;${GRAIN};border-radius:18px;box-shadow:${SH};padding:6px;clip-path:none}
& b{flex:1;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:14px;cursor:pointer;color:#a8987a;transition:background .25s,color .25s,box-shadow .25s}
& b span{font-size:11px;font-weight:700}
& b.on{background:#fffefa;color:var(--ink);box-shadow:inset 0 0 0 1.5px #e3d5b5,0 3px 0 #d6c59c}`);
    add('paper', 'pp-todo', 'Paper checklist', 240, 190, 'Lined paper to-do list. Tap a line to tick it with a pen strike, tap again to undo.',
        '<h4>To do</h4><p data-tg><u></u>Wash the car</p><p data-tg class="on"><u></u>Send invoice</p><p data-tg><u></u>Book tickets</p><p data-tg><u></u>Water plants</p>',
        `& {border-radius:6px;background:#fffdf6;background-image:repeating-linear-gradient(180deg,transparent 0 31px,#cfe0ee 31px 32px);background-position:0 8px;box-shadow:0 10px 18px -10px rgba(40,30,20,.5);padding:8px 16px;overflow:hidden}
& h4{font-family:${HAND};font-size:20px;height:32px;line-height:30px}
& p{display:flex;align-items:center;gap:10px;height:32px;font-family:${HAND};font-size:16px;cursor:pointer;position:relative;white-space:nowrap;transition:color .3s}
& u{flex:none;width:16px;height:16px;border:2px solid #4a4036;border-radius:3px;position:relative;text-decoration:none}
& u::after{content:"";position:absolute;left:3px;top:-5px;width:6px;height:13px;border:solid #2f6fb0;border-width:0 3px 3px 0;transform:rotate(40deg) scale(0);transition:transform .25s cubic-bezier(.3,1.8,.5,1)}
& p::before{content:"";position:absolute;left:26px;top:50%;height:2px;width:0;background:#2f6fb0;transition:width .35s ease}
& p.on{color:#7a7468}& p.on::before{width:calc(100% - 40px)}& p.on u::after{transform:rotate(40deg) scale(1)}`);
    add('paper', 'pp-envelope', 'Envelope subscribe', 260, 180, 'Envelope with a letter. Tap: the flap opens and the letter slides up.',
        '<div class="e" data-tg="up2"><div class="l"><b>Join the list</b><p>One email a week.</p></div><div class="k"></div><div class="f"></div><div class="w"></div></div>',
        `& .e{position:absolute;left:10px;right:10px;bottom:6px;height:120px;background:#efd9a8;border-radius:4px 4px 8px 8px;cursor:pointer;box-shadow:0 10px 14px -8px rgba(40,30,20,.5)}
& .l{position:absolute;left:14px;right:14px;top:6px;height:100px;background:#fffefa;border-radius:4px;padding:12px;font-family:${HAND};transform:translateY(8px);transition:transform .5s cubic-bezier(.3,1.2,.5,1) .15s;z-index:1}
& .l b{display:block;font-size:16px;margin-bottom:6px}& .l p{font-size:13px;color:#6a5a44}
& .k{position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,#e3c88b,#ebd49e,#e3c88b);border-radius:4px 4px 8px 8px;clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)}
& .f{position:absolute;left:0;right:0;top:0;height:74px;z-index:3;background:#dcc07e;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .45s ease,background .3s}
& .w{position:absolute;left:50%;top:50px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:#c8442a;z-index:4;box-shadow:inset -2px -2px 4px rgba(0,0,0,.3);transition:opacity .3s}
&.on .f{transform:rotateX(180deg) translateY(-1px);z-index:0;background:#c9ad6a}&.on .w{opacity:0}&.on .l{transform:translateY(-62px)}`);
    for (const it of ITEMS.slice(before)) (it as any).real = true;
}
