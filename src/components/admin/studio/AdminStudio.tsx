import { useEffect, useRef, useState } from "react";
import { ArrowRight, Film } from "lucide-react";
import { STUDIO_CONTENT_TYPES } from "./contentTypes";
import {
  REEL_H, REEL_W, buildLayout, defaultTiming, drawCover, drawEventReelOverlay, ensureReelFonts,
} from "@/lib/studio/eventReelOverlay";

/** Animated card thumbnail rendered with the real overlay engine over a site photo. */
const ReelThumb = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let raf = 0, alive = true;
    const img = new Image();
    img.src = "/images/tasting-1.jpg";
    const layout = buildLayout("Večeras u Zori Biloj!\n5 slijedova autorske kuhinje\n5 čaša vrhunskih vina Markus", "Početak u 20:00");
    const D = 12;
    const timing = defaultTiming(D, layout);
    Promise.all([ensureReelFonts(), new Promise((r) => (img.onload = r))]).then(() => {
      const start = performance.now();
      const loop = () => {
        if (!alive || !ref.current) return;
        const ctx = ref.current.getContext("2d")!;
        const t = ((performance.now() - start) / 1000) % D;
        const z = 1 + t * 0.006;
        ctx.save();
        drawCover(ctx, img, img.naturalWidth / z, img.naturalHeight / z);
        ctx.restore();
        drawEventReelOverlay(ctx, t, D, layout, timing);
        raf = requestAnimationFrame(loop);
      };
      loop();
    });
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} width={REEL_W} height={REEL_H} className="w-full h-full object-cover" />;
};

const AdminStudio = () => {
  const [active, setActive] = useState<string | null>(null);
  const tool = STUDIO_CONTENT_TYPES.find((t) => t.id === active);
  if (tool) {
    const C = tool.component;
    return <C onBack={() => setActive(null)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Zora Bila Studio</p>
        <h2 className="text-xl sm:text-2xl font-extralight tracking-wide mt-1">Create social content</h2>
        <p className="text-sm text-muted-foreground mt-1">Choose a format to start.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {STUDIO_CONTENT_TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className="group text-left bg-secondary/40 border border-border hover:border-primary/60 rounded-sm overflow-hidden transition-colors"
          >
            <div className="aspect-[9/16] max-h-[420px] w-full bg-background overflow-hidden mx-auto">
              {t.id === "event-reel" ? <ReelThumb /> : <Film className="w-10 h-10 m-auto text-primary" />}
            </div>
            <div className="p-4 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.25em] text-primary">{t.format}</p>
              <h3 className="text-base font-light tracking-wide">{t.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.description}</p>
              <span className="inline-flex items-center gap-1.5 text-xs text-primary pt-1">
                Open creator <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminStudio;
