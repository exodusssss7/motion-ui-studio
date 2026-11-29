export type Item = { id: string; cat: string; name: string; w: number; h: number; desc: string; html: string; css: string; fam?: string; hid?: boolean };
export type Add = (cat: string, id: string, name: string, w: number, h: number, desc: string, html: string, css: string) => void;
