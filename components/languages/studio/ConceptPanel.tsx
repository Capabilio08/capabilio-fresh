"use client";

import clsx from "clsx";
import { AlertTriangle, ArrowUp, ChevronDown, Clock3, ListOrdered, Info, Lightbulb, Target, Terminal } from "lucide-react";
import type { PublicLesson } from "@/lib/languages/lesson-check";
import type { Analogy } from "@/lib/languages/analogies";
import type { LessonNote, LessonTable } from "@/lib/languages/types";

export interface StudioExample { title: string; code: string; explanation: string; language: string | null; guessable: boolean }

/** The everyday analogy: one familiar thing, what matches what, and where it stops being true. */
function AnalogyCard({ a }: { a: Analogy }) {
  return (
    <section aria-labelledby="analogy-h" className="rounded-2xl border border-[var(--m-rule)] bg-[var(--m-ground)]/60 p-4 sm:p-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 id="analogy-h" className="flex items-center gap-2 font-lp-display text-[19px] font-bold text-[var(--m-ink)]"><span aria-hidden className="text-[22px]">{a.icon}</span>Everyday analogy: {a.title}</h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--m-ink)]">{a.text}</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--m-muted)]"><span className="font-bold text-[var(--m-ink)]">Where it stops being true: </span>{a.differs}</p>
        </div>
        <table className="w-full self-start overflow-hidden rounded-xl border border-[var(--m-rule)] bg-white text-left text-[13.5px]">
          <caption className="sr-only">What matches what</caption>
          <thead><tr className="bg-[var(--m-ground)] text-[11.5px] uppercase tracking-wide text-[var(--m-muted)]"><th scope="col" className="px-3 py-1.5">In daily life</th><th scope="col" className="px-3 py-1.5">In code</th></tr></thead>
          <tbody>{a.pairs.map(([everyday, code]) => <tr key={everyday} className="border-t border-[var(--m-rule)]"><td className="px-3 py-2 text-[var(--m-ink)]">{everyday}</td><td className="px-3 py-2 font-bold text-[var(--m-ink)]">{code}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

const NOTE_STYLE = {
  note: { Icon: Info, label: "Note", box: "border-[#2f6fb3] bg-[#eaf2fb]", head: "text-[#1d4f86]" },
  tip: { Icon: Lightbulb, label: "Tip", box: "border-[#17784a] bg-[#e8f5ee]", head: "text-[#0f5132]" },
  warning: { Icon: AlertTriangle, label: "Be careful", box: "border-[#b4690e] bg-[#fdf3e3]", head: "text-[#7a4608]" },
} as const;

/** A note, a tip or a warning, set apart from the text so a student who skims still sees it. */
function Note({ n }: { n: LessonNote }) {
  const s = NOTE_STYLE[n.kind];
  return (
    <aside className={clsx("rounded-xl border-l-4 p-3.5", s.box)}>
      <p className={clsx("flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide", s.head)}><s.Icon size={15} aria-hidden />{s.label}</p>
      <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--m-ink)]">{n.text}</p>
    </aside>
  );
}

/** A reference table. It scrolls sideways on a narrow screen instead of squeezing the words. */
function DataTable({ t }: { t: LessonTable }) {
  return (
    <div className="ss-scroll overflow-x-auto rounded-xl border border-[var(--m-rule)]">
      <table className="w-full min-w-[420px] text-left text-[14px]">
        {t.caption && <caption className="bg-[var(--m-ground)] px-3 py-2 text-left text-[13px] font-bold text-[var(--m-ink)]">{t.caption}</caption>}
        <thead><tr className="bg-[var(--m-ink)] text-[12.5px] uppercase tracking-wide text-white">{t.headers.map((h) => <th key={h} scope="col" className="px-3 py-2 font-bold">{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((row, ri) => (
          <tr key={ri} className={clsx("border-t border-[var(--m-rule)]", ri % 2 === 1 && "bg-[var(--m-ground)]/50")}>
            {row.map((cell, ci) => ci === 0
              ? <th key={ci} scope="row" className="px-3 py-2 align-top font-bold text-[var(--m-ink)]">{cell}</th>
              : <td key={ci} className="px-3 py-2 align-top leading-relaxed text-[var(--m-ink)]">{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

/** The general form of something, or a command to type. */
function SyntaxBox({ label, code }: { label?: string; code: string }) {
  return (
    <div className="rounded-xl border border-[var(--m-rule)] bg-[var(--m-ground)]/70">
      <p className="px-3.5 pt-2.5 text-[12px] font-bold uppercase tracking-wide text-[var(--m-muted)]">{label ?? "Syntax"}</p>
      <pre className="ss-scroll overflow-x-auto px-3.5 pb-3 pt-1 font-lp-mono text-[13.5px] leading-relaxed text-[var(--m-ink)]"><code>{code}</code></pre>
    </div>
  );
}

/** A worked example: the code, what it prints (hidden until asked for, so the guess is still a guess), and a few words on what happens. */
function ExampleCard({ title, code, input, output, explanation, guessable, onGuess }: { title: string; code: string; input?: string; output?: string; explanation: string; guessable: boolean; onGuess: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--m-rule)]">
      <p className="bg-[var(--m-ground)] px-4 py-2 text-[13.5px] font-bold text-[var(--m-ink)]">Example: {title}</p>
      <pre className="ss-scroll overflow-x-auto bg-[var(--m-ink)] p-4 font-lp-mono text-[13px] leading-relaxed text-white"><code>{code}</code></pre>
      {output !== undefined && (
        <details className="border-t border-white/10 bg-[#101a2b] text-white">
          <summary className="flex cursor-pointer items-center gap-2 px-4 py-2 text-[13px] font-bold"><Terminal size={14} aria-hidden />Show output</summary>
          {input !== undefined && <p className="px-4 pb-1 font-lp-mono text-[12.5px] text-white/70">Input: {input.trim()}</p>}
          <pre className="ss-scroll overflow-x-auto px-4 pb-3 font-lp-mono text-[13px] leading-relaxed text-[#9ee6b8]" aria-label="Output"><code>{output}</code></pre>
        </details>
      )}
      <div className="p-4">
        <p className="text-[14.5px] leading-relaxed text-[var(--m-ink)]"><span className="font-bold">How it works: </span>{explanation}</p>
        {guessable && <button type="button" onClick={onGuess} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[var(--m-ink)] px-4 py-2 text-[14px] font-bold text-white"><Target size={15} aria-hidden />Guess the output</button>}
      </div>
    </div>
  );
}

/**
 * The left half of a lesson, laid out like a reference page: a short introduction, then one block per topic. A topic reads top to bottom with nothing hidden:
 * the explanation, bullets, a table, a syntax box, a worked example with its output, and a note. The recap and the common mistakes close the page.
 */
export function ConceptPanel({ title, minutes, lesson, analogy, examples, onPick, onPredict }: {
  title: string; minutes: number; lesson: PublicLesson; analogy: Analogy | null; examples: StudioExample[]; at: number; onPick: (i: number) => void; onPredict: () => void;
}) {
  const exampleOf = (si: number) => lesson.sections.slice(0, si).filter((s) => s.example?.code).length;
  return (
    <div className="flex min-w-0 flex-col gap-6 rounded-3xl border border-[var(--m-rule)] bg-white p-5 sm:p-7">
      <header id="lesson-start" className="scroll-mt-44">
        <h1 className="text-balance font-lp-display text-[30px] font-bold leading-[1.06] tracking-tight text-[var(--m-ink)] sm:text-[38px]">{title}</h1>
        <p className="mt-3 flex items-center gap-2 text-[13px] font-bold text-[var(--m-muted)]"><Clock3 size={15} aria-hidden />{minutes} min <span aria-hidden>·</span> {lesson.sections.length} topics</p>
        <p className="mt-3 max-w-[66ch] border-l-4 border-[var(--m-accent)] pl-3.5 text-[16.5px] leading-relaxed text-[var(--m-ink)]">{lesson.summary}</p>
      </header>

      <details className="group rounded-2xl border border-[var(--m-rule)] bg-[var(--m-ground)] text-[var(--m-ink)]">
        <summary className="flex min-h-12 cursor-pointer items-center gap-3 px-4 font-bold">
          <ListOrdered size={18} aria-hidden />In this lesson
          <ChevronDown size={18} aria-hidden className="ml-auto group-open:rotate-180" />
        </summary>
        <nav aria-label="Lesson topics" className="px-4 pb-3">
          {lesson.sections.map((section, index) => (
            <a key={index} href={`#cp-${index}`} className="flex min-h-11 items-center gap-3 border-t border-[var(--m-rule)] py-2 text-sm font-semibold hover:underline">
              <span className="font-lp-mono text-[var(--m-accent-ink)]">{String(index + 1).padStart(2, "0")}</span>
              {section.heading}
            </a>
          ))}
          <a className="flex min-h-11 items-center gap-3 border-t border-[var(--m-rule)] text-sm font-semibold hover:underline" href="#keys-h"><Lightbulb size={17} aria-hidden />Key points</a>
        </nav>
      </details>

      {analogy && <AnalogyCard a={analogy} />}

      <div className="flex flex-col gap-7">
        {lesson.sections.map((s, i) => {
          const ex = s.example?.code ? s.example : null;
          const exIndex = exampleOf(i);
          return (
            <section key={i} aria-labelledby={`cp-${i}`} className="flex flex-col gap-3">
              <h2 id={`cp-${i}`} tabIndex={-1} className="flex scroll-mt-44 items-baseline gap-3 border-b-2 border-[var(--m-rule)] pb-1.5 font-lp-display text-[24px] font-bold leading-snug text-[var(--m-ink)]"><span aria-hidden className="font-lp-mono text-sm text-[var(--m-accent-ink)]">{String(i + 1).padStart(2, "0")}</span>{s.heading}</h2>
              {s.paragraphs.map((p, pi) => <p key={pi} className="max-w-[70ch] text-[16px] leading-relaxed text-[var(--m-ink)]">{p}</p>)}
              {s.bullets && s.bullets.length > 0 && <ul className="flex max-w-[70ch] list-disc flex-col gap-1.5 pl-6 text-[16px] leading-relaxed text-[var(--m-ink)] marker:text-[var(--m-accent-ink)]">{s.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul>}
              {s.table && <DataTable t={s.table} />}
              {s.syntax && <SyntaxBox label={s.syntax.label} code={s.syntax.code} />}
              {ex && <ExampleCard title={ex.title} code={ex.code!} input={ex.input} output={ex.output} explanation={ex.explanation} guessable={examples[exIndex]?.guessable ?? false} onGuess={() => { onPick(exIndex); onPredict(); }} />}
              {s.note && <Note n={s.note} />}
            </section>
          );
        })}
      </div>

      <section aria-labelledby="keys-h" className="rounded-2xl bg-[var(--m-ink)] p-5 text-white">
        <h2 id="keys-h" tabIndex={-1} className="flex scroll-mt-44 items-center gap-2 font-lp-display text-[20px] font-bold"><Lightbulb size={18} aria-hidden className="text-[var(--m-accent)]" />Key points</h2>
        <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed marker:text-[var(--m-accent)]">{lesson.takeaways.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </section>
      {lesson.mistakes.length > 0 && (
        <section aria-labelledby="mistakes-h" className="rounded-2xl border-l-4 border-[#b4690e] bg-[#fdf3e3] p-5">
          <h2 id="mistakes-h" className="flex items-center gap-2 font-lp-display text-[20px] font-bold text-[#7a4608]"><AlertTriangle size={18} aria-hidden />Common mistakes</h2>
          <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-[var(--m-ink)]">{lesson.mistakes.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </section>
      )}
      <a href="#lesson-start" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[var(--m-accent-ink)] hover:underline"><ArrowUp size={16} aria-hidden />Back to lesson title</a>
    </div>
  );
}
