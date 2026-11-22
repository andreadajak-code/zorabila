import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Copy as CopyIcon, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { GROUPS, TEMPLATES, getTemplate, type StudioTemplate } from "@/lib/studio/templates";
import { deleteDraft, hydrate, listDrafts, saveDraft, type Draft } from "@/lib/studio/drafts";
import TemplateThumb from "./TemplateThumb";
import TemplateEditor from "./TemplateEditor";
import ReelCreator from "./ReelCreator";

const GROUP_NOTE: Record<string, string> = {
  Stories: "1080 × 1920 · PNG",
  Reels: "1080 × 1920 · your video kept, MP4",
  Feed: "1080 × 1350 · PNG · every third post a pattern post",
  Highlights: "Profile highlight covers",
};

const AdminStudio = () => {
  const [open, setOpen] = useState<{ tpl: StudioTemplate; draft?: Draft | null } | null>(null);
  const [drafts, setDrafts] = useState<Draft[] | null>(null);
  const [opening, setOpening] = useState<string | null>(null);

  const load = useCallback(() => { listDrafts().then(setDrafts).catch(() => setDrafts([])); }, []);
  useEffect(load, [load]);

  const openDraft = async (d: Draft) => {
    const tpl = getTemplate(d.template_id);
    if (!tpl) return toast.error("This post type no longer exists.");
    setOpening(d.id);
    try { setOpen({ tpl, draft: { ...d, fields: await hydrate(d.fields) } }); } finally { setOpening(null); }
  };
  const duplicate = async (d: Draft) => {
    try { await saveDraft({ template_id: d.template_id, title: `${d.title} (copy)`, fields: d.fields, caption: d.caption, thumbnail: d.thumbnail }); toast.success("Duplicated"); load(); }
    catch { toast.error("Could not duplicate"); }
  };
  const remove = async (d: Draft) => {
    if (!confirm(`Delete “${d.title}”?`)) return;
    try { await deleteDraft(d.id); load(); } catch { toast.error("Could not delete"); }
  };

  if (open) {
    if (open.tpl.id === "event-reel") return <ReelCreator onBack={() => setOpen(null)} />;
    return <TemplateEditor key={open.draft?.id ?? open.tpl.id} tpl={open.tpl} draft={open.draft} onBack={() => { setOpen(null); load(); }} onSaved={load} />;
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Zora Bila Studio</p>
        <h2 className="text-xl sm:text-2xl font-extralight tracking-wide mt-1">Create social posts</h2>
        <p className="text-sm text-muted-foreground mt-1">Pick a post type. Everything follows the brand book automatically.</p>
      </div>

      {drafts && drafts.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Recent drafts</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
            {drafts.map((d) => (
              <div key={d.id} className="shrink-0 w-32 snap-start space-y-1.5">
                <button onClick={() => openDraft(d)} className="relative block w-full border border-border hover:border-primary/60 bg-secondary/40 overflow-hidden">
                  {d.thumbnail ? <img src={d.thumbnail} alt="" className="w-full h-auto block" /> : <div className="aspect-[9/16]" />}
                  {opening === d.id && <span className="absolute inset-0 flex items-center justify-center bg-background/60"><Loader2 className="w-5 h-5 animate-spin" /></span>}
                </button>
                <p className="text-xs truncate">{d.title}</p>
                <div className="flex gap-1">
                  <button onClick={() => duplicate(d)} className="h-9 w-9 flex items-center justify-center border border-border text-muted-foreground" aria-label="Duplicate"><CopyIcon className="w-3.5 h-3.5" /></button>
                  <button onClick={() => remove(d)} className="h-9 w-9 flex items-center justify-center border border-border text-muted-foreground" aria-label="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {GROUPS.map((g) => (
        <section key={g} className="space-y-4">
          <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
            <h3 className="text-base font-light tracking-[0.2em] uppercase">{g}</h3>
            <span className="text-[10px] text-muted-foreground text-right">{GROUP_NOTE[g]}</span>
          </div>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEMPLATES.filter((t) => t.group === g).map((t) => (
              <button key={t.id} onClick={() => setOpen({ tpl: t })}
                className="group text-left bg-secondary/40 border border-border hover:border-primary/60 overflow-hidden transition-colors">
                <div className="bg-background"><TemplateThumb tpl={t} /></div>
                <div className="p-4 space-y-1.5">
                  <h4 className="text-sm font-light tracking-wide">{t.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{t.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs text-primary pt-1">Create <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default AdminStudio;
