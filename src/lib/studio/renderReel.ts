import {
  ALL_FORMATS, BlobSource, BufferTarget, Conversion, Input, Mp4OutputFormat, Output,
  QUALITY_VERY_HIGH, canEncodeAudio, canEncodeVideo,
} from "mediabunny";
import { ensureBrandFonts } from "./brandKit";
import { REEL_H, REEL_W, drawCover, drawEventReelOverlay, ensureReelFonts, type ReelLayout, type ReelTiming } from "./eventReelOverlay";

export interface RenderResult { blob: Blob; mime: string; codec: string }

/**
 * Renders the final reel entirely in the browser: decodes the uploaded video frame by frame (WebCodecs),
 * draws each frame + the animated overlays on a 1080×1920 canvas, re-encodes as MP4, and keeps the original audio.
 */
export async function renderEventReel(opts: {
  file: File;
  layout: ReelLayout;
  timing: ReelTiming;
  duration: number;
  onProgress?: (p: number) => void;
  onConversion?: (c: Conversion) => void;
}): Promise<RenderResult> {
  return renderVideoWithOverlay({
    ...opts,
    draw: (ctx, t) => drawEventReelOverlay(ctx, t, opts.duration, opts.layout, opts.timing),
  });
}

/** Generic version: any Studio video template supplies its own per-frame overlay. */
export async function renderVideoWithOverlay(opts: {
  file: File;
  duration: number;
  draw: (ctx: CanvasRenderingContext2D, t: number) => void;
  onProgress?: (p: number) => void;
  onConversion?: (c: Conversion) => void;
}): Promise<RenderResult> {
  if (typeof VideoEncoder === "undefined") {
    throw new Error("This browser can't render video. Please use the latest Chrome, Edge or Safari.");
  }
  await ensureReelFonts();
  await ensureBrandFonts();

  const codec = (await canEncodeVideo("avc", { width: REEL_W, height: REEL_H })) ? "avc"
    : (await canEncodeVideo("vp9", { width: REEL_W, height: REEL_H })) ? "vp9" : null;
  if (!codec) throw new Error("This browser can't encode video. Please use the latest Chrome, Edge or Safari.");

  const canvas = document.createElement("canvas");
  canvas.width = REEL_W;
  canvas.height = REEL_H;
  const ctx = canvas.getContext("2d")!;

  const input = new Input({ source: new BlobSource(opts.file), formats: ALL_FORMATS });
  const t0 = await input.getFirstTimestamp().catch(() => 0);
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target: new BufferTarget() });

  const aac = await canEncodeAudio("aac");
  const conversion = await Conversion.init({
    input,
    output,
    video: {
      codec,
      bitrate: QUALITY_VERY_HIGH,
      forceTranscode: true,
      processedWidth: REEL_W,
      processedHeight: REEL_H,
      process: (sample) => {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, REEL_W, REEL_H);
        sample.drawWithFit(ctx, { fit: "cover" });
        opts.draw(ctx, sample.timestamp - t0);
        return canvas;
      },
    },
    audio: aac ? { codec: "aac" } : { codec: "opus" },
  });
  if (!conversion.isValid) {
    throw new Error("This video file can't be processed. Try exporting it again as MP4 (H.264).");
  }
  opts.onConversion?.(conversion);
  conversion.onProgress = (p) => opts.onProgress?.(p);
  await conversion.execute();
  const buf = (output.target as BufferTarget).buffer!;
  return { blob: new Blob([buf], { type: "video/mp4" }), mime: "video/mp4", codec };
}

export { drawCover };
