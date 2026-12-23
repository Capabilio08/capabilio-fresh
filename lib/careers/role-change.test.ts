import { describe, expect, it } from "vitest";
import { assessNowFor } from "./role-change";

describe("assessNowFor", () => {
  it("is always true once the student's year can no longer skip the role (3rd year or later)", () => {
    expect(assessNowFor(undefined, false)).toBe(true);
    expect(assessNowFor(false, false)).toBe(true);
    expect(assessNowFor(true, false)).toBe(true);
  });
  it("for a 1st/2nd year (canSkip true), only a confirmed 'I'm sure' brings the assessment forward", () => {
    expect(assessNowFor(undefined, true)).toBe(false);
    expect(assessNowFor(false, true)).toBe(false);
    expect(assessNowFor(true, true)).toBe(true);
  });
});
