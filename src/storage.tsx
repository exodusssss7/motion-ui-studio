import React, { useCallback, useEffect, useRef, useState } from 'react';

export type SaveState = { ready: boolean; message: string };

/** Persists a value in localStorage. Falls back to memory when storage is blocked. */
export function useLocalState<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, SaveState] {
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = window.localStorage.getItem(key);
            if (raw != null) return JSON.parse(raw) as T;
        } catch { /* storage blocked or corrupt */ }
        return initial;
    });
    const [state, setState] = useState<SaveState>({ ready: true, message: 'Saved on this device' });
    const first = useRef(true);
    useEffect(() => {
        if (first.current) { first.current = false; return; }
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            setState(s => (s.message === 'Saved on this device' ? s : { ready: true, message: 'Saved on this device' }));
        } catch {
            setState({ ready: true, message: 'Not saving, storage is off or full' });
        }
    }, [key, value]);
    const set = useCallback((v: T | ((p: T) => T)) => setValue(v as any), []);
    return [value, set, state];
}

export function CopyButton({ text, label }: { text: string; label: string }) {
    const [done, setDone] = useState(false);
    const copy = async () => {
        try { await navigator.clipboard.writeText(text); }
        catch {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch { /* ignore */ }
            ta.remove();
        }
        setDone(true); window.setTimeout(() => setDone(false), 1600);
    };
    return <button type="button" className="ms-btn sm pri" onClick={copy}>{done ? 'Copied' : label}</button>;
}
