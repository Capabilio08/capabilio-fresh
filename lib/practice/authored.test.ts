import { describe, expect, it } from "vitest";
import { findTrack } from "@/lib/languages";
import { allLessons } from "@/lib/languages/types";
import { runCode } from "@/lib/code-execution/wandbox";
import { AUTHORED } from "./authored";
import { GeneratedExercises, type RunnableLanguage } from "./practice";
import { verifyExercise } from "./verify";

describe("hand-written exercises", () => {
  it("are valid exercises for lessons that exist", () => {
    for (const [key, exercises] of Object.entries(AUTHORED)) {
      const [, trackKey, lessonKey] = key.split(":");
      const track = findTrack(trackKey);
      expect(track && allLessons(track).some((l) => l.key === lessonKey), key).toBe(true);
      expect(GeneratedExercises.safeParse({ exercises }).success, key).toBe(true);
      expect(new Set(exercises.map((e) => e.title)).size, `${key}: titles are unique`).toBe(exercises.length);
    }
  });

  // LIVE_RUNNER=1 npx vitest run lib/practice/authored.test.ts : each solution passes every test and no starter already solves it, on the real runner
  it.skipIf(!process.env.LIVE_RUNNER).each(Object.entries(AUTHORED).flatMap(([key, list]) => list.map((e) => [key, e] as const)))("%s: %o verifies", async (key, ex) => {
    const track = findTrack(key.split(":")[1])!;
    const v = await verifyExercise(ex, track.runnerLanguage as RunnableLanguage, (l, c, s) => runCode(l, c, s));
    expect(v).toEqual({ ok: true });
  }, 60_000);
});
