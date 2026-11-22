import { describe, it, expect } from "vitest";
import { parseSubtitles } from "./videos";
import { SAFE } from "../brandKit";

describe("parseSubtitles", () => {
  it("reads start–end times and keeps the words unchanged", () => {
    expect(parseSubtitles("0:01-0:04 Svaki tjedan nešto novo\n4.5–9 s tržnice na tanjur.")).toEqual([
      { start: 1, end: 4, text: "Svaki tjedan nešto novo" },
      { start: 4.5, end: 9, text: "s tržnice na tanjur." },
    ]);
  });
  it("ignores lines without valid times", () => {
    expect(parseSubtitles("no time here\n5-2 backwards")).toEqual([]);
  });
});

describe("brand safe zones", () => {
  it("match the brand book for Reels", () => {
    expect(SAFE.reel).toMatchObject({ top: 270, bottom: 672, side: 65, rightRail: 230 });
    expect(SAFE.story).toMatchObject({ top: 250, bottom: 340, side: 65 });
    expect(SAFE.feed.edge).toBe(76);
  });
});
