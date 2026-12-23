import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createThrowawayUser, deleteThrowawayUser, liveServiceClient } from "@/lib/arena-workstations/live-test-helpers";
import { advanceOnboarding, type Db } from "./db";
import { getFlowSnapshot } from "./flow";
import { startSession } from "./session";

// Real database. Reuses the data-analyst pool that flow.live.test.ts already relies on being filled.
//
// A 1st/2nd year normally skips the role assessment once the common one is done (decideStage: canSkip). But once an actual CAREER
// session is open for their role — started on purpose, from a confident "change role" check — abandoning it (a reload, a sign-out,
// anything) must never make it unreachable. This is the regression for exactly that: student.y1@capabilio.test hit it live when a dev
// server fault signed them out mid-assessment and plain /assessment bounced them to the dashboard instead of back into the question.
const service = liveServiceClient();
const db = service as unknown as Db;
let userId = "";
let careerId = "";

beforeAll(async () => {
  userId = await createThrowawayUser(service, "flow-resume");
  careerId = (await db.from("careers").select("id").eq("key", "data-analyst").single()).data!.id;
  // No institution_memberships row for a throwaway user, so getStudentDirection reports no year, and isRoleSkippableYear(null) is true:
  // exactly a 1st/2nd year's situation (the year is simply unknown, which the function treats the same way on purpose).
  await db.from("student_career_intent").upsert({ student_id: userId, primary_career_id: careerId, is_exploring: false }, { onConflict: "student_id" });
  await advanceOnboarding(db, userId, "COMMON_ASSESSMENT_COMPLETE");
}, 60_000);
afterAll(async () => {
  await db.from("product_events").delete().eq("user_id", userId);
  await deleteThrowawayUser(service, userId);
});

describe("getFlowSnapshot: a skippable year's open career session is never stranded", () => {
  it("before any session exists, a skippable year is done without the role assessment (today's ordinary skip)", async () => {
    expect((await getFlowSnapshot(db, userId)).stage).toBe("done");
  });

  it("once a CAREER session is open for their role, a plain visit (no ?retake=1, no ?plan=b) goes straight back into it", async () => {
    const started = await startSession(db, userId, "CAREER");
    expect(started.resumed).toBe(false); // freshly created, not a resume of something older

    const snap = await getFlowSnapshot(db, userId);
    expect(snap.stage).toBe("career");
    expect(snap.assess?.career.id).toBe(careerId);
    expect(snap.hasOpenCareerSession).toBe(true);

    // resuming is not a new session: it is the very same one, picked up again
    const resumedAgain = await startSession(db, userId, "CAREER");
    expect(resumedAgain.sessionId).toBe(started.sessionId);
    expect(resumedAgain.resumed).toBe(true);
  }, 30_000);
});
