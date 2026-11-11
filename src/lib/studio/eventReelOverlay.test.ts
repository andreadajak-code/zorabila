import { describe, it, expect } from "vitest";
import { buildLayout, defaultTiming } from "./eventReelOverlay";

describe("buildLayout", () => {
  it("uses the first line as headline and the rest as details, stripping emojis but not rewording", () => {
    const l = buildLayout("Večeras u Zori Biloj!\n🍽️ 5 slijedova autorske kuhinje\n🍷 5 čaša vrhunskih vina Markus", "🕗 Početak u 20:00");
    expect(l.headline).toBe("Večeras u Zori Biloj!");
    expect(l.details).toEqual(["5 slijedova autorske kuhinje", "5 čaša vrhunskih vina Markus"]);
    expect(l.timeLabel).toBe("Početak u");
    expect(l.timeValue).toBe("20:00");
  });

  it("keeps a time text without a clock value as a label", () => {
    const l = buildLayout("Live jazz", "Od zalaska sunca");
    expect(l.details).toEqual([]);
    expect(l.timeValue).toBeNull();
    expect(l.timeLabel).toBe("Od zalaska sunca");
  });

  it("orders the three segments one after another inside the video", () => {
    const t = defaultTiming(20, buildLayout("a\nb", "19:30"));
    expect(t.a[1]).toBeLessThan(t.b[0]);
    expect(t.b[1]).toBeLessThan(t.c[0]);
    expect(t.c[1]).toBeLessThanOrEqual(20);
  });
});
