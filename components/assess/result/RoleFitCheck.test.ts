import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { AssessmentResult } from "@/lib/assess/types";
import { RoleFitCheck } from "./RoleFitCheck";

const base: AssessmentResult = {
  layer: "CAREER",
  completedAt: new Date().toISOString(),
  career: { id: "c1", key: "data-engineer-sql", name: "Data Engineer" },
  elo: { startingElo: 1000, newElo: 1020, correct: 10, incorrect: 5, answered: 15, gained: 30, lost: 10, net: 20 },
  readiness: 72,
  coverage: 80,
  skills: [],
  strongest: [],
  focusAreas: [
    { skillId: "s1", key: "sql", name: "SQL", category: null, importance: "CRITICAL", targetLevel: 70, weight: 1, score: 40, confidence: "LOW", evidenceCount: 1, proof: 0 },
    { skillId: "s2", key: "etl", name: "ETL pipelines", category: null, importance: "HIGH", targetLevel: 70, weight: 1, score: null, confidence: "INSUFFICIENT", evidenceCount: 0, proof: 0 },
  ],
  notYetMeasured: [],
  nextBestAction: null,
  general: [{ section: "logical_reasoning", label: "Logical & Analytical Reasoning", score: 55, confidence: "MEDIUM", correct: 5, total: 10 }],
};

describe("RoleFitCheck", () => {
  it("at or above the threshold, encourages continuing and names no language picker", () => {
    const html = renderToStaticMarkup(createElement(RoleFitCheck, { result: { ...base, readiness: 72 } }));
    expect(html).toContain("Is Data Engineer right for you yet?");
    expect(html).toContain("72");
    expect(html).toContain("some idea of Data Engineer already");
    expect(html).not.toContain("Where you are lagging");
    expect(html).not.toContain("/skillstudio/courses/");
  });

  it("below the threshold, shows the gaps, the logical reasoning score and a language to pick", () => {
    const html = renderToStaticMarkup(createElement(RoleFitCheck, { result: { ...base, readiness: 45 } }));
    expect(html).toContain("does not look like a strong fit yet");
    expect(html).toContain("Where you are lagging");
    expect(html).toContain("SQL");
    expect(html).toContain("55/100"); // the logical reasoning score
    expect(html).toContain("/skillstudio/courses/python");
    expect(html).toContain("/skillstudio/courses/c");
  });

  it("renders nothing when readiness could not be computed", () => {
    const html = renderToStaticMarkup(createElement(RoleFitCheck, { result: { ...base, readiness: null } }));
    expect(html).toBe("");
  });
});
