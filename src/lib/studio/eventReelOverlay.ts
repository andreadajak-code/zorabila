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
  a: Segment; // headline
  b: Segment; // details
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

export function defaultTiming(duration: number, layout: ReelLayout): ReelTiming {
  const d = Math.max(duration, 3);
  const r = (x: number) => Math.round(x * 10) / 10;
  if (layout.details.length === 0) {
    return { a: [r(d * 0.05), r(d * 0.52)], b: [0, 0], c: [r(d * 0.56), r(d - 0.2)] };
  }
  return {
    a: [r(d * 0.04), r(d * 0.34)],
    b: [r(d * 0.37), r(d * 0.66)],
    c: [r(d * 0.69), r(d - 0.2)],
  };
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
const MAX_W = 740;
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

function drawHeadline(ctx: CanvasRenderingContext2D, text: string, s: S) {
  ctx.save();
  ctx.globalAlpha = s.exit;
  ctx.translate((1 - s.exit) * -30, 0);
  const tracking = 0.14;
  const { size, lines } = fit(ctx, text.toUpperCase(), MAX_W, 96, 48, 3, 200, tracking);
  const lh = size * 1.16;
  const blockH = lh * lines.length;
  const top = BASE_Y - blockH;

  lowerShade(ctx, top - 200, s.p(0, 1.2));
  lattice(ctx, 0, top - 268, LEFT + MAX_W + 48, 150, 96, s.p(0.3, 2), 0.45);
  

  // gold rule + small arch emblem above the title
  const ruleY = top - 34;
  ctx.strokeStyle = `rgba(${GOLD},0.95)`;
  ctx.lineWidth = 1.6;
  partialPolyline(ctx, [[LEFT + 70, ruleY], [LEFT + 400, ruleY]], s.p(0.3, 1.3));
  ctx.strokeStyle = `rgba(${GOLD_LIGHT},0.95)`;
  ctx.lineWidth = 2;
  for (let k = 0; k < 3; k++) arch(ctx, LEFT + 26, ruleY + 14, 26 - k * 8, 60 - k * 16, s.p(0.15 + k * 0.08, 1.1));

  setFont(ctx, 200, size, tracking);
  lines.forEach((l, i) =>
    maskedLine(ctx, l, LEFT, top + lh * (i + 1) - size * 0.18, size, tracking, s.p(0.35 + i * 0.12), `rgb(${IVORY})`),
  );
  ctx.restore();
}

function drawDetails(ctx: CanvasRenderingContext2D, items: string[], s: S) {
  ctx.save();
  ctx.globalAlpha = s.exit;
  ctx.translate((1 - s.exit) * -30, 0);
  const n = items.length;
  const tracking = 0.05;
  const base = n <= 2 ? 58 : n <= 4 ? 50 : 42;
  const textX = LEFT + 56;
  const blocks = items.map((it) => fit(ctx, it, MAX_W - 56, base, 32, 2, 300, tracking));
  const gap = 40;
  const heights = blocks.map((b) => b.lines.length * b.size * 1.2);
  const innerH = heights.reduce((a, b) => a + b, 0) + gap * (n - 1);
  const top = BASE_Y - innerH;

  lowerShade(ctx, top - 150, s.p(0, 1.2));

  // vertical gold spine drawing downward, with stepped deco caps
  const sp = s.p(0, 1.4);
  ctx.strokeStyle = `rgba(${GOLD},0.95)`;
  ctx.lineWidth = 1.6;
  partialPolyline(ctx, [[LEFT + 18, top - 70], [LEFT, top - 52], [LEFT, BASE_Y + 14], [LEFT + 18, BASE_Y + 32]], sp);
  // lattice strip above the list
  lattice(ctx, textX - 10, top - 150, MAX_W - 40, 92, 72, s.p(0.3, 1.6), 0.5);

  let y = top;
  blocks.forEach((b, i) => {
    const p = s.p(0.4 + i * 0.2);
    ctx.fillStyle = `rgba(${GOLD_LIGHT},${p})`;
    diamond(ctx, LEFT + 28, y + b.size * 0.62, 7 * p, true);
    setFont(ctx, 300, b.size, tracking);
    b.lines.forEach((l, j) =>
      maskedLine(ctx, l, textX, y + b.size * (j + 1) * 1.2 - b.size * 0.25, b.size, tracking, p, `rgb(${IVORY})`),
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
    const size = layout.timeValue.length > 5 ? 200 : 240;
    setFont(ctx, 200, size, 0.02);
    const w = measure(ctx, layout.timeValue, size, 0.02);
    const baseline = BASE_Y - 10;
    const labelSize = 40;
    const top = baseline - size * 0.78 - (label ? labelSize * 2.4 : 0);
    lowerShade(ctx, top - 40, s.p(0, 1.2));

    if (label) {
      const tr = 0.36;
      const f = fit(ctx, label, MAX_W, labelSize, 26, 1, 400, tr);
      setFont(ctx, 400, f.size, tr);
      maskedLine(ctx, f.lines[0], LEFT, top + f.size, f.size, tr, s.p(0.3), `rgb(${GOLD_LIGHT})`);
      const lw = measure(ctx, f.lines[0], f.size, tr);
      ctx.strokeStyle = `rgba(${GOLD},0.9)`;
      ctx.lineWidth = 1.4;
      const ly = top + f.size * 0.62;
      partialPolyline(ctx, [[LEFT + lw + 30, ly], [Math.min(LEFT + MAX_W, LEFT + lw + 260), ly]], s.p(0.5, 1.2));
    }

    // big time — horizontal wipe with a gold leading edge
    setFont(ctx, 200, size, 0.02);
    const wp = easeInOut(clamp((s.local - 0.55) / 1.1));
    if (wp > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(LEFT - 20, baseline - size, (w + 40) * wp, size * 1.2);
      ctx.clip();
      ctx.fillStyle = `rgb(${IVORY})`;
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 60;
      ctx.fillText(layout.timeValue, LEFT, baseline);
      ctx.restore();
      if (wp < 1) {
        const ex = LEFT - 20 + (w + 40) * wp;
        ctx.strokeStyle = `rgba(${GOLD_LIGHT},${Math.sin(wp * Math.PI)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex, baseline - size * 0.9);
        ctx.lineTo(ex, baseline + size * 0.1);
        ctx.stroke();
      }
    }
    // nested deco arches beside the time, if room before the right-side UI rail
    const ax = LEFT + w + 110;
    if (ax + 70 < REEL_W - 170) {
      ctx.lineWidth = 1.8;
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = `rgba(${GOLD},${0.95 - k * 0.22})`;
        arch(ctx, ax, baseline, 64 - k * 20, size * 0.85 - k * 40, s.p(0.8 + k * 0.1, 1.3));
      }
    }
    // base rule
    ctx.strokeStyle = `rgba(${GOLD},0.9)`;
    ctx.lineWidth = 1.6;
    partialPolyline(ctx, [[LEFT, baseline + 34], [LEFT + Math.min(MAX_W, w + 200), baseline + 34]], s.p(1.2, 1.2));
  } else if (label) {
    const { size, lines } = fit(ctx, label, MAX_W, 88, 44, 3, 200, 0.12);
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
  const b = layout.details.length ? seg(t, timing.b) : null;
  const c = layout.timeValue || layout.timeLabel ? seg(t, timing.c) : null;
  if (a) drawHeadline(ctx, layout.headline!, a);
  if (b) drawDetails(ctx, layout.details, b);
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
