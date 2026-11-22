/**
 * Zora Bila brand kit for canvas rendering (brand package v2.0).
 * Every Studio template draws only through these primitives, so all output follows the brand book:
 * brass on charcoal, Josefin Sans 200/300, Dancing Script kickers, Art Deco patterns, plates and safe zones.
 */

export const C = {
  ugljen: "#121212", grafit: "#171717", antracit: "#1C1C1C", sjena: "#242424",
  krem: "#E5E2DC", krem70: "#A6A49F", krem60: "#918F8B",
  mjed: "#B49464", mjedSvijetla: "#D5B990", mjedTamna: "#796149", linija: "#39342D", siva: "#8A8275",
};
export const SANS = '"Josefin Sans", "Century Gothic", sans-serif';
export const SCRIPT = '"Dancing Script", cursive';

export type Format = "story" | "reel" | "feed" | "cover" | "highlight";
export const SIZE: Record<Format, { w: number; h: number }> = {
  story: { w: 1080, h: 1920 }, reel: { w: 1080, h: 1920 }, cover: { w: 1080, h: 1920 },
  highlight: { w: 1080, h: 1920 }, feed: { w: 1080, h: 1350 },
};

/** Keep-clear margins from the brand book (px on the 1080 canvas). */
export const SAFE = {
  story: { top: 250, bottom: 340, side: 65 },
  reel: { top: 270, bottom: 672, side: 65, rightRail: 230, railFrom: 1150 },
  cover: { top: 270, bottom: 672, side: 65, gridTop: 240, gridBottom: 1680 },
  feed: { edge: 76, gridTrim: 34 },
};

export const PATTERNS = ["lukovi", "romb", "lepeza", "stepenice", "pruge"] as const;
export type PatternName = (typeof PATTERNS)[number];
export const PATTERN_LABEL: Record<PatternName, string> = { lukovi: "Lukovi (arches)", romb: "Romb (diamond)", lepeza: "Lepeza (fan)", stepenice: "Stepenice (steps)", pruge: "Pruge (stripes)" };

export const ICONS = [
  "vino", "degustacija", "chef", "riba", "maslina", "vegan", "bez-glutena", "alergeni", "rezervacija", "vrijeme",
  "lokacija", "telefon", "posta", "poklon", "pogled-na-more", "strelica", "domjenak", "krstenje", "svijeca", "prstenje", "torta",
] as const;
export type IconName = (typeof ICONS)[number];

export const DIVIDERS = ["dijamant", "kriz", "stepenice"] as const;
export type DividerName = (typeof DIVIDERS)[number];

export const BRAND_PHOTOS = [
  "dish-white", "dessert-hedo", "parallax-1", "parallax-2", "about-1", "about-2", "chef-dane", "chef-dane2", "wine-wall", "zora-bila-7", "current-site-hero",
].map((n) => `/brand/photos/${n}.jpg`);

/* ---------------- image loading (sync access for live preview, awaitable for export) ---------------- */
const cache = new Map<string, HTMLImageElement>();
const pending = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
export const onAssetLoad = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

export function img(url: string | null | undefined): HTMLImageElement | null {
  if (!url) return null;
  const hit = cache.get(url);
  if (hit && hit.complete && hit.naturalWidth) return hit;
  if (!pending.has(url)) {
    const el = new Image();
    if (/^https?:/.test(url)) el.crossOrigin = "anonymous";
    const p = new Promise<void>((res) => {
      el.onload = () => { listeners.forEach((l) => l()); res(); };
      el.onerror = () => res();
    });
    el.src = url;
    cache.set(url, el);
    pending.set(url, p);
  }
  return null;
}
export const allPending = () => Promise.all(pending.values());

export async function ensureBrandFonts() {
  if (!("fonts" in document)) return;
  await Promise.all([
    document.fonts.load(`200 60px ${SANS}`), document.fonts.load(`300 40px ${SANS}`), document.fonts.load(`400 40px ${SANS}`),
    document.fonts.load(`400 60px ${SCRIPT}`, "čćđšž"), document.fonts.load(`500 60px ${SCRIPT}`),
  ]).catch(() => {});
}

/* ---------------- warnings collected during a draw ---------------- */
let warnings: string[] = [];
export const resetWarnings = () => { warnings = []; };
export const getWarnings = () => Array.from(new Set(warnings));
export const warn = (w: string) => warnings.push(w);

/* ---------------- text ---------------- */
export type Align = "left" | "center" | "right";
export interface TextStyle { size: number; weight?: number; family?: "sans" | "script"; color?: string; tracking?: number; caps?: boolean }

const font = (s: TextStyle) => `${s.weight ?? 300} ${s.size}px ${s.family === "script" ? SCRIPT : SANS}`;
const prep = (t: string, s: TextStyle) => (s.caps ? t.toLocaleUpperCase("hr") : t);

export function measure(ctx: CanvasRenderingContext2D, text: string, s: TextStyle) {
  ctx.font = font(s);
  const t = prep(text, s);
  const tr = (s.tracking ?? 0) * s.size;
  return ctx.measureText(t).width + Math.max(0, t.length - 1) * tr;
}

/** Draws text with letter-spacing (tracking in em) without relying on ctx.letterSpacing support. */
export function text(ctx: CanvasRenderingContext2D, raw: string, x: number, y: number, s: TextStyle, align: Align = "left") {
  const t = prep(raw, s);
  ctx.font = font(s);
  ctx.fillStyle = s.color ?? C.krem;
  ctx.textBaseline = "alphabetic";
  const tr = (s.tracking ?? 0) * s.size;
  const w = measure(ctx, raw, s);
  let cx = align === "left" ? x : align === "center" ? x - w / 2 : x - w;
  if (!tr) { ctx.textAlign = "left"; ctx.fillText(t, cx, y); return w; }
  ctx.textAlign = "left";
  for (const ch of t) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + tr; }
  return w;
}

export function wrap(ctx: CanvasRenderingContext2D, raw: string, maxW: number, s: TextStyle): string[] {
  const out: string[] = [];
  for (const para of raw.split(/\r?\n/)) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (measure(ctx, next, s) <= maxW || !line) line = next;
      else { out.push(line); line = w; }
    }
    if (line) out.push(line);
  }
  return out;
}

/** Wraps and, if needed, shrinks text (down to minScale) to fit maxLines. Returns lines + final style. */
export function fit(ctx: CanvasRenderingContext2D, raw: string, maxW: number, maxLines: number, s: TextStyle, label: string, minScale = 0.7) {
  let style = s;
  for (let k = 1; k >= minScale - 1e-6; k -= 0.05) {
    style = { ...s, size: Math.round(s.size * k) };
    const lines = wrap(ctx, raw, maxW, style);
    if (lines.length <= maxLines && lines.every((l) => measure(ctx, l, style) <= maxW + 1)) return { lines, style };
  }
  const lines = wrap(ctx, raw, maxW, style);
  warn(`${label} is too long and runs past its space — shorten it.`);
  return { lines: lines.slice(0, maxLines), style };
}

export function textBlock(ctx: CanvasRenderingContext2D, lines: string[], x: number, y: number, s: TextStyle, lh: number, align: Align = "left") {
  lines.forEach((l, i) => text(ctx, l, x, y + i * lh, s, align));
  return y + lines.length * lh;
}

/* ---------------- brand type presets (1080 canvas) ---------------- */
export const T = {
  kicker: (size = 58): TextStyle => ({ size, family: "script", weight: 400, color: C.mjed }),
  headline: (size = 76): TextStyle => ({ size, weight: 200, tracking: 0.18, caps: true, color: C.krem }),
  body: (size = 36): TextStyle => ({ size, weight: 300, color: C.krem70 }),
  meta: (size = 26): TextStyle => ({ size, weight: 300, tracking: 0.25, caps: true, color: C.mjed }),
  price: (size = 40): TextStyle => ({ size, weight: 300, color: C.mjed }),
};

/* ---------------- shapes ---------------- */
export function chamferPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: number) {
  ctx.beginPath();
  ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c); ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h); ctx.lineTo(x + c, y + h); ctx.lineTo(x, y + h - c); ctx.lineTo(x, y + c); ctx.closePath();
}

/** Brand plate: Ugljen fill, 3 px Mjed line, 2 px Tamna mjed outline 12 px out. */
export function plate(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, opts: { alpha?: number; fill?: string } = {}) {
  ctx.save();
  ctx.globalAlpha = opts.alpha ?? 1;
  ctx.fillStyle = opts.fill ?? C.ugljen;
  ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3; ctx.strokeStyle = C.mjed; ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  ctx.lineWidth = 2; ctx.strokeStyle = C.mjedTamna; ctx.strokeRect(x - 13, y - 13, w + 26, h + 26);
  ctx.restore();
}

/** Double brass hairline frame. */
export function doubleHairline(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, gap = 10) {
  ctx.save(); ctx.strokeStyle = C.mjed; ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h); ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
  ctx.restore();
}

/** Chamfered deco frame (as the A4/DL frames). */
export function decoFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c = 36) {
  ctx.save(); ctx.strokeStyle = C.mjed; ctx.lineWidth = 2.5;
  chamferPath(ctx, x, y, w, h, c); ctx.stroke();
  ctx.strokeStyle = C.mjedTamna; ctx.lineWidth = 1.5;
  chamferPath(ctx, x + 14, y + 14, w - 28, h - 28, c - 6); ctx.stroke();
  ctx.restore();
}

export function divider(ctx: CanvasRenderingContext2D, kind: DividerName, cx: number, y: number, w: number, color = C.mjed) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2;
  const h = w / 2, gap = 34;
  ctx.beginPath(); ctx.moveTo(cx - h, y); ctx.lineTo(cx - gap, y); ctx.moveTo(cx + gap, y); ctx.lineTo(cx + h, y); ctx.stroke();
  const d = (r: number) => { ctx.beginPath(); ctx.moveTo(cx, y - r); ctx.lineTo(cx + r, y); ctx.lineTo(cx, y + r); ctx.lineTo(cx - r, y); ctx.closePath(); ctx.stroke(); };
  if (kind === "dijamant") { d(14); d(7); }
  else if (kind === "kriz") { d(12); ctx.beginPath(); ctx.moveTo(cx - 22, y); ctx.lineTo(cx + 22, y); ctx.moveTo(cx, y - 22); ctx.lineTo(cx, y + 22); ctx.stroke(); }
  else {
    ctx.beginPath();
    ctx.moveTo(cx - 28, y); ctx.lineTo(cx - 28, y - 8); ctx.lineTo(cx - 14, y - 8); ctx.lineTo(cx - 14, y - 16); ctx.lineTo(cx + 14, y - 16);
    ctx.lineTo(cx + 14, y - 8); ctx.lineTo(cx + 28, y - 8); ctx.lineTo(cx + 28, y); ctx.stroke();
  }
  ctx.restore();
}

/** Seamless brand pattern tile, drawn at 2× (1 px lines on a 1080 canvas read as fine lines on phones). */
export function pattern(ctx: CanvasRenderingContext2D, name: PatternName, x: number, y: number, w: number, h: number, opts: { transparent?: boolean; scale?: number; alpha?: number } = {}) {
  const transparent = opts.transparent ?? false;
  const file = name === "lepeza" ? "zb-lepeza.svg" : `zb-${name}${transparent ? "_transparent" : ""}.svg`;
  const tile = img(`/brand/patterns/${file}`);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (!transparent) { ctx.fillStyle = C.ugljen; ctx.fillRect(x, y, w, h); }
  if (tile) {
    const p = ctx.createPattern(tile, "repeat");
    if (p) {
      const s = opts.scale ?? 2;
      p.setTransform(new DOMMatrix([s, 0, 0, s, x, y]));
      ctx.globalAlpha = opts.alpha ?? 1;
      ctx.fillStyle = p; ctx.fillRect(x, y, w, h);
    }
  }
  ctx.restore();
}

export function icon(ctx: CanvasRenderingContext2D, name: IconName, cx: number, cy: number, size: number) {
  const im = img(`/brand/icons/zb-icon-${name}_mjed.svg`);
  if (im) ctx.drawImage(im, cx - size / 2, cy - size / 2, size, size);
}

export function ring(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save(); ctx.strokeStyle = C.mjed; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = C.mjedTamna; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, r + 14, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

/* ---------------- photos ---------------- */
export interface PhotoValue { src: string; x: number; y: number; zoom: number } // x/y = focal point 0..1
export const photoValue = (src: string): PhotoValue => ({ src, x: 0.5, y: 0.5, zoom: 1 });

/** Draws a photo covering the rect, framed by focal point + zoom. Returns false if not loaded yet. */
export function photo(ctx: CanvasRenderingContext2D, v: PhotoValue | null | undefined, x: number, y: number, w: number, h: number) {
  const im = v ? img(v.src) : null;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = C.antracit; ctx.fillRect(x, y, w, h);
  if (im && v) {
    const s = Math.max(w / im.naturalWidth, h / im.naturalHeight) * Math.max(1, v.zoom);
    const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
    const dx = x + (w - dw) * v.x, dy = y + (h - dh) * v.y;
    ctx.drawImage(im, dx, dy, dw, dh);
  }
  ctx.restore();
  return !!im;
}

/** Fills the clipping region set by `path` with a photo. */
export function photoInPath(ctx: CanvasRenderingContext2D, v: PhotoValue | null | undefined, path: () => void, x: number, y: number, w: number, h: number) {
  ctx.save(); path(); ctx.clip(); photo(ctx, v, x, y, w, h); ctx.restore();
}

export function lancetPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const r = w; // pointed (equilateral) arch
  const spring = y + w * 0.87;
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, spring);
  ctx.arc(x + w, spring, r, Math.PI, Math.PI * 1.333, false);
  ctx.arc(x, spring, r, Math.PI * 1.667, 0, false);
  ctx.lineTo(x + w, y + h); ctx.closePath();
}

export function vignette(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, from = 0.45, strength = 0.75) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "rgba(18,18,18,0.25)");
  g.addColorStop(from, "rgba(18,18,18,0)");
  g.addColorStop(1, `rgba(18,18,18,${strength})`);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}

/* ---------------- Instagram interface + safe-zone overlays ---------------- */
export function igOverlay(ctx: CanvasRenderingContext2D, format: Format, kind: "ui" | "safe") {
  const f = format === "feed" ? "feed" : format === "story" || format === "highlight" ? "story" : "reel";
  if (kind === "ui" && f === "feed") return; // feed has no app interface over it
  const im = img(`/brand/overlays/ig-${kind}-${f}.svg`);
  if (im) ctx.drawImage(im, 0, 0, ctx.canvas.width, ctx.canvas.height);
}

/** Simple clean-up of text typed by staff: removes emojis, keeps wording unchanged. */
export const clean = (s: string | undefined | null) =>
  (s ?? "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "").replace(/[ \t]+/g, " ").trim();
