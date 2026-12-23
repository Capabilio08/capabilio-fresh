"use client";

import Link from "next/link";
import { Compass, TriangleAlert } from "lucide-react";
import type { AssessmentResult } from "@/lib/assess/types";
import { TRACK_TITLES } from "@/lib/languages/track-titles";

/** Readiness at or above this counts as "you have some idea of this role"; below it, the role does not look like a fit yet. */
const FIT_THRESHOLD = 60;

/**
 * Shown only for a 1st/2nd year's confident "change role" check (see ResultPopup's roleFitCheck prop): a plain reading of the same
 * result the career ELO card already shows, in terms of "is this role right for you yet", since that is the question the student
 * actually asked by confirming they were sure about the role, not just picking it.
 */
export function RoleFitCheck({ result }: { result: AssessmentResult }) {
  const readiness = result.readiness;
  if (readiness === null) return null;
  const fits = readiness >= FIT_THRESHOLD;
  const logic = result.general?.find((b) => b.section === "logical_reasoning");
  const gaps = result.focusAreas.slice(0, 3);

  return (
    <section className="a-glass-soft rounded-3xl p-5" aria-labelledby="fit-title">
      <h2 id="fit-title" className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-[var(--m-muted)]">
        {fits ? <Compass className="h-3.5 w-3.5" aria-hidden /> : <TriangleAlert className="h-3.5 w-3.5" aria-hidden />} Is {result.career?.name} right for you yet?
      </h2>
      <p className="mt-2 text-[14.5px] font-bold text-[var(--m-ink)]">
        Role fit score: <span className="tabular-nums">{readiness}</span>/100
      </p>

      {fits ? (
        <p className="mt-2 text-[14px] leading-relaxed text-[var(--m-ink)]/85">
          You have some idea of {result.career?.name} already. Keep learning the skills this role needs, alongside a programming language, to build on it from here.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--m-ink)]/85">
            Based on this, {result.career?.name} does not look like a strong fit yet. That is normal this early, and it is useful to know now rather than later.
          </p>
          {gaps.length > 0 && (
            <div className="mt-3">
              <p className="text-[13px] font-bold text-[var(--m-ink)]">Where you are lagging</p>
              <ul className="mt-1.5 space-y-1 text-[13.5px] text-[var(--m-ink)]/85">
                {gaps.map((g) => (
                  <li key={g.skillId} className="flex justify-between gap-3">
                    <span>{g.name}</span>
                    <span className="tabular-nums text-[var(--m-muted)]">{g.score === null ? "not measured" : `${g.score}/100`}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {logic && logic.score !== null && (
            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--m-ink)]/85">
              Your logical and analytical reasoning score from your first assessment was <strong className="text-[var(--m-ink)]">{logic.score}/100</strong>. Writing small programs is one of the fastest ways to strengthen this kind of thinking.
            </p>
          )}
          <p className="mt-3 text-[13.5px] font-bold text-[var(--m-ink)]">Pick a language to start with, and build small programs as you learn it:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {TRACK_TITLES.map((t) => (
              <li key={t.key}>
                <Link href={`/skillstudio/courses/${t.key}`} className="inline-flex min-h-9 items-center rounded-full border border-[var(--m-rule)] bg-white px-3.5 text-[13px] font-bold text-[var(--m-ink)] transition-colors hover:bg-[var(--m-ground)]">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
