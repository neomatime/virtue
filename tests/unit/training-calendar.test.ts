import { describe, expect, it } from "vitest";
import { dayKey, monthGrid, sessionsByDay } from "@/features/learning/services/calendar";

describe("training calendar month grid", () => {
  it("covers the whole month in full weeks starting on Monday", () => {
    const days = monthGrid(new Date(2026, 11, 13));
    expect(days).toHaveLength(35);
    expect(dayKey(days[0]!)).toBe("2026-11-30");
    expect(dayKey(days.at(-1)!)).toBe("2027-01-03");
  });

  it("needs six weeks when a long month starts late in the week", () => {
    expect(monthGrid(new Date(2026, 7, 1))).toHaveLength(42);
  });

  it("groups sessions by local day in start-time order", () => {
    const at = (h: number) => new Date(2026, 11, 16, h).toISOString();
    const grouped = sessionsByDay([{ id: "b", startsAt: at(14) }, { id: "a", startsAt: at(9) }]);
    expect(grouped.get("2026-12-16")?.map((s) => s.id)).toEqual(["a", "b"]);
    expect(grouped.get("2026-12-17")).toBeUndefined();
  });
});
