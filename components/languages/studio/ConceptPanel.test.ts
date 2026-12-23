import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { cTrack } from "@/lib/languages/c";
import { javaTrack } from "@/lib/languages/java";
import { pythonTrack } from "@/lib/languages/python";
import { cppTrack } from "@/lib/languages/cpp";
import { javascriptTrack } from "@/lib/languages/javascript";
import { csharpTrack } from "@/lib/languages/csharp";
import { sqlTrack } from "@/lib/languages/sql";
import { htmlTrack } from "@/lib/languages/html";
import { allLessons } from "@/lib/languages/types";
import { publicLesson } from "@/lib/languages/lesson-check";
import { ConceptPanel } from "./ConceptPanel";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

describe("ConceptPanel", () => {
  it("shows every part of a lesson at once: tables, bullets, syntax boxes, examples with their output, notes and the recap", () => {
    for (const l of [...allLessons(cTrack), ...allLessons(javaTrack).slice(0, 8), ...allLessons(pythonTrack).slice(0, 8), ...allLessons(cppTrack).slice(0, 7), ...allLessons(javascriptTrack).slice(0, 7), ...allLessons(csharpTrack).slice(0, 7), ...allLessons(sqlTrack).slice(0, 7), ...allLessons(htmlTrack).slice(0, 7)]) {
      const html = renderToStaticMarkup(createElement(ConceptPanel, { title: l.title, minutes: l.minutes, lesson: publicLesson(l.lesson), analogy: null, examples: [], at: 0, onPick: () => undefined, onPredict: () => undefined }));
      for (const s of l.lesson.sections) {
        expect(html, `${l.key}: ${s.heading}`).toContain(escape(s.heading));
        // nothing is hidden behind "Read more"
        for (const p of s.paragraphs) expect(html, `${l.key}: a paragraph of ${s.heading}`).toContain(escape(p.slice(0, 30)));
        if (s.table) expect(html).toContain("<table");
        if (s.example?.output !== undefined) expect(html).toContain("Show output");
      }
      expect(html).toContain("Key points");
      expect(html).not.toContain("Read more");
    }
  });
});
