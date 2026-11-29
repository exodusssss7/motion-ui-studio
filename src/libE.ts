import type { Add } from './types';

/* Real behaviour for the "Live controls" category. Works by event delegation on any container. */
export function attachBehavior(root: any) {
    /* Interactive buttons: press feedback, tap ripple, confirm toggle, and real copy-to-clipboard. */
    root.addEventListener('pointerdown', (e: any) => {
        const u = e.target.closest && e.target.closest('.u[data-fx]');
        if (!u) return;
        const r = u.getBoundingClientRect(), k = r.width / (u.offsetWidth || r.width) || 1;
        u.style.setProperty('--px', ((e.clientX - r.left) / k) + 'px'); u.style.setProperty('--py', ((e.clientY - r.top) / k) + 'px');
        u.classList.add('dn');
        const up = () => { u.classList.remove('dn'); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
        window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    root.addEventListener('click', (e: any) => {
        const cp = e.target.closest && e.target.closest('[data-copy]');
        if (cp && !cp.classList.contains('on')) {
            /* only keep the Copied state when the text was really written; otherwise undo it */
            const txt = cp.getAttribute('data-copy') || '', fail = () => { setTimeout(() => cp.classList.remove('on'), 0); };
            const legacy = () => { try { const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); if (!ok) fail(); } catch (x) { fail(); } };
            try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(legacy); else legacy(); } catch (x) { legacy(); }
        }
        const u = e.target.closest && e.target.closest('.u[data-fx]');
        if (!u) return;
        u.classList.remove('fire'); void u.offsetWidth; u.classList.add('fire');
        clearTimeout(u._ft); u._ft = setTimeout(() => u.classList.remove('fire'), 1100);
        if (u.getAttribute('data-fx') === 't') u.classList.toggle('on');
    });
    root.addEventListener('pointerdown', (e: any) => {
        const rp = e.target.closest && e.target.closest('[data-rip]');
        if (rp) { const r = rp.getBoundingClientRect(), k = r.width / (rp.offsetWidth || r.width) || 1, d = document.createElement('i'); d.className = 'ms-rp'; d.style.left = ((e.clientX - r.left) / k) + 'px'; d.style.top = ((e.clientY - r.top) / k) + 'px'; rp.appendChild(d); setTimeout(() => d.remove(), 800); }
        const hd = e.target.closest && e.target.closest('[data-hold]');
        if (hd) {
            const u = hd.closest('.u');
            if (u.classList.contains('done')) { u.classList.remove('done'); return; }
            u.classList.add('holding');
            const tm = setTimeout(() => { u.classList.remove('holding'); u.classList.add('done'); }, 1200);
            const up = () => { clearTimeout(tm); u.classList.remove('holding'); };
            window.addEventListener('pointerup', up, { once: true }); window.addEventListener('pointercancel', up, { once: true });
        }
    });
    root.addEventListener('pointerdown', (e: any) => {
        const z = e.target.closest && e.target.closest('[data-drag]');
        if (!z) return;
        const u = z.closest('.u'), kind = z.getAttribute('data-drag'), snap = +(z.getAttribute('data-snap') || 0);
        const set = (ev: any) => {
            const r = z.getBoundingClientRect();
            let p = kind === 'v' ? 1 - (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width;
            p = Math.max(0, Math.min(1, p)); if (snap) p = Math.round(p * snap) / snap;
            if (kind === 'r') {
                const a = parseFloat(u.style.getPropertyValue('--a') || '.15'), b = parseFloat(u.style.getPropertyValue('--b') || '.65');
                if (!z._th) z._th = Math.abs(p - a) <= Math.abs(p - b) ? 'a' : 'b';
                if (z._th === 'a') u.style.setProperty('--a', String(Math.min(p, b - 0.04))); else u.style.setProperty('--b', String(Math.max(p, a + 0.04)));
            } else { u.style.setProperty('--p', String(p)); u.setAttribute('data-q', String(snap ? Math.round(p * snap) : 0)); }
            u.querySelectorAll('[data-val]').forEach((v: any) => { v.textContent = String(Math.round(p * 100)); });
        };
        z._th = null; e.preventDefault(); set(e);
        const mv = (ev: any) => set(ev), up = () => { window.removeEventListener('pointermove', mv); };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true });
    });
    root.addEventListener('pointerdown', (e: any) => {
        const u = e.target.closest && e.target.closest('.u');
        if (!u || /(^|\s)u-l-/.test(u.className)) return;
        const mode = u.getAttribute('data-m') || 'play';
        if (mode === 'real' || mode === 'play') return;
        const anims = () => (u.getAnimations ? u.getAnimations({ subtree: true }) : []).filter((a: any) => !(a.effect && a.effect.target && a.effect.target.classList && a.effect.target.classList.contains('ms-rp')));
        const seek = (f: number) => anims().forEach((a: any) => { const d = a.effect.getComputedTiming().duration; a.pause(); a.currentTime = Math.max(0, Math.min(0.999, f)) * d; });
        const r = u.getBoundingClientRect();
        const vert = mode === 'vscrub';
        const frac = (ev: any) => vert ? 1 - (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width;
        const x0 = e.clientX, y0 = e.clientY; let moved = false;
        u.classList.add('ms-press');
        const mv = (ev: any) => {
            if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 6) return;
            moved = true; if (mode !== 'flip' && mode !== 'press') seek(frac(ev));
        };
        const up = () => {
            window.removeEventListener('pointermove', mv); u.classList.remove('ms-press');
            if (moved) return;
            if (mode === 'press') { anims().forEach((a: any) => { a.currentTime = 0; a.play(); }); return; }
            if (mode === 'flip') { const on = u.getAttribute('data-on') !== '1'; u.setAttribute('data-on', on ? '1' : '0'); seek(on ? 0.5 : 0.04); }
            else { const A = anims(); const paused = A.some((a: any) => a.playState === 'paused'); A.forEach((a: any) => paused ? a.play() : a.pause()); }
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true }); window.addEventListener('pointercancel', up, { once: true });
    });
    root.addEventListener('click', (e: any) => {
        const t = e.target as HTMLElement;
        let el = t.closest('[data-tg]') as HTMLElement | null;
        if (el) { const tgt = el.getAttribute('data-tg') === 'up' ? (el.parentElement as HTMLElement) : el.getAttribute('data-tg') === 'up2' ? (el.closest('.u') as HTMLElement) : el; tgt.classList.toggle('on'); }
        el = t.closest('[data-sel]') as HTMLElement | null;
        if (el && el.parentElement) { Array.from(el.parentElement.children).forEach(c => c.classList.remove('on')); el.classList.add('on'); const uu = el.closest('.u'); if (uu) uu.classList.add('tp'); }
        el = t.closest('[data-star]') as HTMLElement | null;
        if (el && el.parentElement) {
            const kids = Array.from(el.parentElement.children), at = kids.indexOf(el);
            kids.forEach((c, i) => { c.classList.toggle('on', i <= at); c.classList.remove('pop'); });
            void el.offsetWidth; el.classList.add('pop');
        }
        el = t.closest('[data-pw]') as HTMLElement | null;
        if (el && el.parentElement) {
            const inp = el.parentElement.querySelector('input') as HTMLInputElement | null;
            if (inp) { const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.textContent = show ? 'Hide' : 'Show'; }
        }
        el = t.closest('[data-step]') as HTMLElement | null;
        if (el && el.parentElement) {
            const n = el.parentElement.querySelector('.n') as HTMLElement | null;
            if (n) { n.textContent = String(Math.max(0, Math.min(99, (parseInt(n.textContent || '0', 10) || 0) + parseInt(el.getAttribute('data-step') || '0', 10)))); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }
        }
    });
    root.addEventListener('pointermove', (e: any) => {
        const w = e.target.closest && e.target.closest('[data-tilt]');
        if (!w) return;
        const u = w.closest('.u'), r = w.getBoundingClientRect();
        u.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 36 + 'deg');
        u.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 30 + 'deg');
    });
    const spot = (e: any) => {
        const w = e.target.closest && e.target.closest('[data-spot]');
        if (!w) return;
        const u = w.closest('.u'), r = u.getBoundingClientRect();
        u.style.setProperty('--mx', (e.clientX - r.left) + 'px'); u.style.setProperty('--my', (e.clientY - r.top) + 'px'); u.classList.add('pt');
    };
    root.addEventListener('pointermove', spot);
    root.addEventListener('pointerdown', spot);
    root.addEventListener('pointerout', (e: any) => {
        const w = e.target.closest && e.target.closest('[data-spot]');
        if (w && !(e.relatedTarget && w.contains(e.relatedTarget))) { const u = w.closest('.u'); u.classList.remove('pt'); u.style.removeProperty('--mx'); u.style.removeProperty('--my'); }
    });
    root.addEventListener('pointerout', (e: any) => {
        const w = e.target.closest && e.target.closest('[data-tilt]');
        if (w && !(e.relatedTarget && w.contains(e.relatedTarget))) { const u = w.closest('.u'); u.style.removeProperty('--ry'); u.style.removeProperty('--rx'); }
    });
    root.addEventListener('input', (e: any) => {
        const t = e.target;
        if (!t || !t.getAttribute || t.getAttribute('data-code') === null) return;
        const f = t.parentNode, v = t.value;
        f.classList.remove('b1', 'b2', 'ok');
        if (v.length >= 4) {
            if (v === t.getAttribute('data-code')) f.classList.add('ok');
            else { f.classList.add(f.getAttribute('data-n') === 'b1' ? 'b2' : 'b1'); f.setAttribute('data-n', f.classList.contains('b1') ? 'b1' : 'b2'); }
        }
    });
    root.addEventListener('keydown', (e: any) => {
        const t = e.target as HTMLInputElement;
        if (e.key === 'Backspace' && t.closest && t.closest('[data-otp]') && !t.value && t.previousElementSibling) (t.previousElementSibling as HTMLElement).focus();
    });
    root.addEventListener('input', (e: any) => {
        const t = e.target as HTMLInputElement;
        if (t && t.getAttribute && t.getAttribute('data-count') !== null) {
            const c = t.parentNode && (t.parentNode as HTMLElement).querySelector('.ct');
            if (c) { const n = c.querySelector('i'); if (n) n.textContent = String(t.value.length); c.classList.toggle('hot', t.value.length > (+(t.getAttribute('maxlength') || 80)) * 0.85); }
        }
        const p = t.closest('[data-rng]') as HTMLElement | null;
        if (p) {
            const pct = ((+t.value - +t.min) / (+t.max - +t.min)) * 100;
            p.style.setProperty('--v', pct + '%');
            const o = p.querySelector('output'); if (o) o.textContent = t.value;
        }
        const otp = t.closest('[data-otp]');
        if (otp && t.value && t.nextElementSibling) (t.nextElementSibling as HTMLElement).focus();
    });
}

const STAR = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2.8l2.8 5.9 6.4.9-4.6 4.5 1.1 6.4L12 17.5 6.3 20.5l1.1-6.4L2.8 9.6l6.4-.9z"/></svg>';

export function libE(add: Add) {
    add('live', 'l-switch', 'Switch', 220, 48, 'LIVE. Tap the switch: the knob springs across and the track changes colour.',
        '<span class="lb">Notifications</span><div class="t" data-tg><i></i></div>',
        `& {display:flex;align-items:center;justify-content:space-between;padding:0 4px}
& .lb{font-weight:600;font-size:16px}
& .t{width:60px;height:34px;border-radius:17px;background:var(--sand);position:relative;cursor:pointer;transition:background .25s}
& .t i{position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(42,33,24,.3);transition:transform .35s cubic-bezier(.3,1.6,.5,1),width .2s}
& .t:active i{width:32px}
& .t.on{background:var(--acc)}
& .t.on i{transform:translateX(26px)}
& .t.on:active i{transform:translateX(20px)}`);

    add('live', 'l-seg', 'Segmented control', 240, 46, 'LIVE. Tap an option: the selected one fills dark and the others fade back.',
        '<b data-sel class="on">Day</b><b data-sel>Week</b><b data-sel>Month</b>',
        `& {display:flex;gap:4px;padding:4px;border-radius:23px;background:var(--sand)}
& b{flex:1;display:grid;place-items:center;border-radius:19px;font-size:15px;font-weight:600;color:#7a6a52;cursor:pointer;transition:background .3s cubic-bezier(.3,1.3,.5,1),color .2s,transform .2s}
& b:active{transform:scale(.94)}
& b.on{background:var(--ink);color:#fff}`);

    add('live', 'l-range', 'Slider', 250, 64, 'LIVE. Drag the thumb: the fill follows and the value readout updates.',
        '<div class="w" data-rng><div class="top"><span>Volume</span><output>40</output></div><input type="range" min="0" max="100" value="40"></div>',
        `& .w{--v:40%}
& .top{display:flex;justify-content:space-between;font-weight:600;font-size:14px;margin-bottom:10px}
& output{color:var(--acc);font-variant-numeric:tabular-nums}
& input{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:4px;outline:0;background:linear-gradient(90deg,var(--acc) var(--v),var(--sand) var(--v));cursor:pointer;touch-action:pan-y}
& input::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 8px rgba(42,33,24,.35);transition:transform .15s}
& input:active::-webkit-slider-thumb{transform:scale(1.2)}
& input::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 8px rgba(42,33,24,.35)}`);

    add('live', 'l-field', 'Floating label field', 250, 58, 'LIVE. Tap and type: the label floats up and the border colours in.',
        '<label class="f"><input placeholder=" " type="text" autocomplete="off"><span>Your name</span></label>',
        `& .f{position:relative;display:block;height:58px}
& input{width:100%;height:100%;border:1.5px solid var(--sand);border-radius:16px;background:#fff;padding:20px 16px 4px;font-weight:600;font-size:16px;font-family:inherit;color:var(--ink);outline:0;transition:border-color .2s,box-shadow .2s}
& input:focus{border-color:var(--acc);box-shadow:0 0 0 4px rgba(229,102,58,.15)}
& span{position:absolute;left:17px;top:18px;font-size:16px;color:#8a7a62;pointer-events:none;transform-origin:0 0;transition:transform .22s cubic-bezier(.3,1.2,.5,1),color .2s}
& input:focus+span,& input:not(:placeholder-shown)+span{transform:translateY(-12px) scale(.72);color:var(--acc)}`);

    add('live', 'l-otp', 'Code boxes', 230, 56, 'LIVE. Type digits: each box fills and focus jumps to the next.',
        '<div class="o" data-otp><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"></div>',
        `& .o{display:flex;gap:10px;justify-content:center}
& input{width:48px;height:56px;border-radius:14px;border:1.5px solid var(--sand);background:#fff;text-align:center;font-weight:700;font-size:22px;font-family:inherit;color:var(--ink);outline:0;transition:border-color .2s,transform .2s,box-shadow .2s}
& input:focus{border-color:var(--acc);transform:translateY(-3px);box-shadow:0 8px 14px -8px rgba(229,102,58,.6)}
& input:not(:placeholder-shown){border-color:var(--ink)}`);

    add('live', 'l-stars', 'Star rating', 190, 40, 'LIVE. Tap a star: it and all before it fill gold with a pop.',
        `<b data-star>${STAR}</b><b data-star>${STAR}</b><b data-star>${STAR}</b><b data-star>${STAR}</b><b data-star>${STAR}</b>`,
        `& {display:flex;gap:2px;justify-content:center}
& b{display:grid;place-items:center;cursor:pointer;color:var(--sand);width:36px;height:36px}
& b svg{fill:currentColor;transition:color .2s}
& b.on{color:var(--sun)}
& b.pop svg{animation:$-p .45s cubic-bezier(.3,1.8,.5,1)}
@keyframes $-p{0%{transform:scale(.6) rotate(-20deg)}100%{transform:scale(1) rotate(0)}}`);

    add('live', 'l-menu', 'Dropdown menu', 190, 190, 'LIVE. Tap the button: the menu springs open, tap again to close.',
        '<div class="b" data-tg="up"><span>Options</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></div><div class="m"><p>Edit</p><p>Duplicate</p><p>Share</p><p class="d">Delete</p></div>',
        `& {position:relative}
& {display:block}
& .b{position:absolute;left:0;top:0;width:150px;height:46px;border-radius:16px;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-weight:600;font-size:15px;cursor:pointer}
& .b svg{transition:transform .3s}
& .m{position:absolute;left:0;top:54px;width:150px;padding:6px;border-radius:16px;background:#fff;box-shadow:0 18px 30px -12px rgba(42,33,24,.4);transform-origin:20% 0;transform:scale(.6);opacity:0;pointer-events:none;transition:transform .3s cubic-bezier(.3,1.5,.5,1),opacity .2s}
& .m p{padding:9px 12px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer}
& .m p:hover{background:var(--cream)}
& .m .d{color:#c8442a}
&.on .m{transform:scale(1);opacity:1;pointer-events:auto}
&.on .b svg{transform:rotate(180deg)}`);

    add('live', 'l-acc', 'Accordion', 250, 150, 'LIVE. Tap the header: the panel eases open and the plus turns into a cross.',
        '<div class="h" data-tg="up"><b>How does export work?</b><i></i></div><div class="bd"><div><p>Copy the prompt or the code and paste it to your agent.</p></div></div>',
        `& {display:block}
& .h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:16px;background:#fff;border:1.5px solid var(--sand);cursor:pointer;font-size:15px}
& .h i{width:22px;height:22px;position:relative;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
& .h i::before,& .h i::after{content:"";position:absolute;left:3px;right:3px;top:10px;height:2px;border-radius:1px;background:var(--acc)}
& .h i::after{transform:rotate(90deg)}
& .bd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.3,1,.5,1)}
& .bd>div{overflow:hidden}
& .bd p{padding:12px 16px;font-size:14px;line-height:1.45;color:#6a5a44}
&.on .bd{grid-template-rows:1fr}
&.on .h i{transform:rotate(45deg)}`);

    add('live', 'l-step', 'Stepper', 170, 52, 'LIVE. Tap plus or minus: the number bumps and clamps between 0 and 99.',
        '<b data-step="-1">&minus;</b><span class="n">3</span><b data-step="1">+</b>',
        `& {display:flex;align-items:center;justify-content:space-between;padding:4px;border-radius:26px;background:var(--sand)}
& b{width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:22px;font-weight:600;cursor:pointer;user-select:none;transition:transform .15s}
& b:active{transform:scale(.88)}
& .n{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
& .n.bump{animation:$-b .3s cubic-bezier(.3,1.8,.5,1)}
@keyframes $-b{0%{transform:scale(.7)}100%{transform:scale(1)}}`);

    add('live', 'l-like', 'Like button', 64, 64, 'LIVE. Tap the heart: it fills, pops and sends out a ring.',
        '<div class="k" data-tg><svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><u></u></div>',
        `& .k{position:absolute;inset:4px;border-radius:50%;background:#fff;border:1.5px solid var(--sand);display:grid;place-items:center;cursor:pointer;color:#a99677}
& .k svg{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linejoin:round}
& .k u{position:absolute;inset:0;border-radius:50%;border:3px solid var(--acc);opacity:0}
& .k.on{color:var(--acc);border-color:var(--acc)}
& .k.on svg{fill:currentColor;animation:$-p .5s cubic-bezier(.3,1.8,.5,1)}
& .k.on u{animation:$-r .6s ease-out}
@keyframes $-p{0%{transform:scale(.4)}100%{transform:scale(1)}}
@keyframes $-r{0%{transform:scale(.8);opacity:.8}100%{transform:scale(1.7);opacity:0}}`);
}
