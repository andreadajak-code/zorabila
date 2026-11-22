import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, Copy, Download, Eye, Loader2, Pause, Play, Save, Share2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { SIZE, allPending, ensureBrandFonts, onAssetLoad, type PhotoValue } from "@/lib/studio/brandKit";
import { canvasToBlob, renderTemplate } from "@/lib/studio/render";
import { renderVideoWithOverlay } from "@/lib/studio/renderReel";
import { saveDraft, type Draft } from "@/lib/studio/drafts";
import type { StudioTemplate, Values } from "@/lib/studio/templates";
import FieldEditor from "./FieldEditor";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const today = () => new Date().toISOString().slice(0, 10);

const TemplateEditor = ({ tpl, draft, onBack, onSaved }: { tpl: StudioTemplate; draft?: Draft | null; onBack: () => void; onSaved: () => void }) => {
  const { w, h } = SIZE[tpl.format];
  const isVideo = tpl.kind === "video";
  const [values, setValues] = useState<Values>(() => (draft ? { ...tpl.sample, ...draft.fields } : { ...tpl.sample }));
  const [title, setTitle] = useState(draft?.title ?? "");
  const [draftId, setDraftId] = useState<string | undefined>(draft?.id);
  const [ui, setUi] = useState(false);
  const [safe, setSafe] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [busy, setBusy] = useState<"" | "export" | "save">("");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ url: string; blob: Blob; name: string } | null>(null);
  // video
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fileIn = useRef<HTMLInputElement>(null);
  const cancel = useRef<(() => void) | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const set = (k: string, v: Values[string]) => { setValues((p) => ({ ...p, [k]: v })); setResult(null); };
  const photoKey = tpl.fields.find((f) => f.type === "photo")?.key;

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const t = video.current?.currentTime ?? 0;
    const ws = renderTemplate(ctx, tpl, values, { t, duration: duration || 12, ui, safe, video: video.current });
    setWarnings((prev) => (prev.join("|") === ws.join("|") ? prev : ws));
  }, [tpl, values, ui, safe, duration]);

  useEffect(() => { ensureBrandFonts().then(draw); return onAssetLoad(draw); }, [draw]);
  useEffect(() => {
    if (!isVideo) { draw(); return; }
    let raf = 0;
    const loop = () => { draw(); if (video.current) setCurrent(video.current.currentTime); raf = requestAnimationFrame(loop); };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [draw, isVideo]);

  /* ---- drag the photo on the preview ---- */
  const onPointerDown = (e: React.PointerEvent) => { if (!photoKey) return; drag.current = { x: e.clientX, y: e.clientY }; (e.target as Element).setPointerCapture(e.pointerId); };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !photoKey) return;
    const p = values[photoKey] as PhotoValue | null;
    if (!p) return;
    const r = canvas.current!.getBoundingClientRect();
    const dx = (e.clientX - drag.current.x) / r.width, dy = (e.clientY - drag.current.y) / r.height;
    drag.current = { x: e.clientX, y: e.clientY };
    const c = (n: number) => Math.min(1, Math.max(0, n));
    set(photoKey, { ...p, x: c(p.x - dx * 1.5), y: c(p.y - dy * 1.5) });
  };

  /* ---- video ---- */
  const pickVideo = (f?: File) => {
    if (!f) return;
    if (!/\.(mp4|mov|m4v)$/i.test(f.name) && !f.type.startsWith("video/")) return toast.error("Please choose an MP4 or MOV video.");
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setFile(f); setVideoUrl(URL.createObjectURL(f)); setResult(null); setPlaying(false);
  };
  const toggle = () => { const v = video.current; if (!v) return; if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); } };

  /* ---- export ---- */
  const fileName = `zora-bila-${tpl.id}-${today()}.${isVideo ? "mp4" : "png"}`;
  const exportFile = async () => {
    setBusy("export"); setProgress(0);
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
    try {
      await ensureBrandFonts();
      let blob: Blob;
      if (isVideo) {
        if (!file) throw new Error("Add a video first.");
        video.current?.pause(); setPlaying(false);
        let canceled = false;
        try {
          const out = await renderVideoWithOverlay({
            file, duration,
            draw: (ctx, t) => tpl.draw(ctx, values, t, duration),
            onProgress: setProgress,
            onConversion: (c) => (cancel.current = () => { canceled = true; c.cancel(); }),
          });
          blob = out.blob;
        } catch (e) { if (canceled) return; throw e; }
      } else {
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const ctx = c.getContext("2d")!;
        renderTemplate(ctx, tpl, values);
        await allPending();
        renderTemplate(ctx, tpl, values);
        blob = await canvasToBlob(c);
      }
      setResult({ url: URL.createObjectURL(blob), blob, name: fileName });
      toast.success(isVideo ? "Reel ready" : "Image ready");
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message?.includes("tainted") ? "That photo can't be exported — upload it again." : e?.message || "Export failed");
    } finally { cancel.current = null; setBusy(""); }
  };

  const share = async () => {
    if (!result) return;
    const f = new File([result.blob], result.name, { type: result.blob.type });
    try {
      if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], text: captionText });
      else toast.message("Sharing isn't available here — use Download instead.");
    } catch { /* user closed the share sheet */ }
  };

  const captionText = tpl.caption ? tpl.caption(values) : "";
  const copyCaption = async () => {
    if (!captionText) return toast.message("Write a caption first.");
    await navigator.clipboard.writeText(captionText);
    toast.success("Caption copied");
  };

  const save = async () => {
    setBusy("save");
    try {
      const c = document.createElement("canvas"); const tw = 270; c.width = tw; c.height = Math.round((tw * h) / w);
      const ctx = c.getContext("2d")!; ctx.setTransform(tw / w, 0, 0, tw / w, 0, 0);
      renderTemplate(ctx, tpl, values, { t: 3, video: video.current });
      let thumb: string | null = null;
      try { thumb = c.toDataURL("image/jpeg", 0.72); } catch { thumb = null; }
      const id = await saveDraft({ id: draftId, template_id: tpl.id, title: title || `${tpl.title} · ${today()}`, fields: values, caption: captionText, thumbnail: thumb });
      setDraftId(id);
      toast.success("Draft saved");
      onSaved();
    } catch (e: any) { toast.error(e?.message || "Could not save"); } finally { setBusy(""); }
  };

  const canExport = isVideo ? !!file && duration > 0 : true;

  return (
    <div className="pb-28 lg:pb-0">
      <div className="flex items-center justify-between gap-3 mb-4">
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground h-10"><ArrowLeft className="w-4 h-4" /> Studio</button>
        <p className="text-[10px] uppercase tracking-[0.25em] text-primary text-right truncate">{tpl.group} · {tpl.title}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-6 lg:gap-10">
        {/* Preview — top on phones, right column on desktop */}
        <div className="lg:order-2 lg:sticky lg:top-4 self-start space-y-3">
          <div className={`relative mx-auto w-full ${tpl.format === "feed" ? "max-w-[360px]" : "max-w-[300px]"} border border-border bg-background`}>
            <canvas ref={canvas} width={w} height={h} className="block w-full h-auto touch-none" onPointerDown={onPointerDown} onPointerMove={onPointerMove}
              onPointerUp={() => (drag.current = null)} onClick={isVideo && file ? toggle : undefined} />
            {isVideo && !file && (
              <button onClick={() => fileIn.current?.click()} className="absolute inset-x-6 bottom-6 h-12 bg-background/90 border border-primary text-primary text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                <Upload className="w-4 h-4" /> Add your video
              </button>
            )}
            {videoUrl && (
              <video ref={video} src={videoUrl} playsInline preload="auto" className="absolute w-px h-px opacity-0 pointer-events-none"
                onLoadedMetadata={(e) => { setDuration(e.currentTarget.duration); e.currentTarget.currentTime = Math.min(0.1, e.currentTarget.duration / 2); }}
                onEnded={() => setPlaying(false)} />
            )}
          </div>
          {isVideo && file && (
            <div className="mx-auto w-full max-w-[300px] flex items-center gap-2">
              <Button size="icon" variant="outline" className="h-11 w-11 shrink-0" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}</Button>
              <input type="range" min={0} max={duration || 0} step={0.01} value={current} aria-label="Timeline" className="flex-1 accent-primary h-11"
                onChange={(e) => { if (video.current) video.current.currentTime = Number(e.target.value); }} />
              <span className="text-xs text-muted-foreground tabular-nums w-16 text-right">{fmt(current)}/{fmt(duration)}</span>
            </div>
          )}
          <div className="mx-auto w-full max-w-[360px] flex justify-center gap-6 text-xs text-muted-foreground">
            {tpl.format !== "feed" && <label className="flex items-center gap-2 h-10"><Switch checked={ui} onCheckedChange={setUi} /> Instagram view</label>}
            <label className="flex items-center gap-2 h-10"><Switch checked={safe} onCheckedChange={setSafe} /> Safe zones</label>
          </div>
          {warnings.length > 0 && (
            <div className="mx-auto w-full max-w-[360px] border border-destructive/50 bg-destructive/10 p-3 space-y-1">
              {warnings.map((m) => <p key={m} className="text-xs flex gap-2"><AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-destructive" /> {m}</p>)}
            </div>
          )}
        </div>

        {/* Form */}
        <div className="lg:order-1 space-y-6">
          {isVideo && (
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Video</p>
              {file ? (
                <div className="flex items-center gap-3 border border-border p-3">
                  <p className="text-sm truncate flex-1">{file.name} <span className="text-muted-foreground">· {fmt(duration)}</span></p>
                  <Button variant="outline" className="h-11" onClick={() => fileIn.current?.click()} disabled={!!busy}>Replace</Button>
                </div>
              ) : (
                <Button variant="outline" className="h-12 w-full" onClick={() => fileIn.current?.click()}><Upload className="w-4 h-4 mr-2" /> Choose a vertical video (MP4 / MOV)</Button>
              )}
              {draft && !file && <p className="text-xs text-primary">Videos aren't kept with drafts — add the clip again.</p>}
              <input ref={fileIn} type="file" accept="video/mp4,video/quicktime,.mp4,.mov,.m4v" className="hidden" onChange={(e) => { pickVideo(e.target.files?.[0]); e.target.value = ""; }} />
            </div>
          )}
          {tpl.fields.map((f) => <FieldEditor key={f.key} field={f} values={values} onChange={set} />)}
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Draft name</p>
            <Input className="h-11 text-base" value={title} placeholder={`${tpl.title} · ${today()}`} onChange={(e) => setTitle(e.target.value)} />
          </div>

          {busy === "export" && isVideo && (
            <div className="space-y-2 border border-border p-3">
              <div className="flex justify-between text-xs"><span className="flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Rendering your reel…</span><span className="tabular-nums">{Math.round(progress * 100)}%</span></div>
              <Progress value={progress * 100} className="h-1.5" />
              <Button variant="ghost" size="sm" onClick={() => cancel.current?.()}><X className="w-3.5 h-3.5 mr-1" /> Cancel</Button>
            </div>
          )}

          {result && (
            <div className="border border-primary/40 bg-primary/5 p-4 space-y-3">
              <p className="text-xs uppercase tracking-[0.25em] text-primary">Ready</p>
              <div className="flex gap-4 items-start">
                {isVideo ? <video src={result.url} controls playsInline className="w-28 bg-background" /> : <img src={result.url} alt="Finished post" className="w-28 border border-border" />}
                <div className="space-y-2 flex-1">
                  <p className="text-xs text-muted-foreground">{isVideo ? "MP4" : "PNG"} · {w} × {h} · {(result.blob.size / 1048576).toFixed(1)} MB</p>
                  <Button asChild className="h-11 w-full"><a href={result.url} download={result.name}><Download className="w-4 h-4 mr-1.5" /> Download</a></Button>
                  <Button variant="outline" className="h-11 w-full" onClick={share}><Share2 className="w-4 h-4 mr-1.5" /> Share</Button>
                </div>
              </div>
            </div>
          )}

          {/* Desktop action row (phones use the bottom bar) */}
          <div className="hidden lg:flex gap-2">
            <Button className="h-12 flex-1 uppercase tracking-[0.2em] text-xs" disabled={!canExport || !!busy} onClick={exportFile}>
              {busy === "export" ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Eye className="w-4 h-4 mr-2" />} {isVideo ? "Render reel" : "Create image"}
            </Button>
            <Button variant="outline" className="h-12" onClick={copyCaption}><Copy className="w-4 h-4 mr-2" /> Caption</Button>
            <Button variant="outline" className="h-12" onClick={save} disabled={!!busy}><Save className="w-4 h-4 mr-2" /> Save</Button>
          </div>
        </div>
      </div>

      {/* Phone bottom bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] grid grid-cols-[1fr_auto_auto] gap-2">
        <Button className="h-12 uppercase tracking-[0.15em] text-xs" disabled={!canExport || !!busy} onClick={exportFile}>
          {busy === "export" ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />} {isVideo ? "Render" : "Create"}
        </Button>
        <Button variant="outline" className="h-12 w-12 p-0" onClick={copyCaption} aria-label="Copy caption"><Copy className="w-5 h-5" /></Button>
        <Button variant="outline" className="h-12 w-12 p-0" onClick={save} disabled={!!busy} aria-label="Save draft">{busy === "save" ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}</Button>
      </div>
    </div>
  );
};

export default TemplateEditor;
