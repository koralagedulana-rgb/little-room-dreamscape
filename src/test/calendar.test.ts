import { describe, expect, it } from "vitest";
import { dateKey, parseDateKey } from "@/lib/calendar";

describe("calendar dates", () => {
  it("uses the local calendar date for December 4, 2026", () => {
    expect(dateKey(new Date(2026, 11, 4, 23, 45))).toBe("2026-12-04");
  });

  it("round-trips a valid date without shifting the day", () => {
    const date = parseDateKey("2026-12-04");
    expect(date?.getFullYear()).toBe(2026);
    expect(date?.getMonth()).toBe(11);
    expect(date?.getDate()).toBe(4);
  });

  it("rejects impossible dates", () => {
    expect(parseDateKey("2026-02-30")).toBeUndefined();
    expect(parseDateKey("not-a-date")).toBeUndefined();
  });
});
