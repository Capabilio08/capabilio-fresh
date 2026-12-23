import { describe, expect, it } from "vitest";
import { TRACKS } from "@/lib/languages";
import { TRACK_TITLES } from "./track-titles";

describe("TRACK_TITLES", () => {
  it("matches the track registry's keys and titles, in order", () => {
    expect(TRACK_TITLES).toEqual(TRACKS.map((t) => ({ key: t.key, title: t.title })));
  });
});
