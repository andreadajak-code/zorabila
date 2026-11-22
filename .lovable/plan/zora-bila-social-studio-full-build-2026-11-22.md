# Zora Bila Social Studio — full build

The brand package (v2.0, dark) gives exact rules for posts: brass (Mjed #B49464) on charcoal (Ugljen #121212), Josefin Sans 200/300, Dancing Script kickers (it replaces Miniver because Miniver has no č ć đ š ž), five Art Deco patterns (Lukovi, Romb, Lepeza, Stepenice, Pruge), chamfered frames, dividers, 16 icons, the "Mjed"-graded photos, and fixed Instagram safe zones. The Studio is built on these rules so that any staff member's output is on-brand.

## What the owner gets

A **Studio** tab in the dashboard with a gallery of ready-made post types. Each one is filled in with a form and checked in a live preview with the Instagram interface and safe zones you can turn on and off. The finished file is downloaded (PNG for still posts, MP4 for video), and the Croatian + English caption is copied with one click.

### Post types (based on the templates in the package)

**Stories (1080 × 1920, PNG)**
1. Event / wine evening — photo in an arch, Lukovi pattern behind it, kicker + title + date below.
2. Daily menu (Pop-up gostionica) — framed plate, dishes with brass prices, dish lines can be added and removed.
3. Private events — deco frame, list of occasions with icons, phone + e-mail, space left for the link sticker.

**Reels (1080 × 1920, MP4, your own video kept as is)**
4. Event announcement reel (the one we have now) — moved to the new brand fonts, plate style and exact Reel safe zone.
5. Food video with a still menu plate — the dish moves, the text stays on a plate.
6. Chef talking head with subtitles — title plate top left, subtitles typed in with start/end times, on a charcoal band, two lines at most.
7. Reel cover (PNG) — centred plate that works in the Reel, the 3:4 grid crop and the Reels tab.

**Feed (1080 × 1350, PNG)**
8. Dish of the week, 9. Seasonal announcement, 10. Wine recommendation, 11. Chef quote, 12. Behind the scenes, 13. Guest review, 14. Special event, 15. Announcement (opening / closing), 16. Promotion (tasting menu + price).

**Highlight covers** — one brass icon in a thin ring, chosen from the 16 icons.

### Mobile first
The Studio is designed for the phone first, since posts are usually made and published from the phone. The gallery is one column of large preview cards. In the editor the preview sits at the top, the form below it, and a fixed bottom bar holds Preview / Download / Copy caption. Buttons are big enough for thumbs, there is no hover-only control, photos can be taken straight from the camera or picked from the gallery, and the finished file can be shared straight to Instagram with the phone's share sheet (where the phone allows it). On tablet and desktop the layout widens to preview on the right and form on the left.

### Previews in the gallery
Each post-type card in the Studio shows a live preview of what that type looks like: still posts show the finished design with sample text and a brand photo, and reels play their animation in a loop over a brand photo. They update automatically when a template is improved.

### Shared editor (same for every type)
- Photo: upload, or pick from the brand photo library; drag to frame and zoom.
- Text fields specific to the type. Text is only placed, never rewritten or invented.
- Choices kept to what the brand allows: which pattern, which divider, which icon, kicker in Croatian or English.
- Automatic checks: warns if text spills over the safe zone, if a line is too long, or if two pattern posts would be side by side.
- Caption box: Croatian first, English after a line break; prices and full menus go here (as the brand book says), copy button.

### Saved work
- Each design can be saved as a draft and opened again later, duplicated ("same as last Wednesday") or deleted.
- A "Recent" strip at the top of the Studio shows saved drafts with small previews.
- Uploaded photos are stored so drafts reopen with their images. Videos are not stored (too big); a reopened reel draft asks for the clip again.

## Build order
1. **Brand foundation** — add the brand fonts, colour steps, patterns, frames, dividers, icons and graded photos to the project; one shared drawing kit (plates, double hairlines, patterns, text with letter spacing, safe zones) that every post type uses.
2. **Studio shell** — new gallery grouped Stories / Reels / Feed / Highlights, where every card shows a real preview of that post type (drawn with the same engine, sample text and a brand photo; reels animate), shared editor, live preview with interface and safe-zone toggles, PNG download, caption copy.
3. **Feed posts and stories** (types 1–3, 8–16, highlights).
4. **Reels** — bring the current event reel onto the new kit, then food video, talking head with subtitles, reel cover.
5. **Drafts** — saving, reopening, duplicating, photo storage.
6. **Check** — test everything on a phone-sized screen first, then tablet and desktop; render every type, compare each against the package templates with the safe-zone overlays, export one real MP4 and PNGs, check on a phone-sized screen.

## Not included
- Posting straight to Instagram/Facebook (needs a Meta business app approval; can be a later step).
- AI writing of text or captions.
- Changing the public website's fonts to Dancing Script — the Studio uses it because of Croatian letters; the website keeps Miniver unless you ask.

## Technical details
- Rendering: one canvas-based renderer per type in `src/lib/studio/templates/*`, all using a shared `brandKit` (tokens from `tokens.json`, pattern tiles drawn from the SVGs via `Path2D`/`createPattern`, chamfered frame and plate primitives, `letterSpacing` text, safe-zone constants per format). The same draw function powers the preview and the export, so preview = output.
- Stills: `canvas.toBlob('image/png')` at full resolution. Reels: existing mediabunny/WebCodecs pipeline, generalised so each reel template supplies its own `drawOverlay(ctx, t)`.
- Fonts: Josefin Sans + Dancing Script self-hosted WOFF2, awaited with `document.fonts.load` before every render.
- Registry: extend `STUDIO_CONTENT_TYPES` with `format` (story/reel/feed/highlight), a field schema, defaults, and the draw function; the editor form is generated from the schema.
- Assets: brand SVGs (patterns, frames, icons, logos) copied into `public/brand/`; photos via Lovable Assets.
- Data: `studio_drafts` table (type, fields JSON, photo paths, thumbnail, timestamps), admin-only via `has_role`; private `studio-media` storage bucket, admin-only.
- Tests: safe-zone math, layout line-splitting (title = first line), and template field validation, next to the existing `eventReelOverlay.test.ts`.
