import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";
import clsx from "clsx";
import type { StudentPhase } from "@/lib/student/phase";
import type { SectionScore } from "@/lib/dashboard/data";
import type { SectionBar } from "@/lib/assess/scoring";
import { CommonProgress } from "@/components/assess/result/CommonProgress";

type StepState = "done" | "now" | "locked";
interface Step { title: string; body: string; state: StepState; href?: string; note?: string }

/** What is open, what is next and when the rest unlocks, for a student who has not chosen a role. Nothing here is a score or a made-up recommendation. */
function stepsFor(phase: Exclude<StudentPhase, "role">, hasResults: boolean): Step[] {
  const choose = phase === "choose";
  return [
    { title: "Common assessment", body: hasResults ? "View your scores by section ↓" : "Your scores are currently unavailable.", state: "done", href: hasResults ? "#common-assessment-results" : undefined },
    { title: "Explore and choose your role", href: "/explore", body: choose ? "Compare roles and select one to build your learning plan." : "Compare the skills each role needs and choose when you’re ready. You can change your role later.", state: "now" },
    { title: "Common challenges", href: "/arena/challenges", body: "Short practice tasks that build your Skill Passport.", state: phase === "discover" ? "locked" : "now", note: phase === "discover" ? "Opens in 2nd year" : undefined },
    { title: "Role challenges, courses and roadmap", body: "Get a learning plan tailored to your chosen role.", state: "locked", note: "Opens when you choose a role" },
    { title: "AI Interview and Launchpad", body: "Mock interviews and job matching.", state: "locked", note: "Opens in final year" },
  ];
}

const explore = {
  title: "Already know which career role suits you?",
  body: <>Select your role at any time. If you’re unsure, continue exploring, <Link href="/skillstudio/courses" className="font-semibold text-[var(--m-accent-ink)] underline underline-offset-4">learn programming languages of your choice</Link> and <Link href="/skillstudio/crt" className="font-semibold text-[var(--m-accent-ink)] underline underline-offset-4">practise CRT</Link>.</>,
};

const HEAD = {
  discover: explore,
  practice: explore,
  choose: { title: "Time to choose your role", body: "From 3rd year your plan, challenges and roadmap are built around a role. Pick one now. You can change it later." },
};

type Phase = Exclude<StudentPhase, "role">;

export function DashboardPath({ phase, general, legacy }: {
  phase: Phase;
  general?: SectionBar[] | null;
  legacy: SectionScore[];
}) {
  const bars = Array.isArray(general)
    ? general.filter(b => b?.label && Number.isFinite(b.score))
    : [];
  const scores = general == null
    ? legacy.filter(s => s.section !== "career_interests").map(s => ({ ...s, score: s.percentage }))
    : bars;
  return (
    <>
      <YourPathCard phase={phase} hasResults={scores.length > 0} />
      {scores.length > 0 && (
        <div id="common-assessment-results" tabIndex={-1} className="scroll-mt-40">
          <CommonProgress bars={scores} />
        </div>
      )}
    </>
  );
}

function YourPathCard({ phase, hasResults }: { phase: Phase; hasResults: boolean }) {
  const head = HEAD[phase];
  return (
    <section aria-labelledby="path-h" className="rounded-2xl border border-[var(--m-rule)] bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-[72ch]">
          <h2 id="path-h" className="font-lp-display text-[24px] leading-tight tracking-tight font-bold text-[var(--m-ink)]">{head.title}</h2>
          <p className="mt-2 font-lp-body text-[15px] leading-relaxed text-app-muted">{head.body}</p>
          {phase !== "choose" && <p className="mt-3 text-sm font-bold text-[var(--m-ink)]">Optional in 1st and 2nd year · Required from 3rd year</p>}
        </div>
      </div>
      <ol className="mt-6 grid gap-3 border-t border-[var(--m-rule)] pt-5 sm:grid-cols-2 sm:max-xl:[&>li:last-child]:col-span-2 xl:grid-cols-6 xl:[&>li:nth-child(-n+3)]:col-span-2 xl:[&>li:nth-last-child(-n+2)]:col-span-3">
        {stepsFor(phase, hasResults).map((s) => (
          <li key={s.title} className={clsx("relative flex gap-3 rounded-xl border p-4", s.state === "now" ? "border-[var(--m-accent)] bg-[var(--m-accent-soft)] hover:border-[var(--m-accent-ink)] hover:shadow-sm" : s.state === "done" ? "border-[#bcded0] bg-[#f1faf6]" : "border-[var(--m-rule)] bg-[var(--m-ground)]")}>
            <span className={clsx("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full", s.state === "done" ? "bg-[#10734e] text-white" : s.state === "now" ? "bg-[var(--m-accent-ink)] text-white" : "bg-white text-[var(--m-muted)]")}>
              {s.state === "done" ? <Check size={14} aria-hidden /> : s.state === "locked" ? <Lock size={12} aria-hidden /> : <ArrowRight size={13} aria-hidden />}
            </span>
            <span className="min-w-0">
              <span className="sr-only">{s.state === "done" ? "Completed" : s.state === "now" ? "Available" : "Locked"}. </span>
              <span className="block font-lp-body text-[14px] font-bold text-[var(--m-ink)]">
                {s.href?.startsWith("#") ? (
                  <a href={s.href} className="after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-2">{s.title}</a>
                ) : s.state === "now" && s.href ? (
                  <Link href={s.href} className="after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-2 focus-visible:after:ring-current">{s.title}</Link>
                ) : s.title}
              </span>
              <span className="block font-lp-body mt-1 text-[13.5px] leading-snug text-app-muted">{s.body}</span>
              {s.note && <span className="mt-2 block font-lp-body text-[12px] font-bold text-[var(--m-muted)]">{s.note}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
