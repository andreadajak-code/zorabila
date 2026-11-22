import { useEffect, useRef } from "react";
import { SIZE, ensureBrandFonts, onAssetLoad } from "@/lib/studio/brandKit";
import { STAND_IN, renderTemplate } from "@/lib/studio/render";
import type { StudioTemplate, Values } from "@/lib/studio/templates";

/** Small live preview of a template, drawn by the same engine as the export. Video templates loop their animation. */
const TemplateThumb = ({ tpl, values, width = 360, animate = true }: { tpl: StudioTemplate; values?: Values; width?: number; animate?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { w, h } = SIZE[tpl.format];
  const height = Math.round((width * h) / w);

  useEffect(() => {
    let raf = 0, alive = true;
    const v = values ?? tpl.sample;
    const D = 10;
    const start = performance.now();
    const draw = () => {
      const c = ref.current;
      if (!c || !alive) return;
      const ctx = c.getContext("2d")!;
      ctx.setTransform(width / w, 0, 0, width / w, 0, 0);
      const t = tpl.kind === "video" ? ((performance.now() - start) / 1000) % D : 0;
      renderTemplate(ctx, tpl, v, { t, duration: D, stand: STAND_IN[tpl.id] });
    };
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (ref.current) io.observe(ref.current);
    const loop = () => { if (visible) draw(); raf = requestAnimationFrame(loop); };
    ensureBrandFonts().then(() => {
      draw();
      if (tpl.kind === "video" && animate) loop();
    });
    const off = onAssetLoad(draw);
    return () => { alive = false; cancelAnimationFrame(raf); off(); io.disconnect(); };
  }, [tpl, values, width, w, animate]);

  return <canvas ref={ref} width={width} height={height} className="w-full h-auto block" />;
};

export default TemplateThumb;
