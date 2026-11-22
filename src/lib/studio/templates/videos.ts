import { C, SAFE, T, clean, fit, plate, text, textBlock, measure, type TextStyle } from "../brandKit";
import { buildLayout, defaultTiming, drawEventReelOverlay } from "../eventReelOverlay";
import { str, type StudioTemplate, type Values } from "./types";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
/** 0→1 fade-in over `inDur` from `start`, 1→0 over the last `outDur` before `end`. */
const vis = (t: number, start: number, end: number, inDur = 0.9, outDur = 0.5) =>
  t < start || t > end ? 0 : Math.min(easeOut(clamp((t - start) / inDur)), clamp((end - t) / outDur));

const R = SAFE.reel;
const LEFT = R.side;
const MAX_W = 1080 - R.side - R.rightRail; // text column left of the button rail
const BOTTOM = 1920 - R.bottom;

/** Parses "0:02-0:05 text" / "2-5 text" / "2.5–6 text" lines into timed subtitles. Text is kept verbatim. */
export function parseSubtitles(raw: string) {
  const toS = (s: string) => {
    const p = s.split(":");
    return p.length === 2 ? Number(p[0]) * 60 + Number(p[1].replace(",", ".")) : Number(s.replace(",", "."));
  };
  return raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = l.match(/^(\d+(?::\d+(?:[.,]\d+)?|[.,]\d+|(?:[.,]\d+)?)?)\s*[-–—]\s*(\d+(?::\d+(?:[.,]\d+)?)?(?:[.,]\d+)?)\s+(.+)$/);
    if (!m) return null;
    return { start: toS(m[1]), end: toS(m[2]), text: clean(m[3]) };
  }).filter((x): x is { start: number; end: number; text: string } => !!x && x.end > x.start && !!x.text);
}

const foodVideo: StudioTemplate = {
  id: "reel-food", title: "Food video · menu plate", group: "Reels", format: "reel", kind: "video",
  description: "The dish moves; the words stay still on a plate above the caption.",
  fields: [
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "danas u podne" },
    { key: "headline", type: "text", label: "Title", placeholder: "Pop-up gostionica" },
    { key: "body", type: "text", label: "Detail line", placeholder: "13–17 h · jela od 15,50 €" },
    { key: "meta", type: "text", label: "Highlight line (optional)", placeholder: "Svega po malo · 39 €" },
    { key: "caption", type: "textarea", label: "Caption — full menu goes here", rows: 6 },
  ],
  sample: { kicker: "danas u podne", headline: "Pop-up gostionica", body: "13–17 h · jela od 15,50 €", meta: "Svega po malo · 39 €", caption: "" },
  draw(ctx, v, t, d) {
    const a = vis(t, 0.4, Math.max(d - 0.1, 1));
    if (a <= 0) return;
    const iw = MAX_W - 100;
    const k = fit(ctx, clean(str(v, "kicker")), iw, 1, T.kicker(52), "Kicker");
    const h = fit(ctx, clean(str(v, "headline")), iw, 2, T.headline(58), "Title");
    const b = fit(ctx, clean(str(v, "body")), iw, 2, T.body(32), "Detail line");
    const m = fit(ctx, clean(str(v, "meta")), iw, 1, T.meta(24), "Highlight line");
    const hl = h.style.size * 1.22;
    const hh = 56 + (k.lines.length ? 66 : 0) + h.lines.length * hl + b.lines.length * 48 + (m.lines.length ? 80 : 0) + 30;
    const y0 = BOTTOM - 20 - hh, x0 = LEFT + 14;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(0, (1 - a) * 30);
    plate(ctx, x0, y0, MAX_W - 14, hh, { alpha: 0.92 });
    let y = y0 + 56; const x = x0 + 50;
    if (k.lines.length) { text(ctx, k.lines[0], x, y + 14, k.style); y += 66; }
    y = textBlock(ctx, h.lines, x, y + h.style.size * 0.85, h.style, hl) - hl;
    y = textBlock(ctx, b.lines, x, y + 56, b.style, 48) - 48;
    if (m.lines.length) { ctx.fillStyle = C.mjed; ctx.fillRect(x, y + 34, 80, 2); text(ctx, m.lines[0], x, y + 84, m.style); }
    ctx.restore();
  },
  caption: (v) => clean(str(v, "caption")),
};

const talkingHead: StudioTemplate = {
  id: "reel-talking-head", title: "Chef talking head", group: "Reels", format: "reel", kind: "video",
  description: "Title plate top left, subtitles on a charcoal band, two lines at most.",
  fields: [
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "chef govori" },
    { key: "headline", type: "text", label: "Title", placeholder: "Jesenski meni" },
    { key: "titleSeconds", type: "text", label: "Show title for (seconds)", placeholder: "4" },
    { key: "subtitles", type: "textarea", label: "Subtitles", rows: 6, hint: "One per line: start–end text, e.g. “0:01-0:04 Svaki tjedan nešto novo”." },
    { key: "caption", type: "textarea", label: "Caption", rows: 4 },
  ],
  sample: { kicker: "chef govori", headline: "Jesenski meni", titleSeconds: "4", subtitles: "0:00-0:06 Svaki tjedan nešto novo\n0:06-0:12 s tržnice na tanjur.", caption: "" },
  draw(ctx, v, t, d) {
    const titleEnd = Math.min(Number(str(v, "titleSeconds").replace(",", ".")) || 4, d);
    const a = vis(t, 0.2, titleEnd);
    if (a > 0) {
      const iw = 600;
      const k = fit(ctx, clean(str(v, "kicker")), iw, 1, T.kicker(46), "Kicker");
      const h = fit(ctx, clean(str(v, "headline")), iw, 2, T.headline(48), "Title");
      const hl = h.style.size * 1.22;
      const w = Math.max(...[...k.lines.map((l) => measure(ctx, l, k.style)), ...h.lines.map((l) => measure(ctx, l, h.style)), 200]) + 90;
      const hh = 40 + (k.lines.length ? 58 : 0) + h.lines.length * hl + 26;
      const x0 = LEFT + 14, y0 = R.top + 30;
      ctx.save(); ctx.globalAlpha = a; ctx.translate((1 - a) * -24, 0);
      plate(ctx, x0, y0, w, hh, { alpha: 0.92 });
      let y = y0 + 40;
      if (k.lines.length) { text(ctx, k.lines[0], x0 + 45, y + 14, k.style); y += 58; }
      textBlock(ctx, h.lines, x0 + 45, y + h.style.size * 0.85, h.style, hl);
      ctx.restore();
    }
    const subs = parseSubtitles(str(v, "subtitles"));
    const cur = subs.find((s) => t >= s.start && t < s.end);
    if (cur) {
      const st: TextStyle = { size: 40, weight: 300, color: C.krem };
      const f = fit(ctx, cur.text, MAX_W - 80, 2, st, "A subtitle", 0.8);
      const lh = 56, bh = f.lines.length * lh + 44;
      const y0 = BOTTOM - 30 - bh;
      const sa = vis(t, cur.start, cur.end, 0.25, 0.2);
      ctx.save(); ctx.globalAlpha = sa;
      ctx.fillStyle = "rgba(18,18,18,0.9)"; ctx.fillRect(LEFT, y0, MAX_W, bh);
      ctx.fillStyle = C.mjed; ctx.fillRect(LEFT, y0, 3, bh);
      textBlock(ctx, f.lines, LEFT + 40, y0 + 22 + 42, f.style, lh);
      ctx.restore();
    }
  },
  caption: (v) => clean(str(v, "caption")),
};

/** Existing Event Announcement Reel, exposed as a template so the gallery can preview it. */
const eventReel: StudioTemplate = {
  id: "event-reel", title: "Event announcement reel", group: "Reels", format: "reel", kind: "video",
  description: "Your event footage with animated lower-third event details and start time.",
  fields: [],
  sample: { description: "Večeras u Zori Biloj!\n5 slijedova autorske kuhinje\n5 čaša vrhunskih vina Markus", time: "Početak u 20:00" },
  draw(ctx, v: Values, t, d) {
    const layout = buildLayout(str(v, "description"), str(v, "time"));
    drawEventReelOverlay(ctx, t, d, layout, defaultTiming(d, layout));
  },
};

export const VIDEO_TEMPLATES: StudioTemplate[] = [eventReel, foodVideo, talkingHead];
