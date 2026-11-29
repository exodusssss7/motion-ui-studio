import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CopyButton, useLocalState } from './storage';
import { ITEMS, CATS, BY_ID, ALL_CSS, BASE_CSS, DECO, markup, markupT, textsOf, attachBehavior, fxFire } from './library';
import { FAMS, FAM_OF, famCount } from './libV';

type El = { uid: string; id: string; x: number; y: number; s: number; t?: Record<string, string>; f?: string };
type Design = { ratio: string; els: El[] };
const RATIOS: Record<string, { label: string; w: number; h: number }> = {
    tall: { label: 'Phone 19.5:9', w: 390, h: 844 },
    std: { label: 'Phone 16:9', w: 360, h: 640 },
    se: { label: 'Small phone', w: 375, h: 667 },
    tab: { label: 'Tablet 4:3', w: 768, h: 1024 },
};
/* Colour tints recolour a placed element with one CSS filter on its wrapper; default is no filter. */
const TINTS: { id: string; label: string; css: string; dot: string }[] = [
    { id: 'ocean', label: 'Ocean', css: 'hue-rotate(195deg)', dot: '#4a90d9' },
    { id: 'forest', label: 'Forest', css: 'hue-rotate(105deg) saturate(.85)', dot: '#5da465' },
    { id: 'sunset', label: 'Sunset', css: 'hue-rotate(325deg)', dot: '#d94f6e' },
    { id: 'plum', label: 'Plum', css: 'hue-rotate(265deg) saturate(.9)', dot: '#8b5e83' },
    { id: 'mono', label: 'Graphite', css: 'saturate(.12)', dot: '#8a8378' },
];
const tintOf = (e: El) => e.f ? TINTS.find(t => t.id === e.f) : undefined;
const TW = 148, TH = 122;
let counter = Date.now() % 100000;
const nextUid = () => 'e' + (counter++).toString(36);

const STAR = <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 3.6l2.6 5.2 5.8.9-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.9z"/></svg>;

function Tile({ id, fav, onFav, onDown, onPreview, badge }: { badge?: number; id: string; fav: boolean; onFav: (id: string) => void; onDown: (e: React.PointerEvent, id: string) => void; onPreview: (id: string) => void }) {
    const it = BY_ID[id];
    const sc = Math.min(1, (TW - 40) / it.w, (TH - 46) / it.h);
    return <div className="ms-tile" onPointerDown={e => onDown(e, id)}>
        <div className="tc" style={{ transform: `scale(${sc}) translate(-50%,-50%)`, width: it.w, height: it.h, left: '50%', top: '46%' }}>
            <div dangerouslySetInnerHTML={{ __html: markup(it) }} />
        </div>
        <div className="tn">{it.name}</div>
        {badge ? <span className="stl">{badge} designs</span> : null}
        <button type="button" className={'fav' + (fav ? ' on' : '')} aria-label={(fav ? 'Unpin ' : 'Pin ') + it.name} title={fav ? 'Remove from Favourites' : 'Pin to Favourites'} onPointerDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onFav(id); }}>{STAR}</button>
        <button type="button" className="eye" aria-label={'Preview ' + it.name} onPointerDown={e => e.stopPropagation()} onClick={() => onPreview(id)}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
    </div>;
}

function buildHtml(design: Design) {
    const r = RATIOS[design.ratio];
    const used = Array.from(new Set(design.els.map(e => e.id)));
    const css = BASE_CSS + '\n' + used.map(id => BY_ID[id].css).join('\n');
    const inner = design.els.map(e => {
        const it = BY_ID[e.id];
        const flt = tintOf(e);
        return `    <!-- ${it.name} (${it.cat}) -->\n    <div style="position:absolute;left:${Math.round(e.x)}px;top:${Math.round(e.y)}px;transform:scale(${e.s.toFixed(2)});transform-origin:0 0${flt ? `;filter:${flt.css}` : ''}">${markupT(it, e.t)}</div>`;
    }).join('\n');
    return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Motion UI screen</title>
<style>
html,body{margin:0;background:#f6efe0;display:grid;place-items:center;min-height:100vh}
.screen{position:relative;width:${r.w}px;height:${r.h}px;background:#fff;overflow:hidden}
${css}
</style></head>
<body>
<div class="screen">
${inner}
</div>${used.length ? `
<script>(${attachBehavior.toString()})(document);</script>` : ''}
</body></html>`;
}

function buildJson(design: Design) {
    const r = RATIOS[design.ratio];
    return JSON.stringify({
        screen: { ratio: design.ratio, width: r.w, height: r.h, background: '#ffffff', name: r.label },
        elements: design.els.map((e, i) => { const it = BY_ID[e.id]; const tint = tintOf(e); return { order: i + 1, component: it.id, name: it.name, category: it.cat, x: Math.round(e.x), y: Math.round(e.y), width: it.w, height: it.h, scale: +e.s.toFixed(2), ...(e.t && Object.keys(e.t).length ? { text: e.t } : {}), ...(tint ? { color: tint.id } : {}), motion: it.desc }; }),
    }, null, 2);
}

function buildAgent(design: Design) {
    const r = RATIOS[design.ratio];
    const list = design.els.map((e, i) => { const it = BY_ID[e.id]; const tint = tintOf(e); return `${i + 1}. ${it.name} (${it.cat}) at x=${Math.round(e.x)}, y=${Math.round(e.y)}, size ${it.w}x${it.h}, scale ${e.s.toFixed(2)}.${e.t && Object.keys(e.t).length ? ' Custom text: ' + JSON.stringify(Object.values(e.t)) + '.' : ''}${tint ? ' Colour: ' + tint.label + ' tint (CSS filter ' + tint.css + ' on the element wrapper).' : ''} Motion: ${it.desc}`; }).join('\n');
    return `Recreate this screen exactly. Screen: ${r.w}x${r.h}px (${r.label}), plain white background, cream/terracotta palette unless an element lists a Colour tint.
Keep every animation as described. The motion is CSS, mostly transform and opacity, built to target 60fps (actual smoothness depends on the device). The interactive behaviour (taps, typing, dragging) comes from one small plain JavaScript script at the end of the HTML. Keep that script and the data-* attributes on the elements, or the controls will not respond. Do not replace the motion with static shapes or simplify it.

Elements, back to front:
${list || '(no elements yet)'}

Ready to use code (HTML + CSS, no dependencies; it includes a tiny script for the taps, typing and dragging). Place it as is, or port each component to your framework and keep the keyframes unchanged:

${buildHtml(design)}`;
}

export function App() {
    const [design, setDesign, saved] = useLocalState<Design>('motion-ui.design.v1', { ratio: 'tall', els: [] });
    const [favs, setFavs, favSaved] = useLocalState<string[]>('motion-ui.favs.v2', []);
    const [cat, setCat] = useState('live');
    const [q, setQ] = useState('');
    const [sel, setSel] = useState<string | null>(null);
    const [previewItem, setPreviewItem] = useState<string | null>(null);
    const [screenPrev, setScreenPrev] = useState(false);
    const [replay, setReplay] = useState(0);
    const [ghost, setGhost] = useState<{ id: string; x: number; y: number } | null>(null);
    const [exportOpen, setExportOpen] = useState(false);
    const [tab, setTab] = useState<'agent' | 'html' | 'json'>('agent');
    const [W, setW] = useState(360);
    const [guides, setGuides] = useState(true);
    const [editTxt, setEditTxt] = useState(false);
    const [styleOpen, setStyleOpen] = useState(false);
    const [viewFam, setViewFam] = useState<string | null>(null);
    const [desOpen, setDesOpen] = useState(false);
    const [swapUid, setSwapUid] = useState<string | null>(null);
    const libRef = useRef<HTMLDivElement>(null);
    const [layersOpen, setLayersOpen] = useState(false);
    const [impOpen, setImpOpen] = useState(false);
    const [impText, setImpText] = useState('');
    const [impMsg, setImpMsg] = useState('');
    const stageRef = useRef<HTMLDivElement>(null);
    const screenRef = useRef<HTMLDivElement>(null);
    const guideRef = useRef<HTMLDivElement>(null);
    const guideHRef = useRef<HTMLDivElement>(null);
    const guidesRef = useRef(true);
    const exportRef = useRef<HTMLDivElement>(null);
    const dr = useRef<{ id: string; sx: number; sy: number; type: string; active: boolean; timer?: number } | null>(null);
    const designRef = useRef(design);
    designRef.current = design;
    const selRef = useRef(sel);
    selRef.current = sel;

    // Undo/redo history (session only; capped at 60 steps)
    const past = useRef<Design[]>([]);
    const future = useRef<Design[]>([]);
    const lastKey = useRef<string | null>(null);
    const [hTick, setHTick] = useState(0);
    void hTick;

    const r = RATIOS[design.ratio] || RATIOS.tall;
    const maxH = W < 700 ? 410 : 640;
    const scale = Math.min((W - 24) / (r.w + 14), maxH / r.h);

    useLayoutEffect(() => {
        const el = stageRef.current; if (!el) return;
        const ro = new ResizeObserver(() => setW(el.clientWidth));
        ro.observe(el); setW(el.clientWidth);
        return () => ro.disconnect();
    }, []);

    /* Every design change goes through commit so it is undoable. A coalescing key
       merges one continuous gesture (typing in one panel, dragging one slider) into one step. */
    const commit = (fn: (d: Design) => Design, key?: string) => {
        const cur = designRef.current;
        const next = fn(cur);
        if (next === cur) return;
        if (!key || lastKey.current !== key) {
            past.current.push(cur);
            if (past.current.length > 60) past.current.shift();
            future.current = [];
            lastKey.current = key ?? null;
        }
        setDesign(next);
        setHTick(t => t + 1);
    };
    const undo = () => {
        const p = past.current; if (!p.length) return;
        const prev = p[p.length - 1];
        past.current = p.slice(0, -1);
        future.current = [designRef.current, ...future.current.slice(0, 59)];
        lastKey.current = null;
        setSel(null); setDesign(prev); setHTick(t => t + 1);
    };
    const redo = () => {
        const f = future.current; if (!f.length) return;
        const next = f[0];
        future.current = f.slice(1);
        past.current = [...past.current, designRef.current];
        lastKey.current = null;
        setSel(null); setDesign(next); setHTick(t => t + 1);
    };
    const undoRef = useRef(undo); undoRef.current = undo;
    const redoRef = useRef(redo); redoRef.current = redo;

    const select = (uid: string | null) => { if (uid !== swapRef.current) setSwapUid(null); setSel(uid); lastKey.current = null; if (!uid) { setEditTxt(false); setStyleOpen(false); } };
    const addEl = (id: string, x?: number, y?: number) => {
        const it = BY_ID[id];
        const n = designRef.current.els.length;
        const el: El = { uid: nextUid(), id, s: 1, x: x ?? Math.max(0, (r.w - it.w) / 2), y: y ?? Math.min(r.h - it.h, r.h * 0.18 + n * 14 % 200) };
        commit(d => ({ ...d, els: [...d.els, el] }));
        select(el.uid);
    };

    const viewFamRef = useRef<string | null>(null); viewFamRef.current = viewFam;
    const swapRef = useRef<string | null>(null); swapRef.current = swapUid && swapUid === sel ? swapUid : null;
    const openFam = (f: string, swap: boolean) => { setViewFam(f); setSwapUid(swap ? sel : null); setQ(''); window.setTimeout(() => libRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); };
    const swapTo = (id: string, uidArg?: string) => {
        const uid = uidArg || swapRef.current; if (!uid) return;
        const keep = (e: El) => (e.t && textsOf(BY_ID[id]).length === textsOf(BY_ID[e.id]).length) ? e.t : undefined;
        commit(d => ({ ...d, els: d.els.map(e => { if (e.uid !== uid) return e; const n: El = { ...e, id }; const t = keep(e); if (t) n.t = t; else delete n.t; return n; }) }));
    };
    const tapTile = (id: string) => {
        const fm = FAM_OF[id];
        if (fm && fm === id && !viewFamRef.current) { openFamRef.current(fm, false); return; }
        if (swapRef.current) { swapToRef.current(id); return; }
        addElRef.current(id);
    };
    const tapRef = useRef(tapTile); tapRef.current = tapTile;
    const openFamRef = useRef(openFam); openFamRef.current = openFam;
    const swapToRef = useRef(swapTo); swapToRef.current = swapTo;
    const addElRef = useRef(addEl); addElRef.current = addEl;
    // library drag (mouse: move to start; touch: press and hold)
    const scaleRef = useRef(scale); scaleRef.current = scale;
    guidesRef.current = guides;
    const kickRef = useRef<(e: PointerEvent) => void>(() => {});
    const onTileDown = (e: React.PointerEvent, id: string) => {
        if (e.button > 0) return;
        const d = { id, sx: e.clientX, sy: e.clientY, type: e.pointerType, active: false } as NonNullable<typeof dr.current>;
        dr.current = d;
        if (e.pointerType !== 'mouse') {
            d.timer = window.setTimeout(() => {
                if (dr.current === d) { d.active = true; setGhost({ id, x: d.sx, y: d.sy }); kickRef.current({ clientX: d.sx, clientY: d.sy } as PointerEvent); if (navigator.vibrate) navigator.vibrate(10); }
            }, 230);
        }
    };
    useEffect(() => {
        const move = (e: PointerEvent) => {
            const d = dr.current; if (!d) return;
            const dist = Math.hypot(e.clientX - d.sx, e.clientY - d.sy);
            if (!d.active) {
                if (d.type === 'mouse' && dist > 5) { d.active = true; setGhost({ id: d.id, x: e.clientX, y: e.clientY }); kick(e); }
                else if (d.type !== 'mouse' && dist > 9) { window.clearTimeout(d.timer); dr.current = null; }
                return;
            }
            setGhost({ id: d.id, x: e.clientX, y: e.clientY }); kick(e);
        };
        const up = (e: PointerEvent) => {
            const d = dr.current; if (!d) return;
            window.clearTimeout(d.timer); dr.current = null;
            if (!d.active) { tapRef.current(d.id); return; }
            setGhost(null);
            const rect = screenRef.current?.getBoundingClientRect();
            if (rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
                const it = BY_ID[d.id], s = scaleRef.current;
                addEl(d.id, (e.clientX - rect.left) / s - it.w / 2, (e.clientY - rect.top) / s - it.h / 2);
            }
        };
        const cancel = () => { if (dr.current) window.clearTimeout(dr.current.timer); dr.current = null; setGhost(null); };
        // auto-scroll while dragging a tile: near the top or bottom edge of what is visible, the page scrolls toward it
        const rootEl = document.querySelector('.ms') as HTMLElement | null;
        const vis = { top: 0, bottom: window.innerHeight };
        let io: IntersectionObserver | null = null; let lastScroll = 0;
        if (rootEl && 'IntersectionObserver' in window) {
            io = new IntersectionObserver(es => { const en = es[es.length - 1]; if (en && en.isIntersecting && performance.now() - lastScroll > 300) { vis.top = en.intersectionRect.top; vis.bottom = en.intersectionRect.bottom; } }, { threshold: Array.from({ length: 51 }, (_, i) => i / 50) });
            io.observe(rootEl);
        }
        let pos = { x: 0, y: 0 }, raf = 0, lastIo = 0;
        const probe = document.createElement('div');
        probe.style.cssText = 'position:absolute;left:0;width:1px;height:1px;pointer-events:none;visibility:hidden';
        const scrollPage = (dy: number) => {
            const se = document.scrollingElement as HTMLElement;
            if (se.scrollHeight - se.clientHeight > 4) { window.scrollBy(0, dy); return; }
            const total = document.documentElement.scrollHeight;
            const y = Math.max(0, Math.min(total - 1, (dy > 0 ? vis.bottom : vis.top) + dy + window.scrollY));
            probe.style.top = y + 'px'; document.body.appendChild(probe);
            probe.scrollIntoView({ block: dy > 0 ? 'end' : 'start', inline: 'nearest', behavior: 'instant' as ScrollBehavior });
            probe.remove();
            const hh = vis.bottom - vis.top;
            if (dy > 0) { vis.bottom = y; vis.top = y - hh; } else { vis.top = y; vis.bottom = y + hh; }
        };
        const loop = (t: number) => {
            raf = 0;
            const d = dr.current; if (!d || !d.active) return;
            if (io && rootEl && t - lastIo > 150) { lastIo = t; io.unobserve(rootEl); io.observe(rootEl); }
            const h = vis.bottom - vis.top;
            const zone = Math.max(60, Math.min(170, h * 0.3));
            const fromTop = pos.y - vis.top, fromBot = vis.bottom - pos.y;
            let dy = 0;
            if (fromTop < zone && pos.y < d.sy - 12) dy = -Math.min(26, 4 + (1 - Math.max(0, fromTop) / zone) * 22);
            else if (fromBot < zone && pos.y > d.sy + 12) dy = Math.min(26, 4 + (1 - Math.max(0, fromBot) / zone) * 22);
            if (dy) { lastScroll = t; scrollPage(dy); }
            raf = requestAnimationFrame(loop);
        };
        const kick = (e: PointerEvent) => { pos = { x: e.clientX, y: e.clientY }; if (!raf) raf = requestAnimationFrame(loop); };
        kickRef.current = kick;
        const tm = (e: TouchEvent) => { if (dr.current && (dr.current.active || dr.current.type !== 'mouse') && dr.current.active) e.preventDefault(); };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', cancel); window.addEventListener('touchmove', tm, { passive: false });
        return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); window.removeEventListener('touchmove', tm); if (raf) cancelAnimationFrame(raf); io?.disconnect(); probe.remove(); };
    }, [saved.ready]);

    // moving elements on canvas: direct DOM transforms for smoothness, commit on release
    const elRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const onElDown = (e: React.PointerEvent, el: El) => {
        e.stopPropagation(); select(el.uid);
        const node = elRefs.current[el.uid]; if (!node) return;
        const it = BY_ID[el.id];
        const sx = e.clientX, sy = e.clientY, ox = el.x, oy = el.y;
        let nx = ox, ny = oy;
        node.setPointerCapture(e.pointerId); node.classList.add('drag');
        // long press (about half a second without moving) opens the designs sheet for family buttons
        let lp: number | undefined; let lpFired = false;
        const lpStop = () => { if (lp) { window.clearTimeout(lp); lp = undefined; } node.classList.remove('press'); };
        if (FAM_OF[el.id]) {
            node.classList.add('press');
            lp = window.setTimeout(() => {
                lp = undefined; lpFired = true; node.classList.remove('press');
                try { node.releasePointerCapture(e.pointerId); } catch { /* already released */ }
                upx(); if (navigator.vibrate) try { navigator.vibrate(18); } catch { /* ignore */ }
                setDesOpen(true);
            }, 520);
        }
        const mv = (ev: PointerEvent) => {
            if (lp && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) lpStop();
            const s = scaleRef.current;
            nx = ox + (ev.clientX - sx) / s; ny = oy + (ev.clientY - sy) / s;
            const w = it.w * el.s, h = it.h * el.s;
            nx = Math.max(-w + 24, Math.min(r.w - 24, nx)); ny = Math.max(-h + 24, Math.min(r.h - 24, ny));
            let gx: number | null = null, gy: number | null = null;
            if (guidesRef.current) {
                const tol = 7 / s;
                const xs: [number, number][] = [[r.w / 2, 1], [16, 0], [r.w - 16, 2]];
                const ys: [number, number][] = [[r.h / 2, 1], [16, 0], [r.h - 16, 2]];
                designRef.current.els.forEach(o => { if (o.uid === el.uid) return; const ot = BY_ID[o.id]; xs.push([o.x + ot.w * o.s / 2, 1]); ys.push([o.y + ot.h * o.s / 2, 1]); });
                let bx = tol, by = tol;
                for (const [g, k] of xs) { const cur = nx + (k === 1 ? w / 2 : k === 2 ? w : 0); if (Math.abs(cur - g) < bx) { bx = Math.abs(cur - g); nx = g - (k === 1 ? w / 2 : k === 2 ? w : 0); gx = g; } }
                for (const [g, k] of ys) { const cur = ny + (k === 1 ? h / 2 : k === 2 ? h : 0); if (Math.abs(cur - g) < by) { by = Math.abs(cur - g); ny = g - (k === 1 ? h / 2 : k === 2 ? h : 0); gy = g; } }
            }
            node.style.transform = `translate3d(${nx}px,${ny}px,0) scale(${el.s})`;
            if (guideRef.current) { guideRef.current.style.opacity = gx !== null ? '1' : '0'; if (gx !== null) guideRef.current.style.left = gx + 'px'; }
            if (guideHRef.current) { guideHRef.current.style.opacity = gy !== null ? '1' : '0'; if (gy !== null) guideHRef.current.style.top = gy + 'px'; }
        };
        function upx() {
            lpStop();
            node.removeEventListener('pointermove', mv); node.removeEventListener('pointerup', upx); node.removeEventListener('pointercancel', upx);
            node.classList.remove('drag');
            if (guideRef.current) guideRef.current.style.opacity = '0';
            if (guideHRef.current) guideHRef.current.style.opacity = '0';
            if (!lpFired && Math.abs(nx - ox) < 0.01 && Math.abs(ny - oy) < 0.01) { const fu = node.querySelector('.u[data-fx]'); if (fu) fxFire(fu, sx, sy); }
            if (Math.abs(nx - ox) > 0.01 || Math.abs(ny - oy) > 0.01) commit(d => ({ ...d, els: d.els.map(x => x.uid === el.uid ? { ...x, x: nx, y: ny } : x) }));
        }
        node.addEventListener('pointermove', mv); node.addEventListener('pointerup', upx); node.addEventListener('pointercancel', upx);
    };

    // corner resize grip: drag the handle at the bottom-right of the selected element to resize it
    const gripRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const onGripDown = (e: React.PointerEvent, el: El) => {
        e.stopPropagation(); e.preventDefault();
        const node = elRefs.current[el.uid]; const grip = gripRef.current; if (!node || !grip) return;
        const it = BY_ID[el.id];
        const sx = e.clientX, sy = e.clientY, s0 = el.s;
        const dd = it.w * it.w + it.h * it.h;
        let ns = s0;
        grip.setPointerCapture(e.pointerId); grip.classList.add('act');
        const show = () => { if (badgeRef.current) { badgeRef.current.textContent = Math.round(it.w * ns) + ' \u00d7 ' + Math.round(it.h * ns) + ' px \u00b7 ' + Math.round(ns * 100) + '%'; badgeRef.current.style.opacity = '1'; } };
        show();
        const mv = (ev: PointerEvent) => {
            const sc = scaleRef.current;
            const dx = (ev.clientX - sx) / sc, dy = (ev.clientY - sy) / sc;
            ns = s0 + (dx * it.w + dy * it.h) / dd;
            ns = Math.max(.4, Math.min(2.5, Math.max(s0, Math.min((r.w - el.x) / it.w, (r.h - el.y) / it.h)), ns));
            if (Math.abs(ns - 1) < .03) ns = 1;
            node.style.transform = `translate3d(${el.x}px,${el.y}px,0) scale(${ns})`;
            { const kk = 16 / scaleRef.current; grip.style.left = Math.max(kk, Math.min(r.w - kk, el.x + it.w * ns)) + 'px'; grip.style.top = Math.max(kk, Math.min(r.h - kk, el.y + it.h * ns)) + 'px'; }
            if (badgeRef.current) { badgeRef.current.style.left = (el.x + it.w * ns / 2) + 'px'; badgeRef.current.style.top = Math.min(r.h - 40 / scaleRef.current, el.y + it.h * ns) + 'px'; }
            show();
        };
        const upx = () => {
            grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', upx); grip.removeEventListener('pointercancel', upx);
            grip.classList.remove('act');
            if (badgeRef.current) badgeRef.current.style.opacity = '0';
            if (Math.abs(ns - s0) > 0.0005) commit(d => ({ ...d, els: d.els.map(x => x.uid === el.uid ? { ...x, s: ns } : x) }));
            else { node.style.transform = `translate3d(${el.x}px,${el.y}px,0) scale(${s0})`; }
        };
        grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', upx); grip.addEventListener('pointercancel', upx);
    };

    const selEl = design.els.find(e => e.uid === sel) || null;
    const dup = () => { if (!selEl) return; const c = { ...selEl, uid: nextUid(), x: selEl.x + 18, y: selEl.y + 18 }; commit(d => ({ ...d, els: [...d.els, c] })); select(c.uid); };
    const del = () => { if (!selEl) return; commit(d => ({ ...d, els: d.els.filter(e => e.uid !== selEl.uid) })); select(null); };
    const delRef = useRef(del); delRef.current = del;
    const dupRef = useRef(dup); dupRef.current = dup;
    const delUid = (uid: string) => { commit(d => ({ ...d, els: d.els.filter(e => e.uid !== uid) })); if (selRef.current === uid) select(null); };
    const front = () => { if (!selEl) return; commit(d => ({ ...d, els: [...d.els.filter(e => e.uid !== selEl.uid), selEl] })); };
    const moveLayer = (uid: string, dir: 1 | -1) => {
        commit(d => {
            const i = d.els.findIndex(e => e.uid === uid);
            const j = i + dir;
            if (i < 0 || j < 0 || j >= d.els.length) return d;
            const els = d.els.slice();
            [els[i], els[j]] = [els[j], els[i]];
            return { ...d, els };
        });
    };
    const centre = (axis: 'x' | 'y' | 'xy') => { if (!selEl) return; const it = BY_ID[selEl.id]; commit(d => ({ ...d, els: d.els.map(e => e.uid === selEl.uid ? { ...e, ...(axis !== 'y' ? { x: (r.w - it.w * e.s) / 2 } : {}), ...(axis !== 'x' ? { y: (r.h - it.h * e.s) / 2 } : {}) } : e) })); };
    const CAP: Record<string, number> = { 'l-chips': 8, 'n-pills': 6, 'n-bottom': 6, 'tx-badge': 10, 'tx-cap': 30, 'b-3d': 14, 'b-copy': 12, 'l-seg': 8, 'seg': 8, 'pp-btn': 14, 'pp-btn-kraft': 14, 'pp-btn-torn': 14, 'pp-btn-fold': 8, 'pp-btn-stamp': 10, 'pp-btn-tape': 14, 'pp-tabs': 8, 'pp-chips': 8, 'pp-nav': 6, 'pp-progress': 14, 'pp-radio': 14 };
    const maxLen = (d: string) => selEl && CAP[selEl.id] ? CAP[selEl.id] : d.length > 60 ? 140 : Math.min(40, Math.max(d.length + 6, Math.round(d.length * 1.5)));
    const selTexts = selEl ? textsOf(BY_ID[selEl.id]) : [];
    const setText = (i: number, v: string) => { if (!selEl) return; commit(d => ({ ...d, els: d.els.map(e => e.uid === selEl.uid ? { ...e, t: { ...(e.t || {}), [i]: v } } : e) }), 'txt:' + selEl.uid); };
    const resetText = () => { if (!selEl) return; commit(d => ({ ...d, els: d.els.map(e => { if (e.uid !== selEl.uid) return e; const { t, ...rest } = e; return rest as El; }) })); };
    const setScale = (pct: number) => { if (!selEl) return; const s = Math.max(.4, Math.min(2.5, pct / 100)); commit(d => ({ ...d, els: d.els.map(e => e.uid === selEl.uid ? { ...e, s } : e) }), 'scl:' + selEl.uid); };
    const stepScale = (delta: number) => { if (!selEl) return; const s = Math.max(.4, Math.min(2.5, Math.round((selEl.s + delta) * 20) / 20)); commit(d => ({ ...d, els: d.els.map(e => e.uid === selEl.uid ? { ...e, s } : e) })); };
    const stepRef = useRef(stepScale); stepRef.current = stepScale;
    const setTint = (f?: string) => { if (!selEl) return; commit(d => ({ ...d, els: d.els.map(e => { if (e.uid !== selEl.uid) return e; if (!f) { const { f: _drop, ...rest } = e; return rest as El; } return { ...e, f }; }) })); };
    const toggleFav = (id: string) => { if (!favSaved.ready) return; setFavs(favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]); };

    // keyboard: undo/redo and delete, outside text fields
    useEffect(() => {
        const kd = (e: KeyboardEvent) => {
            const t = e.target as HTMLElement | null;
            if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redoRef.current(); else undoRef.current(); }
            else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redoRef.current(); }
            else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && selRef.current) { e.preventDefault(); dupRef.current(); }
            else if (e.key === 'Escape' && selRef.current) { select(null); }
            else if (selRef.current && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                const st = e.shiftKey ? 10 : 1, uid = selRef.current;
                const dx = e.key === 'ArrowLeft' ? -st : e.key === 'ArrowRight' ? st : 0, dy = e.key === 'ArrowUp' ? -st : e.key === 'ArrowDown' ? st : 0;
                commit(d => ({ ...d, els: d.els.map(x => x.uid === uid ? { ...x, x: x.x + dx, y: x.y + dy } : x) }), 'nudge:' + uid);
            }
            else if ((e.key === '+' || e.key === '=' || e.key === '-') && selRef.current) { e.preventDefault(); stepRef.current(e.key === '-' ? -.05 : .05); }
            else if ((e.key === 'Delete' || e.key === 'Backspace') && selRef.current) { e.preventDefault(); delRef.current(); }
        };
        window.addEventListener('keydown', kd);
        return () => window.removeEventListener('keydown', kd);
    });

    const exportText = useMemo(() => !exportOpen ? '' : tab === 'agent' ? buildAgent(design) : tab === 'html' ? buildHtml(design) : buildJson(design), [exportOpen, tab, design]);
    const openExport = () => { setExportOpen(true); setTimeout(() => exportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
    const dlgItem = useRef<HTMLDialogElement>(null);
    const dlgScreen = useRef<HTMLDialogElement>(null);
    useEffect(() => { const d = dlgItem.current; if (!d) return; if (previewItem && !d.open) d.showModal(); if (!previewItem && d.open) d.close(); }, [previewItem]);
    useEffect(() => { const d = dlgScreen.current; if (!d) return; if (screenPrev && !d.open) d.showModal(); if (!screenPrev && d.open) d.close(); }, [screenPrev]);
    const dlgDes = useRef<HTMLDialogElement>(null);
    const desFam = selEl && FAM_OF[selEl.id] ? FAMS.find(x => x.id === FAM_OF[selEl.id]) : undefined;
    const desShow = desOpen && !!desFam && !!selEl;
    const desAt = useRef(0);
    useEffect(() => { const d = dlgDes.current; if (!d) return; if (desShow && !d.open) { desAt.current = Date.now(); d.showModal(); } if (!desShow && d.open) d.close(); }, [desShow]);
    useEffect(() => { if (desOpen && !desShow) setDesOpen(false); }, [desOpen, desShow]);
    useEffect(() => { if (dlgItem.current) attachBehavior(dlgItem.current); if (dlgScreen.current) attachBehavior(dlgScreen.current); if (dlgDes.current) attachBehavior(dlgDes.current); }, []);
    const applyImport = () => {
        try {
            const j = JSON.parse(impText);
            const els: El[] = (j.elements || []).filter((e: any) => BY_ID[e.component]).map((e: any) => {
                const tint = e.color !== undefined ? TINTS.find(t => t.id === String(e.color).toLowerCase() || t.label.toLowerCase() === String(e.color).toLowerCase()) : undefined;
                return { uid: nextUid(), id: e.component, x: +e.x || 0, y: +e.y || 0, s: +e.scale || 1, ...(e.text && typeof e.text === 'object' ? { t: Object.fromEntries(Object.entries(e.text).map(([k, v]) => [String(k), String(v)])) } : {}), ...(tint ? { f: tint.id } : {}) };
            });
            if (!els.length) { setImpMsg('No known elements found in that JSON.'); return; }
            const ratio = RATIOS[j.screen?.ratio] ? j.screen.ratio : (Object.keys(RATIOS).find(k => RATIOS[k].w === j.screen?.width && RATIOS[k].h === j.screen?.height) || design.ratio);
            commit(() => ({ ratio, els })); select(null); setImpMsg('Imported ' + els.length + ' element' + (els.length === 1 ? '' : 's') + '.'); setImpOpen(false); setImpText('');
        } catch { setImpMsg('That is not valid layout JSON. Paste the JSON layout from the Export panel.'); }
    };
    const qNorm = q.trim().toLowerCase();
    const tiles = qNorm
        ? ITEMS.filter(i => (i.name + ' ' + i.desc + ' ' + (CATS.find(c => c.id === i.cat)?.label || '')).toLowerCase().includes(qNorm))
        : cat === 'favs'
            ? ITEMS.filter(i => favs.includes(i.id))
            : ITEMS.filter(i => i.cat === cat && !i.hid);
    const saveMsg = saved.ready ? saved.message : 'Loading your saved screen\u2026';
    const saveBad = !!saved.ready && !!saved.message && /not|fail|unavailable|error|off/i.test(saved.message);
    const canUndo = past.current.length > 0;
    const canRedo = future.current.length > 0;

    return <div className="ms">
        <style>{ALL_CSS}</style>
        <div className="ms-top">
            <div className="ms-brand"><div className="ms-mark"><i /><b /></div>Motion UI Studio</div>
            <div className="ms-row" style={{ margin: 0 }}>
                <button type="button" className="ms-btn" onClick={() => { setImpOpen(!impOpen); setImpMsg(''); }}>Import</button>
                <button type="button" className="ms-btn pri" onClick={openExport} disabled={design.els.length === 0}>Export</button>
            </div>
        </div>
        <div className="ms-grid">
            <div className="ms-stage" ref={stageRef}>
                <div className="ms-chips ratio">
                    {Object.entries(RATIOS).map(([k, v]) => <button key={k} type="button" className={'ms-chip' + (design.ratio === k ? ' on' : '')} onClick={() => { if (k === design.ratio) return; commit(d => ({ ratio: k, els: d.els.map(e => { const it = BY_ID[e.id]; if (!it) return e; const nw = RATIOS[k].w, nh = RATIOS[k].h; return { ...e, x: Math.round(Math.max(0, Math.min(e.x, nw - it.w * e.s))), y: Math.round(Math.max(0, Math.min(e.y, nh - it.h * e.s))) }; }) })); }}>{v.label}</button>)}
                </div>
                <div className="ms-canvaswrap">
                    <div ref={screenRef} className="ms-screen" style={{ width: r.w * scale, height: r.h * scale }} onPointerDown={() => select(null)}>
                        <div className="ms-inner" style={{ width: r.w, height: r.h, transform: `scale(${scale})` }}>
                            {design.els.map((e, i) => {
                                const it = BY_ID[e.id];
                                const flt = tintOf(e);
                                return <div key={e.uid} ref={n => { elRefs.current[e.uid] = n; }} className={'ms-el' + (sel === e.uid ? ' sel' : '')} style={{ width: it.w, height: it.h, zIndex: i + 1, transform: `translate3d(${e.x}px,${e.y}px,0) scale(${e.s})` }} onPointerDown={ev => onElDown(ev, e)} onContextMenu={ev => ev.preventDefault()} onDoubleClick={() => { select(e.uid); setEditTxt(true); setStyleOpen(false); }}>
                                    <div style={flt ? { filter: flt.css } : undefined} dangerouslySetInnerHTML={{ __html: markupT(it, e.t) }} />
                                    <div className="cover" />
                                </div>;
                            })}
                            {guides && <><div className="ms-cross v" /><div className="ms-cross h" /></>}
                            {selEl && (() => { const it = BY_ID[selEl.id]; const k = 1 / scale; const gx = Math.max(16 * k, Math.min(r.w - 16 * k, selEl.x + it.w * selEl.s)), gy = Math.max(16 * k, Math.min(r.h - 16 * k, selEl.y + it.h * selEl.s)); return <>
                                <div ref={gripRef} className="ms-grip" role="slider" aria-label={'Resize ' + it.name + ', drag the corner'} aria-valuemin={40} aria-valuemax={250} aria-valuenow={Math.round(selEl.s * 100)} style={{ left: gx, top: gy, transform: `translate(-50%,-50%) scale(${k})` }} onPointerDown={ev => onGripDown(ev, selEl)}><i><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></i></div>
                                <div ref={badgeRef} className="ms-gbadge" style={{ left: selEl.x + it.w * selEl.s / 2, top: Math.min(r.h - 40 * k, selEl.y + it.h * selEl.s), transform: `translate(-50%,10px) scale(${k})` }} />
                            </>; })()}
                            <div className="ms-guide" ref={guideRef} />
                            <div className="ms-guide h" ref={guideHRef} />
                        </div>
                        {design.els.length === 0 && <div className="ms-empty"><span>Drag a motion element here<br />or tap one below</span></div>}
                    </div>
                </div>
                <div className="ms-bar">
                    <button type="button" className="ms-btn sm" onClick={undo} disabled={!canUndo}>Undo</button>
                    <button type="button" className="ms-btn sm" onClick={redo} disabled={!canRedo}>Redo</button>
                    <button type="button" className="ms-btn sm pri" onClick={() => { select(null); setReplay(replay + 1); setScreenPrev(true); }} disabled={design.els.length === 0}>Preview screen</button>
                    {selEl && <>
                        {selTexts.length > 0 && <button type="button" className={'ms-btn sm' + (editTxt ? ' pri' : '')} onClick={() => { setEditTxt(!editTxt); if (!editTxt) setStyleOpen(false); }}>Edit text</button>}
                        {selEl && FAM_OF[selEl.id] && <button type="button" className={'ms-btn sm pri' + (desOpen ? ' on' : '')} onClick={() => setDesOpen(true)}>Browse designs</button>}
                        <button type="button" className={'ms-btn sm' + (styleOpen ? ' pri' : '')} onClick={() => { setStyleOpen(!styleOpen); if (!styleOpen) setEditTxt(false); }}>Size &amp; colour</button>
                        <button type="button" className="ms-btn sm" onClick={dup}>Duplicate</button>
                        <button type="button" className="ms-btn sm acc" onClick={del}>Delete</button>
                    </>}
                    <button type="button" className={'ms-btn sm' + (guides ? ' pri' : '')} onClick={() => setGuides(!guides)}>{guides ? 'Guides on' : 'Guides off'}</button>
                    {!selEl && design.els.length > 0 && <button type="button" className="ms-btn sm" onClick={() => { commit(d => ({ ...d, els: [] })); }}>Clear screen</button>}
                </div>
                {layersOpen && design.els.length > 0 && <div className="ms-export ms-layers">
                    <div className="ms-row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                        <h3>Layers · {design.els.length} element{design.els.length === 1 ? '' : 's'}</h3>
                        <button type="button" className="ms-btn sm" onClick={() => setLayersOpen(false)}>Done</button>
                    </div>
                    <p>Front is at the top. Tap a row to select the element, then move it up or down.</p>
                    {design.els.map((e, i) => ({ e, i })).reverse().map(({ e, i }) => {
                        const it = BY_ID[e.id];
                        return <div key={e.uid} className={'ms-lrow' + (sel === e.uid ? ' sel' : '')} onClick={() => select(e.uid)}>
                            <span className="nm">{it.name}</span>
                            <span className="lc">{it.w}x{it.h}{e.s !== 1 ? ' · ' + Math.round(e.s * 100) + '%' : ''}</span>
                            <button type="button" className="ms-btn sm" aria-label={'Move ' + it.name + ' towards front'} disabled={i === design.els.length - 1} onClick={ev => { ev.stopPropagation(); moveLayer(e.uid, 1); }}>Up</button>
                            <button type="button" className="ms-btn sm" aria-label={'Move ' + it.name + ' towards back'} disabled={i === 0} onClick={ev => { ev.stopPropagation(); moveLayer(e.uid, -1); }}>Down</button>
                            <button type="button" className="ms-btn sm" aria-label={'Delete ' + it.name} onClick={ev => { ev.stopPropagation(); delUid(e.uid); }}>Del</button>
                        </div>;
                    })}
                </div>}
                {selEl && styleOpen && <div className="ms-export">
                    <div className="ms-row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                        <h3>Size &amp; colour · {BY_ID[selEl.id].name}</h3>
                        <button type="button" className="ms-btn sm" onClick={() => setStyleOpen(false)}>Done</button>
                    </div>
                    <label className="ms-fld ms-size"><span aria-hidden="true">&#x25ef;</span>
                        <input type="range" min={40} max={250} step={5} value={Math.round(selEl.s * 100)} onChange={e => setScale(+e.target.value)} aria-label="Size, percent" />
                        <em>{Math.round(selEl.s * 100)}%</em>
                        <button type="button" className="ms-btn sm" onClick={() => setScale(100)} disabled={selEl.s === 1}>Reset</button>
                    </label>
                    <div className="ms-swrow" role="group" aria-label="Colour tint">
                        <button type="button" className={'ms-sw orig' + (!selEl.f ? ' on' : '')} onClick={() => setTint(undefined)} aria-pressed={!selEl.f}><i style={{ background: 'conic-gradient(#e5663a 0 25%,#7d9a68 0 50%,#6ea4c8 0 75%,#f1bf4b 0)' }} />Original</button>
                        {TINTS.map(t => <button key={t.id} type="button" className={'ms-sw' + (selEl.f === t.id ? ' on' : '')} onClick={() => setTint(t.id)} aria-pressed={selEl.f === t.id}><i style={{ background: t.dot }} />{t.label}</button>)}
                    </div>
                </div>}
                {selEl && editTxt && selTexts.length > 0 && <div className="ms-export ms-txt">
                    <div className="ms-row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                        <h3>Edit text · {BY_ID[selEl.id].name}</h3>
                        <button type="button" className="ms-btn sm" onClick={() => { setEditTxt(false); lastKey.current = null; }}>Done</button>
                    </div>
                    {selTexts.map((x, n) => <label key={selEl.uid + x.i} className="ms-fld"><span>{n + 1}</span>
                        <input type="text" maxLength={maxLen(x.d)} value={selEl.t && selEl.t[x.i] !== undefined ? selEl.t[x.i] : x.d} placeholder={x.d} onChange={e => setText(x.i, e.target.value)} autoComplete="off" spellCheck={false} aria-label={'Text ' + (n + 1) + ' of ' + selTexts.length} />
                        <em>{(selEl.t && selEl.t[x.i] !== undefined ? selEl.t[x.i] : x.d).length}/{maxLen(x.d)}</em>
                    </label>)}
                    <div className="ms-row" style={{ marginTop: 8, marginBottom: 0 }}><button type="button" className="ms-btn sm" onClick={resetText}>Reset text</button></div>
                </div>}
                {impOpen && <div className="ms-export">
                    <h3>Import a layout</h3>
                    <p>Paste a JSON layout you exported earlier. It replaces the current screen (Undo restores it).</p>
                    <textarea value={impText} onChange={e => setImpText(e.target.value)} placeholder="Paste JSON layout here" />
                    <div className="ms-row" style={{ marginTop: 10 }}><button type="button" className="ms-btn sm pri" onClick={applyImport} disabled={!impText.trim()}>Apply layout</button><button type="button" className="ms-btn sm" onClick={() => setImpOpen(false)}>Cancel</button></div>
                </div>}
                {impMsg && <div className="ms-stat">{impMsg}</div>}
                <div className={'ms-stat' + (saveBad ? ' warn' : '')}>
                    {saved.ready ? <>{design.els.length} element{design.els.length === 1 ? '' : 's'} · {r.w}x{r.h}{saved.message ? ' · ' + saved.message : ''}</> : saveMsg}
                    {saveBad ? ' · use Export, JSON to keep a backup copy' : ''}
                </div>
                {exportOpen && <div className="ms-export" ref={exportRef}>
                    <div className="ms-row" style={{ justifyContent: 'space-between' }}>
                        <h3>Export your design</h3>
                        <button type="button" className="ms-btn sm" onClick={() => setExportOpen(false)}>Close</button>
                    </div>
                    <div className="ms-chips ex">
                        {([['agent', 'AI prompt'], ['html', 'HTML + CSS'], ['json', 'JSON']] as const).map(([k, l]) => <button key={k} type="button" className={'ms-chip' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{l}</button>)}
                    </div>
                    <p>{tab === 'agent' ? 'A ready prompt: layout, positions, motion descriptions and the full code. Paste it to your AI agent.' : tab === 'html' ? 'One self-contained file. No libraries, runs as is.' : 'Positions, sizes, text and colours, for your own tools. Import it back later to restore this screen.'}</p>
                    <div className="ms-row"><CopyButton text={exportText} label={tab === 'agent' ? 'Copy prompt' : tab === 'html' ? 'Copy code' : 'Copy JSON'} /></div>
                    <textarea readOnly value={exportText} />
                </div>}
            </div>
            <div className="ms-lib" ref={libRef}>
                <input className="ms-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search 'loader', 'toggle', 'chart'…" aria-label="Search the library" autoComplete="off" />
                {viewFam && !qNorm && (() => { const f = FAMS.find(x => x.id === viewFam)!; const swap = !!swapUid && swapUid === sel; const curId = swap ? selEl?.id : null; const catLabel = CATS.find(c => c.id === f.cat)?.label; return <div className="ms-fam">
                    <div className="ms-famtop"><button type="button" className="ms-btn sm" onClick={() => { setViewFam(null); setSwapUid(null); }}>&#8592; Back to {catLabel}</button></div>
                    <h3>{f.label} <em>{famCount(f.id)} designs</em></h3>
                    {f.sections.map(sx => <div key={sx.title} className="ms-sec"><h4>{sx.title}</h4>
                        <div className="ms-vgrid">{sx.ids.map(id => { const it = BY_ID[id]; return <div key={id} className={'ms-vcell' + (curId === id ? ' cur' : '')}>
                            <Tile id={id} fav={favs.includes(id)} onFav={toggleFav} onDown={onTileDown} onPreview={setPreviewItem} />
                            <div className="vc"><b>{id === f.id ? 'Original: ' + it.name : it.name}</b>{curId === id ? <span>Current</span> : null}</div>
                        </div>; })}</div></div>)}
                </div>; })()}
                {!viewFam && !qNorm && <div className="ms-chips">
                    <button type="button" className={'ms-chip' + (cat === 'favs' ? ' on' : '')} onClick={() => setCat('favs')}>Favourites</button>
                    {CATS.map(c => <button key={c.id} type="button" className={'ms-chip' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>{c.label}</button>)}
                </div>}
                {!viewFam && qNorm && <div className="ms-hint">{tiles.length + ' match' + (tiles.length === 1 ? '' : 'es')}</div>}
                {!viewFam && cat === 'favs' && !qNorm && tiles.length === 0 && <div className="ms-hint">Nothing pinned yet. Tap the star on any tile to keep it here.</div>}
                {qNorm && tiles.length === 0 && <div className="ms-hint">No matches. Try 'button', 'loader', 'input' or 'card'.</div>}
                {(!viewFam || qNorm) && <div className="ms-tiles" key={qNorm ? 'q:' + qNorm : cat}>
                    {tiles.map(t => <Tile key={t.id} badge={!qNorm && cat !== 'favs' && FAM_OF[t.id] === t.id ? famCount(t.id) : undefined} id={t.id} fav={favs.includes(t.id)} onFav={toggleFav} onDown={onTileDown} onPreview={setPreviewItem} />)}
                </div>}
            </div>
        </div>
        <dialog ref={dlgDes} className="ms-dlg ms-ddes" onClose={() => setDesOpen(false)} onClick={e => { if (e.target === e.currentTarget && Date.now() - desAt.current > 700) setDesOpen(false); }}>
            {desShow && desFam && selEl && <div className="ms-dbody">
                <div className="ms-dtop"><div><b>{desFam.label} designs</b><span>{famCount(desFam.id)} designs</span></div><button type="button" className="ms-btn sm pri" onClick={() => setDesOpen(false)}>Done</button></div>
                <div className="ms-dscroll">
                {desFam.sections.map(sx => <div key={sx.title} className="ms-sec"><h4>{sx.title}</h4>
                    <div className="ms-vgrid">{sx.ids.map(id => { const it2 = BY_ID[id]; const cur = selEl.id === id; const sc2 = Math.min(1, 96 / it2.w, 52 / it2.h); return <button key={id} type="button" className={'ms-dcell' + (cur ? ' cur' : '')} aria-pressed={cur} aria-label={(cur ? 'Current design: ' : 'Switch to ') + it2.name} onClick={() => { if (!cur) swapTo(id, selEl.uid); }}>
                        <span className="dp"><span style={{ width: it2.w, height: it2.h, transform: `scale(${sc2})`, transformOrigin: '0 0', display: 'block', pointerEvents: 'none' }} dangerouslySetInnerHTML={{ __html: markupT(it2, selEl.t && textsOf(it2).length === textsOf(BY_ID[selEl.id]).length ? selEl.t : undefined) }} /></span>
                        <b>{id === desFam.id ? 'Original: ' + it2.name : it2.name}</b>{cur ? <i>Current</i> : null}
                    </button>; })}</div></div>)}
                </div>
            </div>}
        </dialog>
        <dialog ref={dlgItem} className="ms-dlg" onClose={() => setPreviewItem(null)} onClick={e => { if (e.target === e.currentTarget) setPreviewItem(null); }}>
            {previewItem && (() => { const it = BY_ID[previewItem]; const sc = Math.min(2.4, 290 / it.w, 200 / it.h); return <div className="ms-dbody">
                <div className="ms-dtop"><div><b>{it.name}</b><span>{CATS.find(c => c.id === it.cat)?.label}</span></div><button type="button" className="ms-btn sm" onClick={() => setPreviewItem(null)}>Close</button></div>
                <div className="ms-stagebox"><div style={{ width: it.w * sc, height: it.h * sc }}><div style={{ width: it.w, height: it.h, transform: `scale(${sc})`, transformOrigin: '0 0' }} key={replay} dangerouslySetInnerHTML={{ __html: markup(it) }} /></div></div>
                <p className="ms-dmotion">{it.desc}</p>
                <p className="ms-dmotion" style={{ fontWeight: 700 }}>{DECO.has(it.id) ? 'Plays on its own.' : 'Tap or touch it in the box above.'}</p>
                <div className="ms-row" style={{ justifyContent: 'center', marginBottom: 0 }}>
                    <button type="button" className="ms-btn sm" onClick={() => setReplay(replay + 1)}>Replay</button>
                    <button type="button" className={'favdlg' + (favs.includes(it.id) ? ' on' : '')} aria-label={(favs.includes(it.id) ? 'Unpin ' : 'Pin ') + it.name} onClick={() => toggleFav(it.id)}>{STAR}</button>
                    <button type="button" className="ms-btn sm pri" onClick={() => { addEl(it.id); setPreviewItem(null); }}>Add to screen</button>
                </div>
            </div>; })()}
        </dialog>
        <dialog ref={dlgScreen} className="ms-dlg" onClose={() => setScreenPrev(false)} onClick={e => { if (e.target === e.currentTarget) setScreenPrev(false); }}>
            {screenPrev && (() => { const iw = Math.min(340, Math.min(W * 0.92, 400) - 70); const sc = Math.min(iw / r.w, 520 / r.h); return <div className="ms-dbody">
                <div className="ms-dtop"><div><b>Screen preview</b><span>{r.label} · clean view</span></div><button type="button" className="ms-btn sm" onClick={() => setScreenPrev(false)}>Close</button></div>
                <div className="ms-stagebox"><div className="ms-screen" style={{ width: r.w * sc, height: r.h * sc, boxShadow: '0 0 0 6px #2a2118' }}>
                    <div className="ms-inner" key={replay} style={{ width: r.w, height: r.h, transform: `scale(${sc})` }}>
                        {design.els.map((e, i) => { const it = BY_ID[e.id]; const flt = tintOf(e); return <div key={e.uid} style={{ position: 'absolute', left: 0, top: 0, width: it.w, height: it.h, zIndex: i + 1, transform: `translate3d(${e.x}px,${e.y}px,0) scale(${e.s})`, transformOrigin: '0 0', ...(flt ? { filter: flt.css } : {}) }} dangerouslySetInnerHTML={{ __html: markupT(it, e.t) }} />; })}
                    </div>
                </div></div>
                <div className="ms-row" style={{ justifyContent: 'center', marginBottom: 0 }}>
                    <button type="button" className="ms-btn sm" onClick={() => setReplay(replay + 1)}>Replay animations</button>
                    <button type="button" className="ms-btn sm pri" onClick={() => { setScreenPrev(false); openExport(); }}>Export</button>
                </div>
            </div>; })()}
        </dialog>
        {ghost && (() => { const git = BY_ID[ghost.id]; return <div className="ms-ghost" style={{ transform: `translate3d(${ghost.x - git.w * scale / 2}px,${ghost.y - git.h * scale / 2}px,0) scale(${scale})` }} dangerouslySetInnerHTML={{ __html: markup(git) }} />; })()}
    </div>;
}
