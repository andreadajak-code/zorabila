import type { ComponentType } from "react";
import ReelCreator from "./ReelCreator";

/** Studio content-type registry. Add new tools (stories, posters, daily specials…) here. */
export interface StudioContentType {
  id: string;
  title: string;
  format: string;
  description: string;
  component: ComponentType<{ onBack: () => void }>;
}

export const STUDIO_CONTENT_TYPES: StudioContentType[] = [
  {
    id: "event-reel",
    title: "Event Announcement Reel",
    format: "Instagram Reel · 9:16 · MP4",
    description: "Turn your event footage into beautifully branded Instagram Reels with animated event details.",
    component: ReelCreator,
  },
];
