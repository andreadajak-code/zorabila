import { C, SIZE, igOverlay, photo, photoValue, resetWarnings, getWarnings, type PhotoValue } from "./brandKit";
import type { StudioTemplate, Values } from "./templates";

export interface RenderOpts {
  t?: number;
  duration?: number;
  ui?: boolean;
  safe?: boolean;
  /** For video templates: the current video frame source. */
  video?: HTMLVideoElement | null;
  /** For video templates without a video (gallery thumbs): a still photo stands in for the footage. */
  stand?: PhotoValue | null;
}

/** Draws a template at full 1080-px resolution into ctx (ctx may be pre-scaled for thumbnails). Returns warnings. */
export function renderTemplate(ctx: CanvasRenderingContext2D, tpl: StudioTemplate, v: Values, o: RenderOpts = {}) {
  const { w, h } = SIZE[tpl.format];
  resetWarnings();
  ctx.save();
  ctx.fillStyle = C.ugljen;
  ctx.fillRect(0, 0, w, h);
  if (tpl.kind === "video") {
    const vid = o.video;
    if (vid && vid.readyState >= 2 && vid.videoWidth) {
      const s = Math.max(w / vid.videoWidth, h / vid.videoHeight);
      ctx.drawImage(vid, (w - vid.videoWidth * s) / 2, (h - vid.videoHeight * s) / 2, vid.videoWidth * s, vid.videoHeight * s);
    } else if (o.stand) photo(ctx, o.stand, 0, 0, w, h);
  }
  tpl.draw(ctx, v, o.t ?? 0, o.duration ?? 12);
  if (o.ui) igOverlay(ctx, tpl.format, "ui");
  if (o.safe) igOverlay(ctx, tpl.format, "safe");
  ctx.restore();
  return getWarnings();
}

export const STAND_IN: Record<string, PhotoValue> = {
  "event-reel": photoValue("/brand/photos/about-2.jpg"),
  "reel-food": photoValue("/brand/photos/dish-white.jpg"),
  "reel-talking-head": photoValue("/brand/photos/chef-dane.jpg"),
};

export function canvasToBlob(c: HTMLCanvasElement, type = "image/png", q?: number) {
  return new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Export failed"))), type, q));
}
