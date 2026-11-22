import {
  C, PATTERNS, PATTERN_LABEL, ICONS, DIVIDERS, SAFE, T, clean, decoFrame, divider, fit, icon, lancetPath,
  measure, pattern, warn, photo, photoInPath, photoValue, plate, ring, text, textBlock, vignette,
  type DividerName, type IconName, type PatternName,
} from "../brandKit";
import { items, ph, str, type FieldDef, type StudioTemplate, type Values } from "./types";

const patternField: FieldDef = { key: "pattern", type: "select", label: "Pattern", options: PATTERNS.map((p) => ({ value: p, label: PATTERN_LABEL[p] })) };
const dividerField: FieldDef = { key: "divider", type: "select", label: "Divider", options: DIVIDERS.map((d) => ({ value: d, label: d[0].toUpperCase() + d.slice(1) })) };
const iconField: FieldDef = { key: "icon", type: "select", label: "Icon", options: ICONS.map((i) => ({ value: i, label: i.replace(/-/g, " ") })) };
const pat = (v: Values) => (str(v, "pattern") || "lukovi") as PatternName;
const div = (v: Values) => (str(v, "divider") || "dijamant") as DividerName;
const caption = (...keys: string[]) => (v: Values) => keys.map((k) => clean(str(v, k))).filter(Boolean).join("\n");

/* ------------------------------------------------------------------ shared feed layout: photo + plate */
function feedPhotoPlate(ctx: CanvasRenderingContext2D, v: Values, o: { price?: string; label: string }) {
  const W = 1080, H = 1350, E = SAFE.feed.edge;
  photo(ctx, ph(v, "photo"), 0, 0, W, H);
  vignette(ctx, 0, 0, W, H, 0.4, 0.55);
  const pw = W - E * 2 - 40, px = (W - pw) / 2;
  const k = fit(ctx, clean(str(v, "kicker")), pw - 120, 1, T.kicker(56), "Kicker");
  const h = fit(ctx, clean(str(v, "headline")), pw - 120, 2, T.headline(66), "Headline");
  const b = fit(ctx, clean(str(v, "body")), pw - 140, 3, T.body(34), "Text");
  const priceStr = o.price ? clean(o.price) : "";
  const hl = h.style.size * 1.22, bl = b.style.size * 1.55;
  let inner = 70 + (k.lines.length ? 64 : 0) + h.lines.length * hl + (b.lines.length ? 40 + b.lines.length * bl : 0) + (priceStr ? 96 : 0) + 34;
  const ph_ = Math.round(inner), py = H - E - 30 - ph_;
  plate(ctx, px, py, pw, ph_, { alpha: 0.94 });
  let y = py + 70;
  const cx = W / 2;
  if (k.lines.length) { text(ctx, k.lines[0], cx, y + 10, k.style, "center"); y += 64; }
  y = textBlock(ctx, h.lines, cx, y + h.style.size * 0.9, h.style, hl, "center") - hl + 10;
  if (b.lines.length) { y = textBlock(ctx, b.lines, cx, y + 40 + b.style.size, b.style, bl, "center") - bl + 6; }
  if (priceStr) { divider(ctx, div(v), cx, y + 44, 240); text(ctx, priceStr, cx, y + 104, T.price(46), "center"); }
}

/* ------------------------------------------------------------------ shared pattern post: centred plate on pattern */
function patternPlate(ctx: CanvasRenderingContext2D, W: number, H: number, v: Values, draw: (x: number, y: number, w: number) => number, plateW = 760) {
  pattern(ctx, pat(v), 0, 0, W, H);
  const x = (W - plateW) / 2;
  // measure height with a dry run
  ctx.save(); ctx.globalAlpha = 0; const hh = draw(x, 0, plateW); ctx.restore();
  const y = Math.round((H - hh) / 2);
  plate(ctx, x, y, plateW, hh);
  draw(x, y, plateW);
}

function stackCentered(ctx: CanvasRenderingContext2D, v: Values, x: number, y: number, w: number, keys: { kicker?: string; headline?: string; body?: string; meta?: string }, opts: { headSize?: number; quote?: boolean } = {}) {
  const cx = x + w / 2, iw = w - 110;
  let yy = y + 80;
  const kick = keys.kicker ? fit(ctx, clean(str(v, keys.kicker)), iw, 1, T.kicker(56), "Kicker") : null;
  if (kick?.lines.length) { text(ctx, kick.lines[0], cx, yy + 20, kick.style, "center"); yy += 80; }
  if (keys.headline) {
    const raw = clean(str(v, keys.headline));
    const st = opts.quote ? { ...T.body(44), color: C.krem, weight: 200 } : T.headline(opts.headSize ?? 66);
    const h = fit(ctx, opts.quote && raw ? `„${raw.replace(/^[„"“]|[”"]$/g, "")}”` : raw, iw, opts.quote ? 6 : 3, st, opts.quote ? "Quote" : "Headline");
    const lh = h.style.size * (opts.quote ? 1.5 : 1.22);
    yy = textBlock(ctx, h.lines, cx, yy + h.style.size, h.style, lh, "center") - lh + 20;
  }
  divider(ctx, div(v), cx, yy + 40, 260); yy += 80;
  if (keys.body) {
    const b = fit(ctx, clean(str(v, keys.body)), iw, 3, T.body(34), "Text");
    if (b.lines.length) { const bl = b.style.size * 1.55; yy = textBlock(ctx, b.lines, cx, yy + b.style.size, b.style, bl, "center") - bl + 10; }
  }
  if (keys.meta) {
    const m = fit(ctx, clean(str(v, keys.meta)), iw, 2, T.meta(26), "Detail line");
    if (m.lines.length) { yy = textBlock(ctx, m.lines, cx, yy + 50, m.style, 42, "center") - 42 + 10; }
  }
  return yy + 70 - y;
}

/* ================================================================== STORIES */
const storyEvent: StudioTemplate = {
  id: "story-event", title: "Event · wine evening", group: "Stories", format: "story", kind: "still", usesPattern: true,
  description: "Photo in the lancet arch, Lukovi behind it, the event below on plain charcoal.",
  fields: [
    { key: "photo", type: "photo", label: "Photo" },
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "vinska srijeda" },
    { key: "headline", type: "text", label: "Title", placeholder: "HEDO & Vinarstvo Prović" },
    { key: "meta", type: "text", label: "Date and time", placeholder: "21. 11. · od 20:00" },
    patternField, dividerField,
    { key: "caption", type: "textarea", label: "Caption (Croatian, then English)", rows: 5 },
  ],
  sample: { photo: photoValue("/brand/photos/wine-wall.jpg"), kicker: "vinska srijeda", headline: "HEDO & Vinarstvo Prović", meta: "21. 11. · od 20:00", pattern: "lukovi", divider: "dijamant", caption: "" },
  draw(ctx, v) {
    const W = 1080, H = 1920, S = SAFE.story;
    ctx.fillStyle = C.ugljen; ctx.fillRect(0, 0, W, H);
    pattern(ctx, pat(v), S.side, S.top, W - S.side * 2, 900);
    const aw = 520, ax = (W - aw) / 2, ay = S.top + 60, ah = 780;
    ctx.fillStyle = C.ugljen; lancetPath(ctx, ax - 22, ay - 22, aw + 44, ah + 22); ctx.fill();
    photoInPath(ctx, ph(v, "photo"), () => lancetPath(ctx, ax, ay, aw, ah), ax, ay, aw, ah);
    ctx.strokeStyle = C.mjed; ctx.lineWidth = 3; lancetPath(ctx, ax - 12, ay - 12, aw + 24, ah + 12); ctx.stroke();
    // plain ground under the pattern band
    ctx.fillStyle = C.ugljen; ctx.fillRect(0, S.top + 900, W, H - S.top - 900);
    let y = S.top + 900 + 110; const cx = W / 2, iw = W - S.side * 2 - 80;
    const k = fit(ctx, clean(str(v, "kicker")), iw, 1, T.kicker(64), "Kicker");
    if (k.lines.length) { text(ctx, k.lines[0], cx, y, k.style, "center"); y += 110; }
    const h = fit(ctx, clean(str(v, "headline")), iw, 2, T.headline(78), "Title");
    y = textBlock(ctx, h.lines, cx, y, h.style, h.style.size * 1.22, "center");
    divider(ctx, div(v), cx, y + 10, 300);
    const m = fit(ctx, clean(str(v, "meta")), iw, 1, T.meta(32), "Date and time");
    if (m.lines.length) text(ctx, m.lines[0], cx, y + 100, m.style, "center");
    if (y + 100 > H - S.bottom) warn("Text reaches into the reply bar area — shorten the title.");
  },
  caption: caption("caption"),
};

const storyDailyMenu: StudioTemplate = {
  id: "story-daily-menu", title: "Daily menu", group: "Stories", format: "story", kind: "still", usesPattern: true,
  description: "Pop-up gostionica: dishes on a framed plate, prices in brass.",
  fields: [
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "danas" },
    { key: "headline", type: "text", label: "Title", placeholder: "Pop-up gostionica" },
    { key: "meta", type: "text", label: "Hours", placeholder: "od 13 do 17 h" },
    { key: "items", type: "items", label: "Dishes", withPrice: true, hint: "Up to 8 dishes fit on the plate." },
    { key: "footer", type: "text", label: "Highlight line (optional)", placeholder: "Svega po malo · 39 €" },
    patternField, dividerField,
    { key: "caption", type: "textarea", label: "Caption — full menu goes here", rows: 6 },
  ],
  sample: {
    kicker: "danas", headline: "Pop-up gostionica", meta: "od 13 do 17 h", footer: "Svega po malo · 39 €", pattern: "romb", divider: "dijamant", caption: "",
    items: [{ name: "Sarma, pire", price: "15,50 €" }, { name: "Pasta fažol", price: "15,50 €" }, { name: "Pileći pohanac", price: "21 €" }, { name: "Pečena teletina", price: "19 €" }, { name: "Gulaš, domaći njoki", price: "21 €" }],
  },
  draw(ctx, v) {
    const W = 1080, H = 1920, S = SAFE.story;
    ctx.fillStyle = C.ugljen; ctx.fillRect(0, 0, W, H);
    pattern(ctx, pat(v), S.side, S.top, W - S.side * 2, H - S.top - S.bottom);
    const list = items(v, "items").filter((i) => clean(i.name)).slice(0, 8);
    if (items(v, "items").filter((i) => clean(i.name)).length > 8) warn("Only 8 dishes fit on the plate — the rest go in the caption.");
    const pw = 820, px = (W - pw) / 2, rowH = 92;
    const ph_ = 130 + 90 + 90 + 60 + list.length * rowH + (clean(str(v, "footer")) ? 130 : 30) + 50;
    const py = Math.max(S.top + 40, Math.round((H - ph_) / 2));
    plate(ctx, px, py, pw, ph_);
    decoFrame(ctx, px + 28, py + 28, pw - 56, ph_ - 56, 30);
    const cx = W / 2; let y = py + 140;
    const k = fit(ctx, clean(str(v, "kicker")), pw - 160, 1, T.kicker(60), "Kicker");
    if (k.lines.length) text(ctx, k.lines[0], cx, y, k.style, "center");
    y += 90;
    const h = fit(ctx, clean(str(v, "headline")), pw - 160, 1, T.headline(64), "Title");
    if (h.lines.length) text(ctx, h.lines[0], cx, y, h.style, "center");
    y += 70;
    const m = clean(str(v, "meta"));
    if (m) text(ctx, m, cx, y, T.meta(28), "center");
    y += 70; divider(ctx, div(v), cx, y - 20, 300); y += 50;
    const lx = px + 100, rx = px + pw - 100;
    for (const it of list) {
      const price = clean(it.price);
      const pwid = price ? measure(ctx, price, T.price(36)) : 0;
      const nameFit = fit(ctx, clean(it.name), rx - lx - pwid - 40, 1, T.body(36), `“${clean(it.name).slice(0, 18)}”`, 0.75);
      text(ctx, nameFit.lines[0] ?? "", lx, y, { ...nameFit.style, color: C.krem }, "left");
      if (price) text(ctx, price, rx, y, T.price(36), "right");
      y += rowH;
    }
    const f = clean(str(v, "footer"));
    if (f) { divider(ctx, div(v), cx, y - 20, 200); text(ctx, f, cx, y + 60, { ...T.meta(30), color: C.mjedSvijetla }, "center"); }
  },
  caption: (v) => [clean(str(v, "caption")) || [clean(str(v, "headline")), ...items(v, "items").map((i) => `${clean(i.name)} — ${clean(i.price)}`)].filter(Boolean).join("\n")].join(""),
};

const storyPrivate: StudioTemplate = {
  id: "story-private-events", title: "Private events", group: "Stories", format: "story", kind: "still",
  description: "Deco frame along the safe zone, occasions with icons, phone and e-mail, room for the link sticker.",
  fields: [
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "posebni trenuci" },
    { key: "headline", type: "text", label: "Title", placeholder: "Naša priča" },
    { key: "body", type: "textarea", label: "Short text", rows: 3 },
    { key: "occasions", type: "textarea", label: "Occasions (one per line)", rows: 5, hint: "Icons are matched automatically: domjenak, krštenje, pričest/krizma, vjenčanje, proslava." },
    { key: "contact", type: "text", label: "Contact line", placeholder: "099 292 0919 · info@zorabila.com" },
    dividerField,
    { key: "caption", type: "textarea", label: "Caption", rows: 4 },
  ],
  sample: {
    kicker: "posebni trenuci", headline: "Naša priča", body: "Pretvorite vaše najvažnije dane u nezaboravan doživljaj uz hranu, vino i ambijent.",
    occasions: "Domjenci\nKrštenja\nPričesti, krizme\nMala vjenčanja\nProslave", contact: "099 292 0919 · info@zorabila.com", divider: "dijamant", caption: "",
  },
  draw(ctx, v) {
    const W = 1080, H = 1920, S = SAFE.story;
    ctx.fillStyle = C.ugljen; ctx.fillRect(0, 0, W, H);
    const fx = S.side + 10, fy = S.top + 10, fw = W - fx * 2, fh = H - S.top - S.bottom - 20;
    decoFrame(ctx, fx, fy, fw, fh, 48);
    const cx = W / 2, iw = fw - 160; let y = fy + 150;
    const k = fit(ctx, clean(str(v, "kicker")), iw, 1, T.kicker(62), "Kicker");
    if (k.lines.length) { text(ctx, k.lines[0], cx, y, k.style, "center"); y += 100; }
    const h = fit(ctx, clean(str(v, "headline")), iw, 2, T.headline(76), "Title");
    y = textBlock(ctx, h.lines, cx, y, h.style, h.style.size * 1.22, "center");
    const b = fit(ctx, clean(str(v, "body")), iw, 4, T.body(34), "Text");
    y = textBlock(ctx, b.lines, cx, y + 30, b.style, b.style.size * 1.6, "center");
    divider(ctx, div(v), cx, y + 10, 300); y += 90;
    const occ = str(v, "occasions").split(/\r?\n/).map(clean).filter(Boolean).slice(0, 6);
    const pick = (s: string): IconName => {
      const l = s.toLowerCase();
      if (l.includes("krst") || l.includes("kršt")) return "krstenje";
      if (l.includes("pričest") || l.includes("krizm") || l.includes("pricest")) return "svijeca";
      if (l.includes("vjenč") || l.includes("vjenc") || l.includes("zaruk")) return "prstenje";
      if (l.includes("proslav") || l.includes("rođend") || l.includes("rodend")) return "torta";
      return "domjenak";
    };
    const lx = fx + 190;
    for (const o of occ) {
      icon(ctx, pick(o), lx - 70, y - 14, 58);
      const f = fit(ctx, o, fw - 330, 1, { ...T.body(38), color: C.krem }, `“${o.slice(0, 18)}”`, 0.8);
      text(ctx, f.lines[0] ?? "", lx, y, f.style, "left");
      y += 92;
    }
    const c = fit(ctx, clean(str(v, "contact")), iw, 1, T.meta(26), "Contact line");
    if (c.lines.length) text(ctx, c.lines[0], cx, y + 50, c.style, "center");
    // reserved space for the link sticker
    const ly = fy + fh - 190;
    if (y + 50 > ly - 20) warn("Too many lines — the text runs into the link sticker space.");
    ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = C.linija; ctx.lineWidth = 2; ctx.strokeRect(cx - 220, ly, 440, 110); ctx.restore();
    text(ctx, "link sticker", cx, ly + 66, { ...T.meta(20), color: C.krem60 }, "center");
  },
  caption: caption("caption"),
};

/* ================================================================== FEED */
const photoFields = (extra: FieldDef[] = []): FieldDef[] => [
  { key: "photo", type: "photo", label: "Photo" },
  { key: "kicker", type: "text", label: "Kicker (script)" },
  { key: "headline", type: "text", label: "Title" },
  { key: "body", type: "textarea", label: "Short text (optional)", rows: 2 },
  ...extra,
  dividerField,
  { key: "caption", type: "textarea", label: "Caption (Croatian, then English)", rows: 5 },
];

const feedDish: StudioTemplate = {
  id: "feed-dish", title: "Dish of the week", group: "Feed", format: "feed", kind: "still",
  description: "Full photo of the dish with a plate holding the name.",
  fields: photoFields(),
  sample: { photo: photoValue("/brand/photos/dish-white.jpg"), kicker: "jelo tjedna", headline: "Hladna buzara", body: "", divider: "dijamant", caption: "" },
  draw: (ctx, v) => feedPhotoPlate(ctx, v, { label: "dish" }),
  caption: caption("caption"),
};
const feedSeason: StudioTemplate = {
  id: "feed-seasonal", title: "Seasonal announcement", group: "Feed", format: "feed", kind: "still",
  description: "New season or new menu, photo-led.",
  fields: photoFields(),
  sample: { photo: photoValue("/brand/photos/parallax-1.jpg"), kicker: "nova sezona", headline: "Proljetni meni", body: "Od petka · from Friday", divider: "dijamant", caption: "" },
  draw: (ctx, v) => feedPhotoPlate(ctx, v, { label: "season" }),
  caption: caption("caption"),
};
const feedWine: StudioTemplate = {
  id: "feed-wine", title: "Wine recommendation", group: "Feed", format: "feed", kind: "still",
  description: "Wine of the week with producer, pairing and price.",
  fields: photoFields([{ key: "price", type: "text", label: "Price (optional)", placeholder: "49 €" }]),
  sample: { photo: photoValue("/brand/photos/wine-wall.jpg"), kicker: "wine of the week", headline: "Pošip Sv. Ivan", body: "Šain Marelić · Čara, Korčula\nuz hobotnicu s bobom", price: "49 €", divider: "dijamant", caption: "" },
  draw: (ctx, v) => feedPhotoPlate(ctx, v, { price: str(v, "price"), label: "wine" }),
  caption: caption("caption"),
};
const feedPromo: StudioTemplate = {
  id: "feed-promotion", title: "Promotion", group: "Feed", format: "feed", kind: "still",
  description: "Tasting menu or offer, price as the visual anchor.",
  fields: photoFields([{ key: "price", type: "text", label: "Price", placeholder: "95 €" }]),
  sample: { photo: photoValue("/brand/photos/dessert-hedo.jpg"), kicker: "chef's choice", headline: "5 sljedova", body: "", price: "95 €", divider: "dijamant", caption: "" },
  draw: (ctx, v) => feedPhotoPlate(ctx, v, { price: str(v, "price"), label: "promo" }),
  caption: caption("caption"),
};
const feedEvent: StudioTemplate = {
  id: "feed-event", title: "Special event", group: "Feed", format: "feed", kind: "still",
  description: "Event with date, photo-led.",
  fields: photoFields(),
  sample: { photo: photoValue("/brand/photos/about-2.jpg"), kicker: "vinska srijeda", headline: "HEDO × Prović", body: "21. 11. · od 20:00", divider: "dijamant", caption: "" },
  draw: (ctx, v) => feedPhotoPlate(ctx, v, { label: "event" }),
  caption: caption("caption"),
};
const feedBts: StudioTemplate = {
  id: "feed-behind-scenes", title: "Behind the scenes", group: "Feed", format: "feed", kind: "still",
  description: "A kitchen moment: photo with a small time-stamp label.",
  fields: [
    { key: "photo", type: "photo", label: "Photo" },
    { key: "meta", type: "text", label: "Label", placeholder: "16:40 · Iza kulisa" },
    { key: "caption", type: "textarea", label: "Caption", rows: 5 },
  ],
  sample: { photo: photoValue("/brand/photos/chef-dane.jpg"), meta: "16:40 · Iza kulisa", caption: "" },
  draw(ctx, v) {
    const W = 1080, H = 1350, E = SAFE.feed.edge;
    photo(ctx, ph(v, "photo"), 0, 0, W, H);
    vignette(ctx, 0, 0, W, H, 0.6, 0.5);
    const m = fit(ctx, clean(str(v, "meta")), W - E * 2 - 80, 1, T.meta(26), "Label");
    if (m.lines.length) {
      const w = measure(ctx, m.lines[0], m.style) + 80;
      plate(ctx, E + 14, H - E - 14 - 86, w, 86, { alpha: 0.92 });
      text(ctx, m.lines[0], E + 14 + 40, H - E - 14 - 33, m.style, "left");
    }
  },
  caption: caption("caption"),
};
const feedQuote: StudioTemplate = {
  id: "feed-chef-quote", title: "Chef quote", group: "Feed", format: "feed", kind: "still", usesPattern: true,
  description: "Pattern post: a quote on a plate. Breaks the photo rhythm.",
  fields: [
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "meet the kitchen" },
    { key: "quote", type: "textarea", label: "Quote", rows: 3 },
    { key: "meta", type: "text", label: "Who said it", placeholder: "— Sandra" },
    patternField, dividerField,
    { key: "caption", type: "textarea", label: "Caption", rows: 4 },
  ],
  sample: { kicker: "meet the kitchen", quote: "Pjena ide zadnja, uvijek za stolom.", meta: "— Sandra", pattern: "lepeza", divider: "dijamant", caption: "" },
  draw: (ctx, v) => patternPlate(ctx, 1080, 1350, v, (x, y, w) => stackCentered(ctx, v, x, y, w, { kicker: "kicker", headline: "quote", meta: "meta" }, { quote: true })),
  caption: caption("caption"),
};
const feedReview: StudioTemplate = {
  id: "feed-review", title: "Guest review", group: "Feed", format: "feed", kind: "still", usesPattern: true,
  description: "Pattern post: a guest's words, credited.",
  fields: [
    { key: "quote", type: "textarea", label: "Review", rows: 3 },
    { key: "meta", type: "text", label: "Source", placeholder: "Guest review · Google" },
    patternField, dividerField,
    { key: "caption", type: "textarea", label: "Caption", rows: 4 },
  ],
  sample: { quote: "Simply perfect.", meta: "Guest review · zorabila.com", pattern: "romb", divider: "dijamant", caption: "" },
  draw: (ctx, v) => patternPlate(ctx, 1080, 1350, v, (x, y, w) => stackCentered(ctx, v, x, y, w, { headline: "quote", meta: "meta" }, { quote: true })),
  caption: caption("caption"),
};
const feedAnnounce: StudioTemplate = {
  id: "feed-announcement", title: "Announcement", group: "Feed", format: "feed", kind: "still", usesPattern: true,
  description: "Pattern post for opening, closing or holiday hours.",
  fields: [
    { key: "headline", type: "textarea", label: "Announcement (Croatian)", rows: 3 },
    { key: "body", type: "text", label: "English line (optional)" },
    patternField, dividerField,
    { key: "caption", type: "textarea", label: "Caption", rows: 4 },
  ],
  sample: { headline: "Od utorka, 3. ožujka, ponovno smo otvoreni", body: "Back from Tuesday 3 March", pattern: "stepenice", divider: "dijamant", caption: "" },
  draw: (ctx, v) => patternPlate(ctx, 1080, 1350, v, (x, y, w) => stackCentered(ctx, v, x, y, w, { headline: "headline", body: "body" }, { headSize: 56 })),
  caption: caption("caption"),
};

/* ================================================================== REEL COVER + HIGHLIGHT */
const reelCover: StudioTemplate = {
  id: "reel-cover", title: "Reel cover", group: "Reels", format: "cover", kind: "still",
  description: "Centred plate that works in the Reel, the 3:4 grid crop and the Reels tab.",
  fields: [
    { key: "photo", type: "photo", label: "Photo (a still from the video)" },
    { key: "kicker", type: "text", label: "Kicker (script)", placeholder: "chef govori" },
    { key: "headline", type: "text", label: "Title", placeholder: "Domaći njoki" },
    { key: "meta", type: "text", label: "Episode / detail", placeholder: "Epizoda 03" },
    dividerField,
  ],
  sample: { photo: photoValue("/brand/photos/chef-dane2.jpg"), kicker: "chef govori", headline: "Domaći njoki", meta: "Epizoda 03", divider: "dijamant" },
  draw(ctx, v) {
    const W = 1080, H = 1920;
    photo(ctx, ph(v, "photo"), 0, 0, W, H);
    ctx.fillStyle = "rgba(18,18,18,0.25)"; ctx.fillRect(0, 0, W, H);
    const pw = 680, px = (W - pw) / 2;
    const draw = (y: number) => stackCentered(ctx, v, px, y, pw, { kicker: "kicker", headline: "headline", meta: "meta" }, { headSize: 64 });
    ctx.save(); ctx.globalAlpha = 0; const hh = draw(0); ctx.restore();
    const py = Math.round(960 - hh / 2);
    plate(ctx, px, py, pw, hh, { alpha: 0.95 });
    draw(py);
  },
};

const highlight: StudioTemplate = {
  id: "highlight-cover", title: "Highlight cover", group: "Highlights", format: "highlight", kind: "still",
  description: "One brass icon in a thin ring on charcoal.",
  fields: [iconField],
  sample: { icon: "vino" },
  draw(ctx, v) {
    ctx.fillStyle = C.ugljen; ctx.fillRect(0, 0, 1080, 1920);
    ring(ctx, 540, 960, 300);
    icon(ctx, (str(v, "icon") || "vino") as IconName, 540, 960, 300);
  },
};

export const STILL_TEMPLATES: StudioTemplate[] = [
  storyEvent, storyDailyMenu, storyPrivate, reelCover,
  feedDish, feedSeason, feedWine, feedQuote, feedBts, feedReview, feedEvent, feedAnnounce, feedPromo, highlight,
];
