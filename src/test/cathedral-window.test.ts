import { describe, expect, it } from "vitest";
import { CATALOG, DEFAULT_ITEMS } from "@/lib/room";

describe("cathedral window catalog addition", () => {
  it("adds a separate tall wall piece alongside the original window", () => {
    expect(CATALOG.cathedralwindow).toEqual({
      label: "Cathedral window",
      w: 18,
      ratio: 1.9,
      group: "Wall",
    });
    expect(CATALOG.window).toMatchObject({ w: 16, ratio: 1.1, group: "Wall" });
  });

  it("does not insert the new piece into saved default arrangements", () => {
    expect(DEFAULT_ITEMS).toHaveLength(16);
    expect(DEFAULT_ITEMS.some((item) => item.type === "cathedralwindow")).toBe(false);
    expect(DEFAULT_ITEMS[0]).toMatchObject({ type: "lights", x: 50, y: 14 });
  });
});
