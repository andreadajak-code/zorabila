import { STILL_TEMPLATES } from "./stills";
import { VIDEO_TEMPLATES } from "./videos";
import type { StudioTemplate } from "./types";

export * from "./types";
export const TEMPLATES: StudioTemplate[] = [...STILL_TEMPLATES, ...VIDEO_TEMPLATES];
export const GROUPS: StudioTemplate["group"][] = ["Stories", "Reels", "Feed", "Highlights"];
export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id);
