import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { z } from "zod";
import { cTrack } from "./c";
import { TRACKS } from "./index";
import { allLessons } from "./types";

// The extra parts of a lesson section (bullets, table, syntax box, note, example output) are plain text with limits, so a page stays readable.
const Extras = z.object({
  bullets: z.array(z.string().min(3).max(220)).min(2).max(10).optional(),
  table: z.object({ caption: z.string().max(100).optional(), headers: z.array(z.string().min(1).max(40)).min(2).max(5), rows: z.array(z.array(z.string().max(220))).min(1).max(12) }).optional(),
  syntax: z.object({ label: z.string().max(60).optional(), code: z.string().min(3).max(400) }).optional(),
  note: z.object({ kind: z.enum(["note", "tip", "warning"]), text: z.string().min(10).max(420) }).optional(),
});

const hasGcc = spawnSync("gcc", ["--version"]).status === 0;
const dir = mkdtempSync(path.join(tmpdir(), "rich-"));

describe.each(TRACKS.flatMap(track => allLessons(track).map(l => [track.key + "/" + l.key, l] as const)))("lesson %s", (_key, l) => {
  it("includes a code example and keeps syntax together", () => {
    expect(l.lesson.sections.some(s => s.example?.code?.trim())).toBe(true);
    for (const s of l.lesson.sections) {
      for (const line of [...s.paragraphs, ...(s.bullets ?? [])]) {
        expect(line, s.heading).not.toMatch(/^(?:JOIN|UPDATE|SET|INSERT|SEARCH|Use INSERT|You write typename)\s*\.\.\.$/);
      }
    }
  });
  it("has well-formed extras, and every table row is as wide as its header", () => {
    for (const s of l.lesson.sections) {
      expect(Extras.safeParse(s).success, `${s.heading}: ${JSON.stringify(Extras.safeParse(s).error?.issues.slice(0, 2))}`).toBe(true);
      for (const row of s.table?.rows ?? []) expect(row.length, `${s.heading}: a row of the table`).toBe(s.table!.headers.length);
    }
  });

});

describe.each(allLessons(cTrack).map((l) => [l.key, l] as const))("C lesson %s", (_key, l) => {
  // an example's shown output is what the program really prints (run here when gcc is installed; the runner script checks the same on a machine without it)
  it.skipIf(!hasGcc)("shows the real output of every example", () => {
    l.lesson.sections.forEach((s, i) => {
      if (!s.example?.code || s.example.output === undefined) return;
      const src = path.join(dir, `${l.key}-${i}.c`);
      const bin = path.join(dir, `${l.key}-${i}`);
      writeFileSync(src, s.example.code);
      expect(spawnSync("gcc", ["-std=c11", "-o", bin, src]).status, `${l.key} section ${i} compiles`).toBe(0);
      const run = spawnSync(bin, [], { input: s.example.input ?? "", encoding: "utf8", timeout: 30000 });
      expect(run.stdout, `${l.key}: ${s.example.title}`).toBe(s.example.output);
    });
  });
});
