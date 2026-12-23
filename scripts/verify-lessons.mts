// Runs every example of the chosen lessons on the real code runner and checks that the output shown in the lesson is what the program really prints.
//   node --env-file=.env.local --import tsx scripts/verify-lessons.mts --track python --module python-control
//   node --env-file=.env.local --import tsx scripts/verify-lessons.mts --track c --lessons if-switch,loops
// Examples without a shown `output` are skipped. The exit code is 1 if any example does not match.
import { findTrack } from "@/lib/languages";
import { allLessons } from "@/lib/languages/types";
import { runCode } from "@/lib/code-execution/wandbox";
import type { RunnableLanguage } from "@/lib/practice/practice";

const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const track = findTrack(arg("track") ?? "");
if (!track) { console.error("pass --track <key>"); process.exit(2); }
const mod = arg("module");
const only = arg("lessons")?.split(",");
const lessons = (mod ? track.modules.filter((m) => m.key === mod).flatMap((m) => m.lessons) : allLessons(track)).filter((l) => !only || only.includes(l.key));
let ran = 0, skipped = 0, bad = 0;
for (const l of lessons) for (const s of l.lesson.sections) {
  const ex = s.example;
  if (!ex?.code) continue;
  if (ex.output === undefined) { skipped++; continue; }
  ran++;
  let r = await runCode(track.runnerLanguage as RunnableLanguage, ex.code, ex.input ?? "").catch((e: Error) => ({ stdout: "", stderr: e.message, compileError: "runner error" }));
  if (r.compileError === "runner error" && /429/.test(r.stderr ?? "")) { await new Promise((ok) => setTimeout(ok, 4000)); r = await runCode(track.runnerLanguage as RunnableLanguage, ex.code, ex.input ?? ""); }
  if (r.compileError || r.stdout !== ex.output) { bad++; console.log(`MISMATCH ${track.key}/${l.key} "${ex.title}"\n  shown: ${JSON.stringify(ex.output)}\n  real:  ${JSON.stringify(r.stdout)} ${r.compileError || r.stderr || ""}`); }
}
console.log({ lessons: lessons.length, examplesRun: ran, withoutOutput: skipped, mismatches: bad });
process.exit(bad ? 1 : 0);
