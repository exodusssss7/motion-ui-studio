import { ITEMS } from './library';

/* Real behaviour for items that used to only loop. Same visuals, state-driven instead of timed. */
const strip = (css: string) => css
    .replace(/@keyframes [^{]+\{(?:[^{}]*\{[^}]*\})*[^{}]*\}/g, '')
    .replace(/animation(-timing-function)?:[^;}]*;?/g, '');

export function rep(id: string, html: string | null, extra: string, keep = true) {
    const it: any = ITEMS.find(i => i.id === id);
    if (!it) throw new Error('missing item ' + id);
    const root = '.u-' + id;
    if (html !== null) it.html = html;
    it.css = (keep ? strip(it.css) : '') + '\n' + extra.replace(/&/g, root).replace(/\$/g, id);
    it.real = true;
    it.desc = it.desc.replace(/ ?\d+(\.\d+)?s (loop|ping-pong)\.?$/, '').replace(/\.$/, '') + '. Interactive.';
}

export function aug(id: string, extra: string) {
    const it: any = ITEMS.find(i => i.id === id);
    it.css += '\n' + extra.replace(/&/g, '.u-' + id).replace(/\$/g, id);
    it.real = true;
}

export function libF() {
    const STAR = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="currentColor"/></svg>';
    /* toggles */
    rep('sunmoon', '<div class="k" data-tg><div class="n"></div><i></i></div>',
        '& .k{cursor:pointer}& .n{transition:opacity .5s}& i{transition:transform .5s cubic-bezier(.65,0,.35,1),background .5s}& .k.on .n{opacity:1}& .k.on i{transform:translateX(44px);background:#e9e4d0}');
    rep('squish', '<div class="k" data-tg><i></i></div>',
        '& .k{cursor:pointer;transition:background .3s}& i{transition:transform .45s cubic-bezier(.3,1.5,.5,1)}& .k.on{background:var(--acc)}& .k.on i{transform:translateX(38px)}& .k:not(.on):active i{transform:scaleX(1.55)}& .k.on:active i{transform:translateX(24px) scaleX(1.55)}');
    rep('tick', null,
        '& .k{cursor:pointer;transition:background .3s}& i{transition:transform .4s cubic-bezier(.65,0,.35,1)}& path{transition:stroke-dashoffset .4s ease .12s}& .k.on{background:var(--sage)}& .k.on i{transform:translateX(40px)}& .k.on path{stroke-dashoffset:0}');
    ITEMS.find(i => i.id === 'tick')!.html = ITEMS.find(i => i.id === 'tick')!.html.replace('class="k"', 'class="k" data-tg');
    rep('seg', '<div class="k"><i></i><span data-sel class="on">Day</span><span data-sel>Week</span><span data-sel>Month</span></div>',
        '& span{cursor:pointer;transition:color .2s;color:#8a7d6a}& span.on{color:var(--ink)}& i{transition:transform .45s cubic-bezier(.3,1.3,.5,1)}& .k:has(span:nth-of-type(2).on) i{transform:translateX(100%)}& .k:has(span:nth-of-type(3).on) i{transform:translateX(200%)}');
    rep('power', null,
        '& .g{transition:opacity .4s,transform .5s}& .c{cursor:pointer;transition:color .3s,transform .2s}& .c:active{transform:scale(.9)}& .c.on{color:var(--acc)}&:has(.c.on) .g{opacity:.45;transform:scale(1.45)}');
    ITEMS.find(i => i.id === 'power')!.html = ITEMS.find(i => i.id === 'power')!.html.replace('class="c"', 'class="c" data-tg');
    /* inputs */
    rep('field', '<div class="f"><input type="text" placeholder=" " autocomplete="off" spellcheck="false"><label>Email</label></div>',
        `& .f{position:absolute;inset:0;border-radius:16px;border:2px solid var(--sand);background:#fff;transition:border-color .25s}
& .f:focus-within{border-color:var(--acc)}
& input{position:absolute;left:16px;right:12px;top:26px;height:24px;border:0;outline:0;background:transparent;font:600 15px/24px ui-monospace,Menlo,Consolas,monospace;color:var(--ink);caret-color:var(--acc);padding:0}
& label{position:absolute;left:16px;top:20px;font-size:15px;font-weight:600;color:#9b8d74;transform-origin:0 0;transition:transform .3s cubic-bezier(.3,1,.5,1),color .3s;pointer-events:none}
& .f:focus-within label,& .f:has(input:not(:placeholder-shown)) label{transform:translateY(-14px) scale(.78);color:var(--acc)}`, false);
    rep('search', '<div class="b"></div><input type="text" placeholder=" " autocomplete="off" spellcheck="false"><span>Search designs</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>',
        `& .b{position:absolute;inset:0;border-radius:26px;background:var(--ink);clip-path:inset(0 0 0 198px round 26px);transition:clip-path .5s cubic-bezier(.65,0,.35,1)}
& input{position:absolute;inset:0;width:100%;height:52px;border:0;outline:0;background:transparent;padding:0 52px 0 22px;font:600 15px inherit;color:#fff;caret-color:var(--acc);cursor:pointer}
& span{position:absolute;left:22px;top:0;height:52px;display:flex;align-items:center;color:#d9c9a8;font-weight:600;font-size:15px;opacity:0;pointer-events:none;transition:opacity .3s}
& svg{position:absolute;right:15px;top:15px;color:#fff;pointer-events:none}
&:focus-within .b,&:has(input:not(:placeholder-shown)) .b{clip-path:inset(0 0 0 0 round 26px)}
&:focus-within input:placeholder-shown ~ span{opacity:1}`, false);
    rep('otp', '<div class="w" data-otp>' + [0, 1, 2, 3].map(() => '<input class="x" maxlength="1" inputmode="numeric" placeholder=" " autocomplete="off">').join('') + '</div>',
        `&{display:flex}& .w{display:flex;gap:10px}
& .x{width:51px;height:56px;border-radius:14px;border:2px solid var(--sand);background:#fff;text-align:center;font:800 24px inherit;color:var(--ink);outline:0;padding:0;transition:border-color .2s;caret-color:transparent}
& .x:focus{border-color:var(--acc)}
& .x:not(:placeholder-shown){border-color:var(--ink);animation:ms-pop .35s cubic-bezier(.3,1.8,.5,1)}`, false);
    rep('checklist', ['Design screen', 'Add motion', 'Ship it'].map(t => `<div class="r" data-tg><s><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></s><span>${t}<i></i></span></div>`).join(''),
        '& .r{cursor:pointer}& s{transition:background .25s,border-color .25s,transform .25s cubic-bezier(.3,1.8,.5,1)}& path{transition:stroke-dashoffset .3s ease .08s}& span i{transition:transform .35s cubic-bezier(.65,0,.35,1)}& .r:active s{transform:scale(.85)}& .r.on s{background:var(--sage);border-color:var(--sage)}& .r.on path{stroke-dashoffset:0}& .r.on span i{transform:scaleX(1)}& .r.on span{color:#8a7d6a}');
    rep('stars', [0, 1, 2, 3, 4].map(() => `<div class="s" data-star>${STAR}</div>`).join(''),
        '& .s{cursor:pointer;transition:color .2s}& .s.on{color:var(--sun)}& .s.pop svg{animation:ms-star .45s cubic-bezier(.3,1.8,.5,1)}');
    /* sliders: drag overlay sets --p (or --a/--b) on the item */
    const get = (id: string) => ITEMS.find(i => i.id === id)!;
    rep('fill', null, '& .f{transform:scaleX(var(--p,.4));transition:none}& .h{left:0;top:-8px;transform:translateX(calc(var(--p,.4)*220px - 12px))}& .z{position:absolute;left:10px;width:220px;top:0;height:44px;cursor:pointer;touch-action:none}');
    get('fill').html += '<i class="z" data-drag="h"></i>';
    rep('bubble', null, '& .h{left:10px;transform:translateX(calc(var(--p,.4)*198px))}& b::after{content:none}& .z{position:absolute;left:21px;width:198px;top:0;height:76px;cursor:pointer;touch-action:none}');
    get('bubble').html = '<div class="t"></div><div class="h"><b data-val>40</b></div><i class="z" data-drag="h"></i>';
    rep('steps', null, '& .l i{transform:scaleX(var(--p,.5));transition:transform .25s cubic-bezier(.3,1.4,.5,1)}& .k{left:7px;transform:translateX(calc(var(--p,.5)*200px));transition:transform .25s cubic-bezier(.3,1.5,.5,1)}& .z{position:absolute;left:20px;width:200px;top:0;height:56px;cursor:pointer;touch-action:none}');
    get('steps').html += '<i class="z" data-drag="h" data-snap="4"></i>';
    rep('vol', null, '& .f{transform:scaleY(var(--p,.5))}& .h{top:0;transform:translateY(calc(76px - var(--p,.5)*80px))}& .z{position:absolute;left:0;width:70px;top:10px;height:80px;cursor:pointer;touch-action:none}');
    get('vol').html += '<i class="z" data-drag="v"></i>';
    rep('range', null, '& .f{transform:translateX(calc(var(--a,.15)*220px)) scaleX(calc(var(--b,.65) - var(--a,.15)))}& .a{transform:translateX(calc(var(--a,.15)*220px))}& .b{transform:translateX(calc(var(--b,.65)*220px))}& .z{position:absolute;left:15px;width:220px;top:0;height:50px;cursor:pointer;touch-action:none}');
    get('range').html += '<i class="z" data-drag="r"></i>';
    /* navigation + surfaces */
    const T = 'transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .3s';
    rep('burger', null, `& .c{cursor:pointer}& i{transition:transform .4s cubic-bezier(.65,0,.35,1),opacity .25s}& .c.on i:nth-child(1){transform:translateY(7px) rotate(45deg)}& .c.on i:nth-child(2){transform:scaleX(0);opacity:0}& .c.on i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}`);
    get('burger').html = get('burger').html.replace('class="c"', 'class="c" data-tg');
    rep('pager', '<div class="d"><s data-sel class="on"></s><s data-sel></s><s data-sel></s><s data-sel></s></div><i></i>',
        '& s{position:relative;cursor:pointer;transition:background .3s}& s::before{content:"";position:absolute;inset:-9px -5px}& s.on{background:transparent}& i{pointer-events:none;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}& .d:has(s:nth-child(2).on)~i{transform:translateX(18px)}& .d:has(s:nth-child(3).on)~i{transform:translateX(36px)}& .d:has(s:nth-child(4).on)~i{transform:translateX(54px)}');
    rep('sheet', null, `& .d,& .s,& p{transition:opacity .35s,transform .5s cubic-bezier(.3,1.2,.5,1)}& .d{opacity:1;cursor:pointer}& .s{transform:none}& p{opacity:1;transform:none}& p:nth-of-type(2){transition-delay:.06s}& p:nth-of-type(3){transition-delay:.12s}&.on .d{opacity:0;pointer-events:none}&.on .s{transform:translateY(160px)}&.on p{opacity:0;transform:translateY(10px)}& .o{position:absolute;left:50%;top:84px;transform:translateX(-50%);height:40px;padding:0 20px;border-radius:20px;background:var(--ink);color:#fff;font-weight:700;font-size:14px;display:flex;align-items:center;cursor:pointer;z-index:0;opacity:0;pointer-events:none;transition:opacity .3s}&.on .o{opacity:1;pointer-events:auto}`);
    get('sheet').html = '<div class="o" data-tg="up">Share</div>' + get('sheet').html.replace('class="d"', 'class="d" data-tg="up"');
    get('sheet').css += '\n.u-sheet .d,.u-sheet .s{z-index:1}.u-sheet:not(.on) .o{display:none}';
    const fabKf = [200, 250, 300].map((a, i) => { const r = 72, x = Math.round(Math.cos(a * Math.PI / 180) * r), y = Math.round(Math.sin(a * Math.PI / 180) * r); return `&:has(.f.on) .m${i}{transform:translate(${x}px,${y}px) scale(1);opacity:1;transition-delay:${i * 0.05}s}`; }).join('');
    rep('fab', null, `& .f{cursor:pointer;transition:transform .45s cubic-bezier(.4,1.4,.5,1)}& .f.on{transform:rotate(135deg)}& .m{opacity:0;transform:scale(0);transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .25s}${fabKf}`);
    get('fab').html = get('fab').html.replace('class="f"', 'class="f" data-tg');
    rep('menu', null, '& .b{cursor:pointer;z-index:2}& .p{opacity:0;transform:scale(.4);pointer-events:none;transition:transform .45s cubic-bezier(.3,1.3,.5,1),opacity .25s}& p{opacity:0;transform:translateX(-10px);transition:opacity .3s,transform .35s}& p{cursor:pointer}& p:hover{background:#f6efe0}&.on .p{opacity:1;transform:scale(1);pointer-events:auto}&.on p{opacity:1;transform:none}&.on p:nth-child(2){transition-delay:.05s}&.on p:nth-child(3){transition-delay:.1s}&.on p:nth-child(4){transition-delay:.15s}');
    get('menu').html = get('menu').html.replace('class="b"', 'class="b" data-tg="up"');
    rep('tooltip', null, '& .b{cursor:pointer;transition:transform .2s}& .b:active{transform:scale(.9)}& .t{opacity:0;transform:scale(0) translateY(10px);pointer-events:none;transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .25s}&.on .t{opacity:1;transform:scale(1)}');
    get('tooltip').html = get('tooltip').html.replace('class="b"', 'class="b" data-tg="up"');
    rep('tabbar', null, '& .b i::before{transition:transform .55s cubic-bezier(.5,1.6,.5,1)}& .t{cursor:pointer;color:#d9c9a8;transition:transform .35s cubic-bezier(.3,1.8,.5,1),color .25s}& .t.on{color:var(--ink);transform:translateY(-3px) scale(1.12)}& .b:has(.t1.on) i::before{transform:translateX(72px)}& .b:has(.t2.on) i::before{transform:translateX(144px)}& .b:has(.t3.on) i::before{transform:translateX(216px)}');
    get('tabbar').html = get('tabbar').html.replace(/class="t t(\d)"/g, (m, d) => `class="t t${d}${d === '0' ? ' on' : ''}" data-sel`);
    rep('dock', null, '& .d i{cursor:pointer;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}& .d i:hover{transform:translateY(-12px) scale(1.5)}& .d i:hover + i,& .d i:has(+ i:hover){transform:translateY(-5px) scale(1.22)}& .d i:active{transform:translateY(-4px) scale(1.3)}');
    rep('underline', null, '& span{cursor:pointer;transition:color .25s}& span.on{color:var(--ink)}& i{transition:transform .5s cubic-bezier(.3,1.5,.5,1)}& .t:has(.a1.on) i{transform:translateX(120px)}& .t:has(.a2.on) i{transform:translateX(210px)}');
    get('underline').html = get('underline').html.replace('class="a0"', 'class="a0 on" data-sel').replace('class="a1"', 'class="a1" data-sel').replace('class="a2"', 'class="a2" data-sel');
    get('underline').css += '\n.u-underline i{transform:translateX(30px)}.u-underline .t:has(.a1.on) i{transform:translateX(120px)}.u-underline .t:has(.a2.on) i{transform:translateX(210px)}';
    /* buttons */
    rep('liquid', null, '& .b{cursor:pointer}& i{transform:scale(0);transition:transform .7s cubic-bezier(.65,0,.35,1)}& .b:hover i,& .b:active i,&.on i{transform:scale(3.4)}');
    rep('shine', null, '& .b{cursor:pointer;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}& .b:active{transform:scale(.95)}& i{transition:transform .9s ease-in-out}& .b:hover i,& .b:active i{transform:translateX(220px) skewX(-20deg)}');
    rep('pulse', null, '& .r{animation:$-r 2s ease-out infinite;animation-play-state:paused}& .d{animation-delay:1s}& .c{cursor:pointer;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}& .c:active{transform:scale(.9)}&.on .r{animation-play-state:running}& .pa{display:none}&.on .pa{display:block}&.on .pl{display:none}@keyframes $-r{0%{transform:scale(1);opacity:.45}100%{transform:scale(1.9);opacity:0}}'.replace(/\$/g, 'pulse'), true);
    get('pulse').html = get('pulse').html.replace('class="c"', 'class="c" data-tg="up"').replace('<svg', '<svg class="pl"').replace('</svg></div>', '</svg><svg class="pa" viewBox="0 0 24 24" width="26" height="26"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#fff"/></svg></div>');
    rep('arrow', null, '& .b{cursor:pointer;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}& .b:active{transform:scale(.96)}& .a svg{transition:transform .5s cubic-bezier(.65,0,.35,1)}& .a svg:first-child{transform:translateX(0)}& .a svg:last-child{transform:translateX(-30px)}& .b:hover .a svg:first-child,& .b:active .a svg:first-child{transform:translateX(30px)}& .b:hover .a svg:last-child,& .b:active .a svg:last-child{transform:translateX(0)}');
    rep('ripple', null, '& .b{cursor:pointer}& i,& u{display:none}& .ms-rp{position:absolute;width:20px;height:20px;margin:-10px;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:ms-rpl .7s ease-out forwards}& span{right:0}@keyframes ms-rpl{from{transform:scale(0);opacity:.8}to{transform:scale(14);opacity:0}}');
    get('ripple').html = get('ripple').html.replace('class="b"', 'class="b" data-rip');
    rep('neon', null, '& i{animation:ms-spin 2.4s linear infinite}& span{cursor:pointer;transition:background .3s}& .b:hover i{animation-duration:.9s}&.on span{background:#33492c}&.on .w1,&.on .w1{display:none}@keyframes ms-spin{to{transform:rotate(360deg)}}');
    get('neon').html = '<div class="b" data-tg="up2"><i></i><span><em class="w1">Join waitlist</em><em class="w2">You are in</em></span></div>';
    get('neon').css += '\n.u-neon em{font-style:normal}.u-neon .w2{display:none}.u-neon.on .w2{display:block}.u-neon.on .w1{display:none}';
    rep('hold', null, '& .b{cursor:pointer;user-select:none;touch-action:none}& i{transform:scaleX(0);transition:transform .25s ease}&.holding i{transform:scaleX(1);transition:transform 1.2s linear}&.done i{transform:scaleX(1)}& .y{display:none}&.done .y{display:inline}&.done .x{display:none}');
    get('hold').html = '<div class="b" data-hold><i></i><span><b class="x">Hold to confirm</b><b class="y">Confirmed</b></span></div>';
    get('hold').css += '\n.u-hold b{font-weight:700}';
    /* progress: drag to set the value */
    const Z = (w: string, h: string) => `& .z{position:absolute;left:0;top:0;width:${w};height:${h};cursor:pointer;touch-action:none}`;
    rep('pring', null, '& .a{stroke-dashoffset:calc(100 - var(--p,.4)*100);transition:stroke-dashoffset .15s}& b{display:flex;align-items:center;justify-content:center}& b::after{content:"%"}' + Z('100px', '100px'));
    get('pring').html = get('pring').html.replace('<b></b>', '<b data-val>40</b><i class="z" data-drag="h"></i>');
    rep('stripe', null, '& .f{clip-path:inset(0 calc(100% - var(--p,.5)*100%) 0 0 round 14px)}& i{animation:ms-stripe 1s linear infinite}@keyframes ms-stripe{to{transform:translateX(-39.6px)}}' + Z('220px', '28px'));
    get('stripe').html += '<i class="z" data-drag="h"></i>';
    rep('battery', null, '& .c{clip-path:inset(0 calc(100% - var(--p,.5)*100%) 0 0);transition:clip-path .25s}& svg{animation:ms-bolt 1.5s ease-in-out infinite}@keyframes ms-bolt{0%,100%{opacity:.35;transform:scale(.9)}50%{opacity:1;transform:scale(1.1)}}' + Z('120px', '56px'));
    get('battery').html += '<i class="z" data-drag="h" data-snap="4"></i>';
    const nd = (q: number) => [0, 1, 2, 3].filter(i => i <= q).map(i => `&[data-q="${q}"] .n${i}`).join(',');
    rep('pstep', null, '& .l i{transform:scaleX(calc(var(--p,0)));transition:transform .4s ease}& .n{color:transparent;cursor:pointer;transition:background .3s,border-color .3s,transform .3s cubic-bezier(.3,1.8,.5,1)}' + [0, 1, 2, 3].map(q => nd(q) + '{background:var(--sage);border-color:var(--sage);color:#fff}').join('') + Z('230px', '52px'));
    get('pstep').html += '<i class="z" data-drag="h" data-snap="3"></i>';
    get('pstep').css += '\n.u-pstep[data-q="0"] .n0{background:#fff;border-color:var(--sand);color:transparent}';
    rep('wave', null, '& .lv{transform:translateY(calc(90px - var(--p,.5)*130px));transition:transform .2s}& .lv i{animation:ms-spin2 4s linear infinite}& .lv .b{animation-duration:6s;animation-direction:reverse}& b{display:flex;align-items:center;justify-content:center}& b::after{content:"%"}@keyframes ms-spin2{to{transform:rotate(360deg)}}' + Z('100px', '100px'));
    get('wave').html = get('wave').html.replace('<b></b>', '<b data-val>50</b><i class="z" data-drag="h"></i>');
    /* cards */
    aug('story', '& .a{cursor:pointer}& .r,& u{transition:background .4s,opacity .4s}&.on .r{animation-play-state:paused;background:var(--sand)}&.on u{opacity:0}');
    get('story').html = get('story').html.replace('class="a"', 'class="a" data-tg="up"');
    aug('pay', '& .w{cursor:grab;touch-action:none}& .c{animation:none;transform:translateY(-6px) rotateX(var(--rx,8deg)) rotateY(var(--ry,-12deg));transition:transform .15s ease-out}');
    get('pay').html = get('pay').html.replace('class="w"', 'class="w" data-tilt');
    rep('toast', null, '& {overflow:hidden}& .k{position:absolute;left:6px;right:6px;top:10px;height:62px;border-radius:18px;background:#fff;border:1px solid #ece3d0;box-shadow:0 10px 24px -10px rgba(42,33,24,.35);display:flex;align-items:center;gap:12px;padding:0 14px;overflow:hidden;cursor:pointer;animation:$-k .6s cubic-bezier(.3,1.2,.5,1);transition:transform .5s cubic-bezier(.3,1.2,.5,1)}& .i{width:34px;height:34px;border-radius:50%;background:var(--sage);display:grid;place-items:center;flex:none}& .t{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#7a6b55}& .t b{font-size:14px;color:var(--ink)}& u{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--acc);transform-origin:0 50%;animation:$-u 5s linear forwards}&.on .k{transform:translateY(-90px);animation:none}&.on u{animation:none}& .o{position:absolute;left:50%;top:26px;transform:translateX(-50%);height:34px;padding:0 18px;border-radius:17px;background:var(--ink);color:#fff;font-weight:700;font-size:13px;display:none;align-items:center;cursor:pointer}&.on .o{display:flex}@keyframes $-k{from{transform:translateY(-90px)}to{transform:translateY(0)}}@keyframes $-u{from{transform:scaleX(1)}to{transform:scaleX(0)}}');
    get('toast').html = '<div class="o" data-tg="up">Show toast</div>' + get('toast').html.replace('class="k"', 'class="k" data-tg="up"');
    aug('music', '& .d,& .e i,& .p s{animation-play-state:running}&.on .d,&.on .e i,&.on .p s{animation-play-state:paused}& .d{cursor:pointer}');
    get('music').html = get('music').html.replace('class="d"', 'class="d" data-tg="up"');
    aug('weather', '& b{cursor:pointer}& b s{text-decoration:none}& .f{display:none}& b.on .c1{display:none}& b.on .f{display:inline}');
    get('weather').html = get('weather').html.replace('<b>24°</b>', '<b data-tg><s class="c1">24°</s><s class="f">75°</s></b>');
    const vals = ['5,269', '7,627', '6,101', '9,984', '8,320', '12,480'];
    aug('stats', '& .g i{cursor:pointer;transition:background .3s}& .g i.on{background:var(--acc)}& b s{text-decoration:none;display:none}& b s:last-child{display:inline}&:has(.g i.on) b s:last-child{display:none}' + vals.map((v, n) => `&:has(.g i:nth-child(${n + 1}).on) b s:nth-child(${n + 1}){display:inline}`).join(''));
    get('stats').html = get('stats').html.replace(/<b>\$12,480<\/b>/, '<b>' + vals.map(v => `<s>$${v}</s>`).join('') + '</b>').replace(/<div class="g">(.*)<\/div>/, (m, inner) => '<div class="g">' + inner.replace(/<i /g, '<i data-sel ') + '</div>');
    /* feedback */
    const SHK = (n: string) => `@keyframes $-${n}{0%,25%{transform:translateX(0)}28%{transform:translateX(-10px)}32%{transform:translateX(9px)}36%{transform:translateX(-7px)}40%{transform:translateX(5px)}44%{transform:translateX(-2px)}48%,100%{transform:translateX(0)}}`;
    const hp = get('heart');
    hp.html = '<div class="k" data-tg>' + hp.html + '</div>';
    rep('heart', null,
        '& .k{position:absolute;inset:0;cursor:pointer}& svg{position:absolute;left:23px;top:23px;transform:scale(.8);filter:grayscale(1) opacity(.5);transition:filter .25s,transform .25s}& .rg{position:absolute;left:25px;top:25px;width:40px;height:40px;border-radius:50%;border:3px solid var(--acc);opacity:0}& s{position:absolute;left:44px;top:44px;width:2px;height:2px;transform:rotate(var(--a))}& s i{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;opacity:0}& .k.on svg{filter:none;transform:scale(1);animation:$-h .6s cubic-bezier(.3,1.5,.5,1)}& .k.on .rg{animation:$-g .7s ease-out}& .k.on s i{animation:$-s .7s ease-out}@keyframes $-h{0%{transform:scale(.6)}45%{transform:scale(1.35)}100%{transform:scale(1)}}@keyframes $-g{0%{transform:scale(.5);opacity:.8}100%{transform:scale(1.9);opacity:0}}@keyframes $-s{0%{transform:translateY(0) scale(.4);opacity:1}100%{transform:translateY(-36px) scale(1);opacity:0}}');
    const sc = get('success');
    sc.html = '<div class="k" data-tg style="cursor:pointer">' + sc.html + '</div>';
    rep('success', null,
        '& .k{position:absolute;inset:0}& .k::before{content:"";position:absolute;left:11px;top:11px;width:68px;height:68px;border-radius:50%;border:5px solid var(--sand)}& .c{fill:none;stroke:var(--sage);stroke-width:5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transform:rotate(-90deg);transform-origin:45px 45px}& .f{fill:var(--sage);transform-origin:45px 45px;transform:scale(0)}& path{fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}& .k.on .c{animation:$-c 1s ease-in-out forwards}& .k.on .f{animation:$-f .5s ease-out .45s forwards}& .k.on path{animation:$-k .4s ease-out .8s forwards}& .k.on svg{animation:$-p .4s .8s}@keyframes $-c{to{stroke-dashoffset:0}}@keyframes $-f{to{transform:scale(1)}}@keyframes $-k{to{stroke-dashoffset:0}}@keyframes $-p{50%{transform:scale(1.12)}}');
    const bl = get('bell');
    bl.html = '<div class="k" data-tg>' + bl.html + '</div>';
    const RING = (n: string) => `@keyframes $-${n}{0%{transform:rotate(0)}12%{transform:rotate(22deg)}30%{transform:rotate(-18deg)}48%{transform:rotate(14deg)}62%{transform:rotate(-10deg)}76%{transform:rotate(6deg)}90%{transform:rotate(-3deg)}100%{transform:rotate(0)}}`;
    rep('bell', null,
        '& .k{position:absolute;inset:0;cursor:pointer}& svg{position:absolute;left:12px;top:10px;transform-origin:50% 12%;animation:$-r1 1.4s ease-in-out}& .k.on svg{animation:$-r2 1.4s ease-in-out}& u{position:absolute;right:14px;top:10px;width:16px;height:16px;border-radius:50%;background:var(--acc);border:3px solid #fff;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}& .k.on u{transform:scale(0)}' + RING('r1') + RING('r2'));
    const dl = get('download');
    dl.html = '<div class="k" data-tg style="position:absolute;inset:0;cursor:pointer">' + dl.html + '</div>';
    rep('download', null,
        '& .t{position:absolute;left:14px;right:14px;bottom:14px;height:22px;border:3px solid var(--ink);border-top:0;border-radius:0 0 10px 10px}& .l{position:absolute;left:20px;right:20px;bottom:22px;height:4px;border-radius:2px;background:var(--sand);overflow:hidden}& .l i{display:block;height:100%;background:var(--acc);transform-origin:0 50%;transform:scaleX(0)}& .a{position:absolute;left:25px;top:10px}& .k svg.k{position:absolute;left:23px;top:14px;transform:scale(0)}& .k.on .a{animation:$-a 1.6s ease-in forwards}& .k.on .l i{animation:$-p 1.6s linear forwards}& .k.on svg.k{animation:$-k .5s 1.6s forwards}@keyframes $-a{0%{transform:translateY(-14px);opacity:0}15%{opacity:1}80%{transform:translateY(14px);opacity:1}100%{transform:translateY(14px);opacity:0}}@keyframes $-p{to{transform:scaleX(1)}}@keyframes $-k{0%{transform:scale(0)}60%{transform:scale(1.3)}100%{transform:scale(1)}}');
    const cf = get('confetti');
    cf.html = '<div class="k" data-tg style="position:absolute;inset:0;cursor:pointer">' + cf.html + '</div>';
    const CF = (n: string) => `@keyframes $-${n}{0%{transform:translateY(0) rotate(0) scale(.3);opacity:0}6%{opacity:1}55%{transform:translateY(calc(var(--d) * -1)) rotate(260deg) scale(1);opacity:1}100%{transform:translateY(calc(var(--d) * -1 + 22px)) rotate(420deg) scale(.8);opacity:0}}`;
    rep('confetti', null,
        '& s{position:absolute;left:65px;top:62px;width:1px;height:1px;transform:rotate(var(--a))}& s i{position:absolute;left:-4px;top:-3px;width:8px;height:6px;border-radius:1.5px;opacity:0;animation:$-c1 1.8s cubic-bezier(.1,.7,.3,1)}& .k.on s i{animation:$-c2 1.8s cubic-bezier(.1,.7,.3,1)}' + CF('c1') + CF('c2'));
    aug('confetti', '& .k::after{content:"Tap to pop";position:absolute;left:0;right:0;bottom:6px;text-align:center;font:700 11px system-ui;color:#b3a58f}');
    const sk = get('shake');
    sk.html = '<div class="f"><input maxlength="4" inputmode="numeric" placeholder="Code (try 4821)" data-code="4821" aria-label="Code"><u><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg></u></div>';
    rep('shake', null,
        '& .f{position:absolute;inset:0;border-radius:16px;border:2px solid var(--sand);background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-weight:700;font-size:16px;transition:border-color .3s,color .3s}& input{border:0;outline:0;background:none;font:inherit;color:inherit;width:140px;letter-spacing:.12em}& input::placeholder{letter-spacing:0;font-weight:600;color:#b3a58f}& u{width:26px;height:26px;border-radius:50%;background:#d6452b;display:grid;place-items:center;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}& .f.b1{animation:$-s1 .6s;border-color:#d6452b;color:#d6452b}& .f.b2{animation:$-s2 .6s;border-color:#d6452b;color:#d6452b}& .f.b1 u,& .f.b2 u{transform:scale(1)}& .f.ok{border-color:var(--sage);color:var(--sage)}' + SHK('s1') + SHK('s2'));
    /* charts */
    get('line').html += '<i class="z" data-drag="h"></i>';
    rep('line', null,
        '& .ln{stroke-dashoffset:calc(1 - var(--p,1));transition:none}& .ar{opacity:var(--p,1)}& i.z{position:absolute;left:10px;top:0;width:220px;height:120px;margin:0;border:0;border-radius:0;background:none;offset-path:none;offset-distance:0;animation:none;cursor:ew-resize;touch-action:none}& i:not(.z){offset-distance:calc(var(--p,1) * 100%);animation:none}');
    const dn = get('donut');
    dn.html = dn.html.replace(/class="s (s\d)"/g, 'data-sel class="s $1"').replace('<b>72%</b>', '<b><s class="d0">Total</s><s class="d1">44%</s><s class="d2">26%</s><s class="d3">24%</s></b>');
    rep('donut', null,
        '& .s{cursor:pointer;pointer-events:stroke;transition:stroke-width .25s,opacity .25s}& .s1{stroke-dasharray:44 100}& .s2{stroke-dasharray:26 100}& .s3{stroke-dasharray:24 100}&:has(.s.on) .s:not(.on){opacity:.35}& .s.on{stroke-width:20}& b{font-size:22px;font-weight:900;pointer-events:none}& b s{text-decoration:none;display:none}& b .d0{display:inline;font-size:15px}&:has(.s.on) b .d0{display:none}&:has(.s1.on) b .d1,&:has(.s2.on) b .d2,&:has(.s3.on) b .d3{display:inline}');
    const br = get('bars');
    br.html = br.html.replace(/<i class="[^"]*" style="height:(\d+)%[^"]*"><\/i>/g, (m: string, h: string) => `<i data-sel data-v="${h}" style="height:${h}%"></i>`).replace('<i data-sel data-v="92"', '<i class="on" data-sel data-v="92"');
    rep('bars', null,
        '& .g i{cursor:pointer;position:relative;animation:$-g .7s cubic-bezier(.3,1.4,.5,1) backwards;transition:background .25s}& .g i:nth-child(2){animation-delay:.05s}& .g i:nth-child(3){animation-delay:.1s}& .g i:nth-child(4){animation-delay:.15s}& .g i:nth-child(5){animation-delay:.2s}& .g i:nth-child(6){animation-delay:.25s}& .g i:nth-child(7){animation-delay:.3s}& .g i.on{background:var(--acc)}& .g i.on::after{content:attr(data-v);position:absolute;left:50%;top:-20px;transform:translateX(-50%);font:800 12px system-ui;color:var(--ink)}@keyframes $-g{from{transform:scaleY(0)}to{transform:scaleY(1)}}');
    get('ecg').html = get('ecg').html.replace('<svg ', '<svg data-tg="up" ');
    rep('ecg', null,
        '& svg{cursor:pointer}& .l{animation:$-l 2s linear infinite}&.on .l{animation-play-state:paused}@keyframes $-l{from{stroke-dashoffset:18}to{stroke-dashoffset:-82}}');
    /* loaders + text */
    /* decorative loaders and text: no tap handler at all, they just keep animating */
    for (const id of ['orbit', 'morph', 'eq', 'bounce', 'grid', 'cradle', 'typing', 'shimmer', 'marquee', 'ring', 'aurora', 'wavy']) aug(id, '');
    get('typewriter').html = '<div class="t"><input value="Design in motion." maxlength="22" spellcheck="false" aria-label="Type a line"></div>';
    rep('typewriter', null,
        '& .t{position:absolute;left:4px;top:8px;right:4px;height:28px}& input{width:100%;height:28px;border:0;outline:0;background:none;padding:0;font:700 22px/28px ui-monospace,Menlo,Consolas,monospace;color:var(--ink);caret-color:var(--acc);clip-path:inset(0 100% 0 0);animation:$-t 1.2s steps(17,end) forwards}@keyframes $-t{to{clip-path:inset(0 0 0 0)}}');
    get('roller').html += '<i class="z" data-drag="v"></i>';
    rep('roller', null,
        '& .l{position:absolute;inset:0;display:flex;align-items:center;gap:10px;font-size:34px;font-weight:900;letter-spacing:-.03em}& .w{height:44px;overflow:hidden;position:relative}& .r{transform:translateY(calc(var(--p,0) * -132px))}& i:not(.z){display:block;height:44px;line-height:44px;font-style:normal;color:var(--acc)}& i.z{position:absolute;inset:0;cursor:ns-resize;touch-action:none;z-index:9}');
    const D: Record<string, string> = {
        sunmoon: 'Day / night switch. Tap: the knob slides while the sky fades to a starry night and the sun becomes a moon.',
        squish: 'Elastic switch. Tap: the knob stretches like jelly across the track and the track changes colour.',
        tick: 'Check switch. Tap: it turns green as the knob slides and a check mark draws itself.',
        seg: 'Three-way selector. Tap Day, Week or Month: the white thumb glides to it.',
        power: 'Round power button. Tap: a glow ring blooms and the icon lights up; tap again to switch off.',
        field: 'Text field. Tap and type: the label floats up and the border lights.',
        search: 'Round search button. Tap: it stretches into a full bar you can type in, and collapses when empty.',
        otp: 'Four code boxes. Type digits: each pops in and focus jumps to the next; Backspace goes back.',
        checklist: 'Checklist. Tap a row: the box fills green, its tick draws and the label is struck through.',
        stars: 'Star rating. Tap a star: it and all before it fill gold with a pop.',
        fill: 'Slider with a sun-to-orange gradient fill. Drag anywhere on it.',
        bubble: 'Dark thumb carrying a live value bubble. Drag it: the number follows.',
        steps: 'Five-step slider. Drag: the thumb snaps to the nearest stop and the line fills.',
        vol: 'Vertical volume slider. Drag up and down.',
        range: 'Two-thumb range slider. Drag either thumb: the orange band follows.',
        burger: 'Menu icon. Tap: the three bars morph into a close cross and back.',
        pager: 'Page indicator. Tap a dot: the orange pill slides to it.',
        sheet: 'Bottom sheet. Tap the dimmed area to close it, tap Share to bring it back up.',
        fab: 'Floating action button. Tap: it rotates into a cross and three mini buttons fan out; tap again to fold.',
        menu: 'Popup menu. Tap Options: the menu scales open and its items cascade in; tap again to close.',
        tabbar: 'Tab bar. Tap a tab: the orange blob springs to it and the icon lifts.',
        dock: 'Dock. Move over or press an icon: it magnifies and its neighbours lift.',
        underline: 'Three tabs. Tap one: the underline springs across and the label darkens.',
        liquid: 'Liquid button. Press or hover: the orange circle floods the button.',
        shine: 'Gloss button. Hover or press: the highlight sweeps across and it squishes.',
        pulse: 'Sonar play. Tap: it becomes pause and the sonar rings start; tap again to stop.',
        arrow: 'Arrow button. Hover or press: the arrow slides out and a fresh one slides in.',
        ripple: 'Pay button. Tap anywhere on it: a ripple expands from your touch point.',
        neon: 'Orbit border button. Hover: the glow speeds up. Tap: it confirms.',
        hold: 'Hold to confirm. Press and hold about 1.2 seconds: the green fill charges and it confirms. Release early to cancel.',
        pring: 'Progress ring. Drag across it to set the value: the ring and the counter follow.',
        stripe: 'Candy bar. Drag across it to set the fill; the stripes keep moving.',
        battery: 'Battery. Drag across it: cells charge four steps, the bolt flashes.',
        pstep: 'Step tracker. Drag or tap along it: the line draws and each node pops green with a check.',
        wave: 'Water fill. Drag across it to set the level; the water keeps rolling.',
        orbit: 'Decorative: the planets keep orbiting on their own and ignore taps.',
        morph: 'Decorative: the blob keeps morphing on its own and ignores taps.',
        eq: 'Decorative: the equalizer bars keep dancing and ignore taps.',
        bounce: 'Decorative: the balls keep bouncing on their own and ignore taps.',
        grid: 'Decorative: the wave keeps rolling across the grid and ignores taps.',
        cradle: 'Decorative: the cradle keeps swinging on its own and ignores taps.',
        typing: 'Decorative: the typing dots keep pulsing and ignore taps.',
        shimmer: 'Decorative: the shimmer keeps sweeping and ignores taps.',
        marquee: 'Decorative: the ticker keeps scrolling and ignores taps.',
        ring: 'Decorative: the dashed spinner keeps turning and ignores taps.',
        aurora: 'Decorative: the aurora keeps shifting colours on its own and ignores taps.',
        wavy: 'Decorative: the wave rolls through the letters on its own and ignores taps.',
        typewriter: 'Type your own line in the field; it types itself in on load.',
        roller: 'Drag up or down on the word to roll the reel through fast, smooth and bold.',
        line: 'Line chart. Drag across it: the line draws to your finger, the dot rides the curve and the area fades in.',
        donut: 'Donut. Tap a segment: it grows, the others dim and the centre shows its share.',
        bars: 'Bars. Tap a bar: it lights up and shows its value.',
        ecg: 'Heartbeat. Tap to pause or resume the travelling pulse.',
        heart: 'Heart. Tap to like: pops with overshoot, ring and sparks. Tap again to unlike.',
        success: 'Success check. Tap: the circle draws, fills, and the check strokes in. Tap again to reset.',
        bell: 'Bell. Tap: it rings and the badge is cleared. Tap again to bring the badge back.',
        download: 'Download. Tap: the arrow drops, progress fills, then a check. Tap again to reset.',
        confetti: 'Confetti. Tap to fire another burst.',
        shake: 'Error shake. Type 4 digits: a wrong code shakes the field red, 4821 passes in green.',
        story: 'Story ring. Tap the avatar: the story is marked seen, the ring stops and goes grey.',
        pay: 'Floating card. Move over it or drag: it tilts in 3D toward your pointer while the shimmer sweeps.',
        toast: 'Toast. Tap it to dismiss; tap Show toast to bring it back.',
        music: 'Now playing. Tap the vinyl: pause and resume the disc, equaliser and progress.',
        weather: 'Weather card. Tap the temperature: it switches between Celsius and Fahrenheit.',
        stats: 'Growth stats. Tap a bar: it lights up and the revenue figure changes to match.',
        tooltip: 'Info button. Tap: the tooltip pops up with overshoot; tap again to hide.',
    };
    Object.keys(D).forEach(k => { (ITEMS.find(i => i.id === k) as any).desc = D[k]; });
}
