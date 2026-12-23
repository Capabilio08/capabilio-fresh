// Fills in the shown output of lesson examples from the real code runner, so nobody has to type an output by hand and get it wrong.
// Write an example with  output: "@"  and run:
//   node --env-file=.env.local --import tsx scripts/fill-outputs.mts --track python --file lib/languages/python/m4-text.ts
// Every  output: "@"  in the file is replaced, in order, by what its program prints (the stated `input`, if any, is sent as stdin). The script prints each
// result so you can check that it says what the lesson's explanation says. A program that fails to run leaves its "@" in place and is reported.
import { readFileSync, writeFileSync } from "node:fs";
import { findTrack } from "@/lib/languages";
import { allLessons } from "@/lib/languages/types";
import { runCode } from "@/lib/code-execution/wandbox";
import type { RunnableLanguage } from "@/lib/practice/practice";

const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const track = findTrack(arg("track") ?? "");
const file = arg("file");
if (!track || !file) { console.error("pass --track <key> --file <path>"); process.exit(2); }
const todo = allLessons(track).flatMap((l) => l.lesson.sections.flatMap((s) => (s.example?.code && s.example.output === "@" ? [{ lesson: l.key, ex: s.example }] : [])));
let text = readFileSync(file, "utf8");
const crlf = text.includes("\r\n");
text = text.replace(/\r\n/g, "\n");
let failed = 0;
let pos = 0; // a placeholder whose program failed stays in the file; later ones are matched after it
for (const { lesson, ex } of todo) {
  let r = await runCode(track.runnerLanguage as RunnableLanguage, ex.code!, ex.input ?? "").catch((e: Error) => ({ stdout: "", stderr: e.message, compileError: "runner error" }));
  if (r.compileError === "runner error" && /429/.test(r.stderr ?? "")) { await new Promise((ok) => setTimeout(ok, 4000)); r = await runCode(track.runnerLanguage as RunnableLanguage, ex.code!, ex.input ?? ""); }
  if (r.compileError || (r.stderr && !r.stdout)) { failed++; console.log(`FAILED ${lesson} "${ex.title}": ${r.compileError || r.stderr}`); const skip = text.indexOf('output: "@"', pos); if (skip >= 0) pos = skip + 'output: "@"'.length; continue; }
  const at = text.indexOf('output: "@"', pos);
  if (at < 0) { console.log("ran out of placeholders"); break; }
  const out = `output: ${JSON.stringify(r.stdout)}`;
  text = text.slice(0, at) + out + text.slice(at + 'output: "@"'.length);
  pos = at + out.length;
  console.log(`${lesson} / ${ex.title}\n  -> ${JSON.stringify(r.stdout)}${r.stderr ? "  [stderr: " + r.stderr.slice(0, 80) + "]" : ""}`);
}
writeFileSync(file, crlf ? text.replace(/\n/g, "\r\n") : text);
console.log({ filled: todo.length - failed, failed });
process.exit(failed ? 1 : 0);
