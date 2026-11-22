import { supabase } from "@/integrations/supabase/client";
import type { Values } from "./templates";

export interface Draft { id: string; template_id: string; title: string; fields: Values; caption: string; thumbnail: string | null; updated_at: string }

const BUCKET = "studio-media";

export async function uploadPhoto(file: File): Promise<{ path: string; url: string }> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `photos/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type || "image/jpeg" });
  if (error) throw error;
  return { path, url: await signedUrl(path) };
}

export async function signedUrl(path: string) {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 60 * 24 * 7);
  if (error || !data) throw error ?? new Error("Could not open photo");
  return data.signedUrl;
}

/** Photo fields store their storage path; turn paths back into viewable links. */
export async function hydrate(fields: Values): Promise<Values> {
  const out: Values = { ...fields };
  await Promise.all(Object.entries(out).map(async ([k, v]) => {
    if (v && typeof v === "object" && !Array.isArray(v) && (v as any).path) {
      try { out[k] = { ...(v as any), src: await signedUrl((v as any).path) }; } catch { /* keep as is */ }
    }
  }));
  return out;
}

/** Strips temporary links before saving (blob: links can't be reopened later). */
const dehydrate = (fields: Values): Values => {
  const out: Values = {};
  for (const [k, v] of Object.entries(fields)) {
    if (v && typeof v === "object" && !Array.isArray(v) && "src" in v) {
      const pv = v as any;
      out[k] = pv.path ? { ...pv, src: "" } : pv.src?.startsWith("blob:") ? null : pv;
    } else out[k] = v;
  }
  return out;
};

export async function listDrafts(): Promise<Draft[]> {
  const { data, error } = await supabase.from("studio_drafts").select("*").order("updated_at", { ascending: false }).limit(30);
  if (error) throw error;
  return (data ?? []) as unknown as Draft[];
}

export async function saveDraft(d: { id?: string; template_id: string; title: string; fields: Values; caption: string; thumbnail: string | null }) {
  const row = { template_id: d.template_id, title: d.title, fields: dehydrate(d.fields) as any, caption: d.caption, thumbnail: d.thumbnail };
  if (d.id) {
    const { error } = await supabase.from("studio_drafts").update(row).eq("id", d.id);
    if (error) throw error;
    return d.id;
  }
  const { data, error } = await supabase.from("studio_drafts").insert(row).select("id").single();
  if (error) throw error;
  return data.id as string;
}

export async function deleteDraft(id: string) {
  const { error } = await supabase.from("studio_drafts").delete().eq("id", id);
  if (error) throw error;
}
