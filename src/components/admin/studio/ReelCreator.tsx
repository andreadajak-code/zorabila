import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { ArrowLeft, Download, Loader2, Pause, Play, RotateCcw, Sparkles, Trash2, Upload, Wand2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  REEL_H, REEL_W, buildLayout, defaultTiming, drawCover, drawEventReelOverlay, ensureReelFonts,
  type ReelTiming, type Segment,
} from "@/lib/studio/eventReelOverlay";
import { renderEventReel } from "@/lib/studio/renderReel";

const EXAMPLE_DESCRIPTION = "Večeras u Zori Biloj!\n5 slijedova autorske kuhinje\n5 čaša vrhunskih vina Markus";
const EXAMPLE_TIME = "Početak u 20:00";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const RangeSlider = ({ value, max, onChange, disabled }: { value: Segment; max: number; onChange: (v: Segment) => void; disabled?: boolean }) => (
  <SliderPrimitive.Root
    className="relative flex w-full touch-none select-none items-center h-5"
    min={0} max={max} step={0.1} minStepsBetweenThumbs={5}
    value={value} disabled={disabled}
    onValueChange={(v) => onChange([v[0], v[1]] as Segment)}
  >
    <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-muted">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    {[0, 1].map((i) => (
      <SliderPrimitive.Thumb key={i} className="block h-4 w-4 rounded-full border-2 border-primary bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    ))}
  </SliderPrimitive.Root>
);

const ReelCreator = ({ onBack }: { onBack: () => void }) => {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("");
  const [timing, setTiming] = useState<ReelTiming | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ url: string; size: number; codec: string } | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const cancelRef = useRef<(() => void) | null>(null);

  const layout = useMemo(() => buildLayout(description, time), [description, time]);
  const hasText = !!(layout.headline || layout.timeValue || layout.timeLabel);

  useEffect(() => {
    ensureReelFonts();
  }, []);

  // Reset timing when a new video loads or the structure (details yes/no) changes
  const hasDetails = layout.details.length > 0;
  useEffect(() => {
    if (duration > 0) setTiming(defaultTiming(duration, layout));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, hasDetails]);

  const pickFile = (f: File | undefined | null) => {
    if (!f) return;
    const ok = /\.(mp4|mov|m4v)$/i.test(f.name) || ["video/mp4", "video/quicktime"].includes(f.type);
    if (!ok) return toast.error("Please upload an MP4 or MOV video.");
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setResult(null);
    setFile(f);
    setDuration(0);
    setDims(null);
    setCurrent(0);
    setPlaying(false);
    setVideoUrl(URL.createObjectURL(f));
  };

  const removeVideo = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setFile(null); setVideoUrl(null); setDuration(0); setDims(null); setTiming(null); setResult(null); setPlaying(false);
  };

  // Live preview: draws the video frame + the same overlay renderer used for export
  const draw = useCallback(() => {
    const v = videoRef.current, c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    if (v && v.readyState >= 2) {
      drawCover(ctx, v, v.videoWidth, v.videoHeight);
      if (timing) drawEventReelOverlay(ctx, v.currentTime, duration, layout, timing);
    } else {
      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, REEL_W, REEL_H);
    }
  }, [timing, duration, layout]);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      draw();
      if (videoRef.current) setCurrent(videoRef.current.currentTime);
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [draw]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0; v.play(); setPlaying(true);
  };

  const generate = async () => {
    if (!file || !timing) return;
    videoRef.current?.pause();
    setPlaying(false);
    setRendering(true);
    setProgress(0);
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
    let canceled = false;
    try {
      const out = await renderEventReel({
        file, layout, timing, duration,
        onProgress: (p) => setProgress(p),
        onConversion: (c) => (cancelRef.current = () => { canceled = true; c.cancel(); }),
      });
      setResult({ url: URL.createObjectURL(out.blob), size: out.blob.size, codec: out.codec });
      toast.success("Reel generated");
    } catch (e: any) {
      if (!canceled) { console.error("Reel render failed", e); toast.error(e?.message || "Rendering failed"); }
    } finally {
      cancelRef.current = null;
      setRendering(false);
    }
  };

  const downloadName = `zora-bila-reel-${new Date().toISOString().slice(0, 10)}.mp4`;
  const notVertical = dims && Math.abs(dims.w / dims.h - 9 / 16) > 0.03;

  const segRows: { key: keyof ReelTiming; label: string; show: boolean }[] = [
    { key: "a", label: "Event title", show: !!layout.headline },
    { key: "b", label: "Event details", show: hasDetails },
    { key: "c", label: "Start time", show: !!(layout.timeValue || layout.timeLabel) },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> Studio
        </button>
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Event Announcement Reel</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,380px)] gap-6 lg:gap-8">
        {/* Inputs */}
        <div className="space-y-5 order-2 lg:order-1">
          {/* Upload */}
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">1 · Video</Label>
            {!file ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]); }}
                onClick={() => fileInput.current?.click()}
                className={`cursor-pointer border border-dashed rounded-sm p-8 text-center transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
              >
                <Upload className="w-6 h-6 mx-auto text-primary mb-2" />
                <p className="text-sm">Drop a vertical video here or <span className="text-primary">browse</span></p>
                <p className="text-xs text-muted-foreground mt-1">MP4 or MOV · ideally 1080 × 1920 (9:16)</p>
              </div>
            ) : (
              <div className="flex items-center gap-3 border border-border rounded-sm p-3 bg-secondary/30">
                <div className="min-w-0 flex-1">
                  <p className="text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1048576).toFixed(1)} MB{duration ? ` · ${fmt(duration)}` : ""}{dims ? ` · ${dims.w}×${dims.h}` : ""}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => fileInput.current?.click()} disabled={rendering}>Replace</Button>
                <Button size="icon" variant="ghost" onClick={removeVideo} disabled={rendering} aria-label="Remove video"><Trash2 className="w-4 h-4" /></Button>
              </div>
            )}
            {notVertical && (
              <p className="text-xs text-primary">This video isn't 9:16 — it will be cropped to fill the vertical frame.</p>
            )}
            <input ref={fileInput} type="file" accept="video/mp4,video/quicktime,.mp4,.mov,.m4v" className="hidden"
              onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ""; }} />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="reel-desc" className="text-xs uppercase tracking-wider text-muted-foreground">2 · Event description</Label>
              <button onClick={() => { setDescription(EXAMPLE_DESCRIPTION); setTime(EXAMPLE_TIME); }} className="text-xs text-primary hover:underline flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Use example
              </button>
            </div>
            <Textarea id="reel-desc" rows={5} value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder={"Večeras u Zori Biloj!\n5 slijedova autorske kuhinje\n5 čaša vrhunskih vina"} />
            <p className="text-xs text-muted-foreground">First line becomes the title. Each further line becomes its own detail. Emojis are left out of the graphics.</p>
          </div>

          {/* Time */}
          <div className="space-y-2">
            <Label htmlFor="reel-time" className="text-xs uppercase tracking-wider text-muted-foreground">3 · Event time</Label>
            <Input id="reel-time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="Početak u 19:30" />
          </div>

          {/* Timing */}
          {timing && duration > 0 && (
            <div className="space-y-3 border border-border rounded-sm p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Timing</p>
                <button onClick={() => setTiming(defaultTiming(duration, layout))} className="text-xs text-primary hover:underline">Reset</button>
              </div>
              {segRows.filter((r) => r.show).map((r) => (
                <div key={r.key} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span>{r.label}</span>
                    <span className="text-muted-foreground tabular-nums">{timing[r.key][0].toFixed(1)}s – {timing[r.key][1].toFixed(1)}s</span>
                  </div>
                  <RangeSlider value={timing[r.key]} max={duration} disabled={rendering}
                    onChange={(v) => setTiming({ ...timing, [r.key]: v })} />
                </div>
              ))}
            </div>
          )}

          {/* Generate */}
          <div className="space-y-3">
            {rendering ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Rendering your reel…</span>
                  <span className="tabular-nums">{Math.round(progress * 100)}%</span>
                </div>
                <Progress value={progress * 100} className="h-1.5" />
                <Button variant="ghost" size="sm" onClick={() => cancelRef.current?.()}><X className="w-3.5 h-3.5 mr-1" /> Cancel</Button>
              </div>
            ) : (
              <Button className="w-full h-12 tracking-[0.2em] uppercase text-xs" disabled={!file || !hasText || !timing} onClick={generate}>
                <Wand2 className="w-4 h-4 mr-2" /> {result ? "Regenerate Reel" : "Generate Reel"}
              </Button>
            )}
            {!file && <p className="text-xs text-muted-foreground text-center">Upload a video to get started.</p>}
          </div>

          {result && (
            <div className="border border-primary/40 rounded-sm p-4 space-y-3 bg-primary/5">
              <p className="text-xs uppercase tracking-[0.25em] text-primary">Your reel is ready</p>
              <div className="flex gap-4 items-start">
                <video src={result.url} controls playsInline className="w-28 sm:w-36 aspect-[9/16] bg-background rounded-sm" />
                <div className="space-y-2 text-xs text-muted-foreground">
                  <p>MP4 · 1080 × 1920 · {(result.size / 1048576).toFixed(1)} MB</p>
                  <p>Original sound kept.</p>
                  {result.codec !== "avc" && <p className="text-primary">This browser exported in a format Instagram may not accept. Use Chrome or Safari for best results.</p>}
                  <Button asChild size="sm"><a href={result.url} download={downloadName}><Download className="w-4 h-4 mr-1.5" /> Download MP4</a></Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="order-1 lg:order-2 space-y-3">
          <div className="relative mx-auto w-full max-w-[340px] aspect-[9/16] rounded-sm overflow-hidden border border-border bg-background">
            <canvas ref={canvasRef} width={REEL_W} height={REEL_H} className="absolute inset-0 w-full h-full" onClick={togglePlay} />
            {!file && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Preview</p>
                <p className="text-xs text-muted-foreground mt-2">Your video with animated event graphics appears here.</p>
              </div>
            )}
            {videoUrl && (
              <video
                ref={videoRef}
                src={videoUrl}
                playsInline
                preload="auto"
                className="absolute w-px h-px opacity-0 pointer-events-none"
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  setDuration(v.duration);
                  setDims({ w: v.videoWidth, h: v.videoHeight });
                  v.currentTime = Math.min(0.1, v.duration / 2);
                }}
                onEnded={() => setPlaying(false)}
              />
            )}
          </div>
          {file && (
            <div className="mx-auto w-full max-w-[340px] space-y-2">
              <input
                type="range" min={0} max={duration || 0} step={0.01} value={current}
                onChange={(e) => { if (videoRef.current) videoRef.current.currentTime = Number(e.target.value); }}
                className="w-full accent-primary" aria-label="Timeline"
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  <Button size="icon" variant="outline" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <Button size="icon" variant="outline" onClick={replay} aria-label="Replay"><RotateCcw className="w-4 h-4" /></Button>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">{fmt(current)} / {fmt(duration)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReelCreator;
