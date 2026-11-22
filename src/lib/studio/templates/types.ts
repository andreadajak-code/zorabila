import type { Format, PhotoValue } from "../brandKit";

export type FieldDef =
  | { key: string; type: "text"; label: string; placeholder?: string; hint?: string }
  | { key: string; type: "textarea"; label: string; placeholder?: string; hint?: string; rows?: number }
  | { key: string; type: "photo"; label: string }
  | { key: string; type: "select"; label: string; options: { value: string; label: string }[] }
  | { key: string; type: "items"; label: string; hint?: string; withPrice?: boolean };

export interface MenuItem { name: string; price: string }
export type Values = Record<string, string | PhotoValue | MenuItem[] | null>;

export interface StudioTemplate {
  id: string;
  title: string;
  group: "Stories" | "Reels" | "Feed" | "Highlights";
  format: Format;
  description: string;
  /** still = PNG export; video = user video underneath, overlay drawn per frame, MP4 export */
  kind: "still" | "video";
  usesPattern?: boolean;
  fields: FieldDef[];
  sample: Values;
  /** For video templates, draws the overlay only (the video frame is drawn beneath). t in seconds. */
  draw: (ctx: CanvasRenderingContext2D, v: Values, t: number, duration: number) => void;
  caption?: (v: Values) => string;
}

export const str = (v: Values, k: string) => (typeof v[k] === "string" ? (v[k] as string) : "");
export const ph = (v: Values, k: string) => (v[k] && typeof v[k] === "object" && "src" in (v[k] as object) ? (v[k] as PhotoValue) : null);
export const items = (v: Values, k: string) => (Array.isArray(v[k]) ? (v[k] as MenuItem[]) : []);
