/**
 * Event Announcement Reel — overlay layout + renderer.
 * One pure draw function is shared by the live preview and the MP4 export,
 * so what you see in the preview is exactly what gets rendered.
 * Canvas space is always 1080 × 1920 (Instagram Reels 9:16).
 */

export const REEL_W = 1080;
export const REEL_H = 1920;

const GOLD = "180,148,100";
const GOLD_LIGHT = "213,185,144";
const IVORY = "229,225,220";
const DARK = "12,12,12";
const FONT = '"Josefin Sans", sans-serif';

export interface ReelLayout {
  headline: string | null;
  details: string[];
  timeLabel: string;
  timeValue: string | null;
}

export type Segment = [number, number];
export interface ReelTiming {
  a: Segment; // title + details
  b: Segment; // unused (title + details share segment a)
  c: Segment; // start time
}

const EMOJI_RE = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u20E3]/gu;
const BULLET_RE = /^[\s•·\-–—*>]+/;

export const cleanLine = (s: string) =>
  s.replace(EMOJI_RE, "").replace(BULLET_RE, "").replace(/\s+/g, " ").trim();

/** Turns the free-form inputs into display elements without adding or rewording anything. */
export function buildLayout(description: string, time: string): ReelLayout {
  const lines = description.split(/\r?\n/).map(cleanLine).filter(Boolean);
  const headline = lines[0] ?? null;
  const details = lines.slice(1);

  const t = cleanLine(time);
  const m = t.match(/\d{1,2}\s*[:.h]\s*\d{2}|\d{1,2}\s*h\b/i);
  let timeValue: string | null = null;
  let timeLabel = t;
  if (m && m.index !== undefined) {
    timeValue = m[0].replace(/\s+/g, "");
    timeLabel = (t.slice(0, m.index) + " " + t.slice(m.index + m[0].length)).replace(/\s+/g, " ").trim();
  }
  return { headline, details, timeLabel, timeValue };
}

export function defaultTiming(duration: number, _layout?: ReelLayout): ReelTiming {
  const d = Math.max(duration, 3);
  const r = (x: number) => Math.round(x * 10) / 10;
  return { a: [r(d * 0.05), r(d * 0.6)], b: [0, 0], c: [r(d * 0.64), r(d - 0.2)] };
}

/* ---------- easing + timing helpers ---------- */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)); // ~ cubic-bezier(.19,1,.22,1)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const ENTER = 1.1;
const EXIT = 0.6;

function seg(t: number, [s, e]: Segment) {
  if (e - s < 0.3 || t < s || t > e) return null;
  const local = t - s;
  const exit = easeInOut(clamp((e - t) / EXIT));
  return { local, exit, p: (delay: number, dur = ENTER) => easeOut(clamp((local - delay) / dur)) };
}

/* ---------- drawing primitives ---------- */
type Pt = [number, number];

function partialPolyline(ctx: CanvasRenderingContext2D, pts: Pt[], p: number) {
  if (p <= 0 || pts.length < 2) return;
  const lens: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    lens.push(l);
    total += l;
  }
  let remain = total * clamp(p);
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && remain > 0; i++) {
    const l = lens[i - 1];
    const f = Math.min(1, remain / l);
    ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f);
    remain -= l;
  }
  ctx.stroke();
}

/** Deco pointed arch, drawn from the apex down both sides so it "grows" symmetrically. */
function arch(ctx: CanvasRenderingContext2D, cx: number, base: number, hw: number, h: number, p: number) {
  const shoulder = base - h * 0.55;
  const apex = base - h;
  partialPolyline(ctx, [[cx, apex], [cx - hw, shoulder], [cx - hw, base]], p);
  partialPolyline(ctx, [[cx, apex], [cx + hw, shoulder], [cx + hw, base]], p);
}

function diamond(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill = false) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r, y);
  ctx.closePath();
  fill ? ctx.fill() : ctx.stroke();
}

/** Original arch-lattice pattern: offset rows of nested pointed arches, radially faded, revealing from center out. */
function lattice(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number,
  cell: number, p: number, alpha: number,
) {
  if (p <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.lineWidth = 1.4;
  const cx = x + w / 2, cy = y + h / 2;
  const maxD = Math.hypot(w / 2, h / 2);
  const rowH = cell * 0.62;
  let row = 0;
  for (let by = y - cell * 0.2; by < y + h + cell; by += rowH, row++) {
    const off = row % 2 ? cell / 2 : 0;
    for (let bx = x - cell + off; bx < x + w + cell; bx += cell) {
      const d = Math.hypot(bx - cx, (by - cy) * 1.6) / maxD; // 0 center → 1 edge
      const fade = clamp(1 - d * 1.15);
      const reveal = clamp((p * 1.3 - d) / 0.3);
      const a = alpha * fade * reveal;
      if (a < 0.01) continue;
      ctx.strokeStyle = `rgba(${GOLD},${a})`;
      for (let k = 0; k < 3; k++) {
        arch(ctx, bx, by, (cell / 2) * (1 - k * 0.3), cell * (1.05 - k * 0.3), reveal);
      }
    }
  }
  ctx.restore();
}

function softShade(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, a: number) {
  if (a <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(${DARK},${0.72 * a})`);
  g.addColorStop(0.55, `rgba(${DARK},${0.5 * a})`);
  g.addColorStop(1, `rgba(${DARK},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
  ctx.restore();
}

function setFont(ctx: CanvasRenderingContext2D, weight: number, size: number, tracking: number) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  (ctx as any).letterSpacing = `${tracking * size}px`;
}

function measure(ctx: CanvasRenderingContext2D, s: string, size: number, tracking: number) {
  // letterSpacing adds trailing space after last glyph; compensate for centering
  return ctx.measureText(s).width - tracking * size;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number, size: number, tracking: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? cur + " " + w : w;
    if (cur && measure(ctx, test, size, tracking) > maxW) {
      lines.push(cur);
      cur = w;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Fit text by shrinking until it wraps into ≤ maxLines within maxW. */
function fit(
  ctx: CanvasRenderingContext2D, text: string, maxW: number, start: number, min: number,
  maxLines: number, weight: number, tracking: number,
) {
  let size = start;
  let lines: string[] = [];
  while (size >= min) {
    setFont(ctx, weight, size, tracking);
    lines = wrap(ctx, text, maxW, size, tracking);
    const widest = Math.max(...lines.map((l) => measure(ctx, l, size, tracking)));
    if (lines.length <= maxLines && widest <= maxW) break;
    size -= 4;
  }
  return { size: Math.max(size, min), lines };
}

/** Masked line reveal: text rises into a clip window. */
function maskedLine(
  ctx: CanvasRenderingContext2D, s: string, x: number, baseline: number, size: number,
  tracking: number, p: number, color: string,
) {
  if (p <= 0) return;
  const w = measure(ctx, s, size, tracking);
  const cx = x + w / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - w / 2 - 40, baseline - size * 1.05, w + 80, size * 1.35);
  ctx.clip();
  ctx.fillStyle = color;
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = size * 0.35;
  ctx.globalAlpha *= clamp(p * 1.4);
  ctx.fillText(s, cx - w / 2, baseline + (1 - p) * size * 1.1);
  ctx.restore();
}

/* ---------- segments (lower thirds) ----------
 * Instagram Reels safe area: top ~12% (header), bottom ~28% (caption, username, nav),
 * right ~16% (like/comment/share rail). Everything is anchored left above BASE_Y. */
const LEFT = 96;
const MAX_W = 600;
const BASE_Y = 1360;

type S = NonNullable<ReturnType<typeof seg>>;

/** Dark lower-third panel that slides in from the left edge, with a gold hairline on top. */
function lowerShade(ctx: CanvasRenderingContext2D, topY: number, a: number) {
  if (a <= 0) return;
  const y0 = topY - 70;
  const y1 = BASE_Y + 70;
  const fullW = LEFT + MAX_W + 50;
  const w = fullW * a;
  ctx.save();
  ctx.fillStyle = `rgba(${DARK},${0.82 * Math.min(1, a * 1.3)})`;
  ctx.fillRect(0, y0, w, y1 - y0);
  ctx.fillStyle = `rgba(${GOLD},${0.85 * a})`;
  ctx.fillRect(0, y0, w, 2);
  ctx.fillRect(Math.max(0, w - 2), y0, 2, y1 - y0);
  ctx.restore();
}

/** Title (first line) + details share one lower-third panel and one animation. */
function drawInfo(ctx: CanvasRenderingContext2D, title: string | null, items: string[], s: S) {
  ctx.save();
  ctx.globalAlpha = s.exit;
  ctx.translate((1 - s.exit) * -30, 0);
  const n = items.length;
  const textX = LEFT + 44;
  const maxW = MAX_W - 44;
  const tracking = 0.05;
  const base = n <= 2 ? 40 : n <= 4 ? 36 : 32;
  const blocks = items.map((it) => fit(ctx, it, maxW, base, 26, 2, 300, tracking));
  const gap = 26;
  const heights = blocks.map((b) => b.lines.length * b.size * 1.22);
  const titleTr = 0.24;
  const t = title ? fit(ctx, title.toUpperCase(), maxW, 30, 22, 2, 400, titleTr) : null;
  const titleH = t ? t.lines.length * t.size * 1.3 + (n ? 30 : 0) : 0;
  const innerH = titleH + heights.reduce((a, b) => a + b, 0) + gap * Math.max(0, n - 1);
  const top = BASE_Y - innerH;

  lowerShade(ctx, top - 90, s.p(0, 1.2));
  lattice(ctx, textX - 10, top - 118, maxW, 58, 52, s.p(0.3, 1.6), 0.45);

  const sp = s.p(0, 1.4);
  ctx.strokeStyle = `rgba(${GOLD},0.95)`;
  ctx.lineWidth = 1.4;
  partialPolyline(ctx, [[LEFT + 14, top - 40], [LEFT, top - 26], [LEFT, BASE_Y + 10], [LEFT + 14, BASE_Y + 24]], sp);

  let y = top;
  let idx = 0;
  if (t) {
    setFont(ctx, 400, t.size, titleTr);
    t.lines.forEach((l, j) =>
      maskedLine(ctx, l, textX, y + t.size * (j + 1) * 1.3 - t.size * 0.3, t.size, titleTr, s.p(0.35 + j * 0.1), `rgb(${GOLD_LIGHT})`),
    );
    y += titleH;
    idx = 1;
  }
  blocks.forEach((b, i) => {
    const p = s.p(0.4 + (i + idx) * 0.18);
    ctx.fillStyle = `rgba(${GOLD_LIGHT},${p})`;
    diamond(ctx, LEFT + 22, y + b.size * 0.62, 5 * p, true);
    setFont(ctx, 300, b.size, tracking);
    b.lines.forEach((l, j) =>
      maskedLine(ctx, l, textX, y + b.size * (j + 1) * 1.22 - b.size * 0.25, b.size, tracking, p, `rgb(${IVORY})`),
    );
    y += heights[i] + gap;
  });
  ctx.restore();
}

function drawTime(ctx: CanvasRenderingContext2D, layout: ReelLayout, s: S) {
  ctx.save();
  ctx.globalAlpha = s.exit;
  ctx.translate((1 - s.exit) * -30, 0);
  const label = layout.timeLabel.toUpperCase();

  if (layout.timeValue) {
    // Editorial time card: stacked gold label | hairline divider | digits rising one by one
    const size = 132;
    const tv = layout.timeValue;
    const lblTr = 0.32;
    const lbl = label ? fit(ctx, label, 230, 26, 20, 2, 400, lblTr) : null;
    setFont(ctx, 200, size, 0.04);
    const chars = tv.split("");
    const cw = chars.map((c) => measure(ctx, c, size, 0.04) + 0.04 * size);
    const timeW = cw.reduce((a, b) => a + b, 0) - 0.04 * size;
    const lblW = lbl ? Math.max(...lbl.lines.map((l) => { setFont(ctx, 400, lbl.size, lblTr); return measure(ctx, l, lbl.size, lblTr); })) : 0;
    const divX = LEFT + (lbl ? lblW + 44 : 0);
    const timeX = lbl ? divX + 44 : LEFT;
    const contentW = timeX + timeW - LEFT;

    const baseline = BASE_Y - 20;
    const capTop = baseline - size * 0.74;
    const y0 = capTop - 70, y1 = baseline + 60;
    const pa = s.p(0, 1.1);
    const panelW = (LEFT + contentW + 64) * pa;
    ctx.fillStyle = `rgba(${DARK},${0.82 * Math.min(1, pa * 1.3)})`;
    ctx.fillRect(0, y0, panelW, y1 - y0);
    ctx.fillStyle = `rgba(${GOLD},${0.85 * pa})`;
    ctx.fillRect(0, y0, panelW, 2);
    ctx.fillRect(Math.max(0, panelW - 2), y0, 2, y1 - y0);

    // corner ticks
    const tp = s.p(0.9, 0.9);
    ctx.strokeStyle = `rgba(${GOLD_LIGHT},${tp})`;
    ctx.lineWidth = 1.4;
    const rx = LEFT + contentW + 64 - 18;
    partialPolyline(ctx, [[rx - 26, y1 - 16], [rx, y1 - 16], [rx, y1 - 42]], tp);

    if (lbl) {
      setFont(ctx, 400, lbl.size, lblTr);
      const lh = lbl.size * 1.5;
      const ly = capTop + (size * 0.74 - lh * lbl.lines.length) / 2;
      lbl.lines.forEach((l, i) =>
        maskedLine(ctx, l, LEFT, ly + lh * (i + 1) - lbl.size * 0.35, lbl.size, lblTr, s.p(0.35 + i * 0.1), `rgb(${GOLD_LIGHT})`),
      );
      // vertical divider drawing downward with a diamond at its center
      const dp = s.p(0.45, 1.1);
      ctx.strokeStyle = `rgba(${GOLD},0.9)`;
      ctx.lineWidth = 1.4;
      partialPolyline(ctx, [[divX, capTop - 14], [divX, baseline + 14]], dp);
      ctx.fillStyle = `rgba(${GOLD_LIGHT},${dp})`;
      diamond(ctx, divX, (capTop + baseline) / 2, 5 * dp, true);
    }

    // digits rise individually through a mask
    setFont(ctx, 200, size, 0);
    let x = timeX;
    chars.forEach((c, i) => {
      const p = s.p(0.55 + i * 0.09, 1.0);
      if (p > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - 6, baseline - size, cw[i] + 12, size * 1.15);
        ctx.clip();
        ctx.fillStyle = `rgb(${/[0-9]/.test(c) ? IVORY : GOLD_LIGHT})`;
        ctx.globalAlpha *= clamp(p * 1.4);
        ctx.fillText(c, x, baseline + (1 - p) * size * 0.9);
        ctx.restore();
      }
      x += cw[i];
    });
  } else if (label) {
    const { size, lines } = fit(ctx, label, MAX_W, 56, 34, 3, 200, 0.12);
    const lh = size * 1.18;
    const top = BASE_Y - lh * lines.length;
    lowerShade(ctx, top - 60, s.p(0, 1.2));
    setFont(ctx, 200, size, 0.12);
    lines.forEach((l, i) =>
      maskedLine(ctx, l, LEFT, top + lh * (i + 1) - size * 0.18, size, 0.12, s.p(0.4 + i * 0.12), `rgb(${IVORY})`),
    );
  }
  ctx.restore();
}

/** Draws all overlays for time `t` (seconds) onto a 1080×1920 context that already contains the video frame. */
export function drawEventReelOverlay(
  ctx: CanvasRenderingContext2D,
  t: number,
  duration: number,
  layout: ReelLayout,
  timing: ReelTiming,
) {
  ctx.save();
  (ctx as any).letterSpacing = "0px";
  ctx.textAlign = "left";

  const a = layout.headline ? seg(t, timing.a) : null;
  const c = layout.timeValue || layout.timeLabel ? seg(t, timing.c) : null;
  if (a) drawInfo(ctx, layout.headline, layout.details, a);
  if (c) drawTime(ctx, layout, c);
  ctx.restore();
}

/** Draws a video/image source cover-fitted into the 9:16 canvas. */
export function drawCover(ctx: CanvasRenderingContext2D, src: CanvasImageSource, sw: number, sh: number) {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, REEL_W, REEL_H);
  if (!sw || !sh) return;
  const scale = Math.max(REEL_W / sw, REEL_H / sh);
  const w = sw * scale, h = sh * scale;
  ctx.drawImage(src, (REEL_W - w) / 2, (REEL_H - h) / 2, w, h);
}

export async function ensureReelFonts() {
  if (typeof document === "undefined" || !document.fonts) return;
  await Promise.all([
    document.fonts.load(`200 100px "Josefin Sans"`),
    document.fonts.load(`300 100px "Josefin Sans"`),
    document.fonts.load(`400 100px "Josefin Sans"`),
  ]).catch(() => {});
}
