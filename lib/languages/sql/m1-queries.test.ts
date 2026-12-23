import { describe, expect, it } from "vitest";
import initSqlJs from "sql.js";
import { queries } from "./m1-queries";

const engine = initSqlJs();

describe.each(queries.lessons)("SQL basics / $key", ({ lesson }) => {
  for (const { example } of lesson.sections) {
    if (!example?.code) continue;
    const code = example.code;
    it(example.title, async () => {
      const SQL = await engine;
      const db = new SQL.Database();
      try {
        const [result] = db.exec(code);
        const output = [result.columns, ...result.values].map(row => row.join(" | ")).join("\n");
        expect(example.output).toBe(output);
      } finally {
        db.close();
      }
    });
  }
});
