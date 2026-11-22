import { useRef, useState } from "react";
import { Camera, Loader2, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { BRAND_PHOTOS, photoValue, type PhotoValue } from "@/lib/studio/brandKit";
import { uploadPhoto } from "@/lib/studio/drafts";
import type { FieldDef, MenuItem, Values } from "@/lib/studio/templates";

const lbl = "text-[11px] uppercase tracking-[0.2em] text-muted-foreground";

const PhotoField = ({ value, onChange }: { value: PhotoValue | null; onChange: (v: PhotoValue) => void }) => {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const pick = async (f?: File) => {
    if (!f) return;
    setBusy(true);
    try {
      const { path, url } = await uploadPhoto(f);
      onChange({ ...photoValue(url), path } as PhotoValue);
    } catch {
      onChange(photoValue(URL.createObjectURL(f)));
      toast.message("Photo added, but it couldn't be stored — it won't reopen with a saved draft.");
    } finally { setBusy(false); }
  };
  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
        <button type="button" onClick={() => input.current?.click()}
          className="shrink-0 snap-start w-20 h-20 border border-dashed border-primary/60 flex flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-primary">
          {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />} Your photo
        </button>
        {BRAND_PHOTOS.map((src) => (
          <button key={src} type="button" onClick={() => onChange(photoValue(src))}
            className={`shrink-0 snap-start w-20 h-20 border-2 ${value?.src === src ? "border-primary" : "border-transparent"}`}>
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
      {value && (
        <div className="grid grid-cols-1 gap-3 border border-border p-3">
          <p className="text-xs text-muted-foreground">Drag the preview to move the photo, or use the sliders.</p>
          {([["zoom", "Zoom", 1, 2.5], ["x", "Left – right", 0, 1], ["y", "Up – down", 0, 1]] as const).map(([k, l, min, max]) => (
            <div key={k} className="space-y-2">
              <span className="text-xs">{l}</span>
              <Slider min={min} max={max} step={0.01} value={[value[k]]} onValueChange={([n]) => onChange({ ...value, [k]: n })} className="py-2" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ItemsField = ({ value, onChange, withPrice }: { value: MenuItem[]; onChange: (v: MenuItem[]) => void; withPrice?: boolean }) => (
  <div className="space-y-2">
    {value.map((it, i) => (
      <div key={i} className="flex gap-2">
        <Input className="h-11 flex-1" value={it.name} placeholder="Dish" onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
        {withPrice && <Input className="h-11 w-24" value={it.price} placeholder="€" onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} />}
        <Button type="button" size="icon" variant="ghost" className="h-11 w-11 shrink-0" aria-label="Remove dish" onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 className="w-4 h-4" /></Button>
      </div>
    ))}
    <Button type="button" variant="outline" className="h-11 w-full" onClick={() => onChange([...value, { name: "", price: "" }])}><Plus className="w-4 h-4 mr-1" /> Add dish</Button>
  </div>
);

const FieldEditor = ({ field, values, onChange }: { field: FieldDef; values: Values; onChange: (k: string, v: Values[string]) => void }) => {
  const v = values[field.key];
  const id = `f-${field.key}`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={lbl}>{field.label}</Label>
      {field.type === "text" && <Input id={id} className="h-11 text-base" value={(v as string) ?? ""} placeholder={field.placeholder} onChange={(e) => onChange(field.key, e.target.value)} />}
      {field.type === "textarea" && <Textarea id={id} className="text-base" rows={field.rows ?? 3} value={(v as string) ?? ""} placeholder={field.placeholder} onChange={(e) => onChange(field.key, e.target.value)} />}
      {field.type === "select" && (
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {field.options.map((o) => (
            <button key={o.value} type="button" onClick={() => onChange(field.key, o.value)}
              className={`shrink-0 h-10 px-3 border text-xs capitalize ${v === o.value ? "border-primary text-primary bg-primary/10" : "border-border text-muted-foreground"}`}>
              {field.key === "icon" ? <img src={`/brand/icons/zb-icon-${o.value}_mjed.svg`} alt={o.label} className="w-6 h-6" /> : o.label}
            </button>
          ))}
        </div>
      )}
      {field.type === "photo" && <PhotoField value={(v as PhotoValue) ?? null} onChange={(p) => onChange(field.key, p)} />}
      {field.type === "items" && <ItemsField value={(v as MenuItem[]) ?? []} withPrice={field.withPrice} onChange={(x) => onChange(field.key, x)} />}
      {"hint" in field && field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
    </div>
  );
};

export default FieldEditor;
