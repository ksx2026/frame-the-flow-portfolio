import { describe, expect, it } from "vitest";
import { burstCount, isNearCover, shouldTrail } from "@/lib/portfolio-interactions";

describe("Portfolio micro-interactions", () => {
  it("creates 6–10 particles per project click", () => {
    expect(burstCount(0)).toBe(6);
    expect(burstCount(0.5)).toBe(8);
    expect(burstCount(0.999)).toBe(10);
  });
  it("only trails a moving mouse, not stationary or touch pointers", () => {
    expect(shouldTrail("mouse", true, false)).toBe(true);
    expect(shouldTrail("mouse", false, false)).toBe(false);
    expect(shouldTrail("touch", true, false)).toBe(false);
  });
  it("suppresses particles for reduced motion", () => {
    expect(shouldTrail("mouse", true, true)).toBe(false);
  });
  it("reacts before the pointer touches the cover and resets outside the approach area", () => {
    const rect = { left: 100, right: 250, top: 100, bottom: 250 };
    expect(isNearCover(75, 175, rect, 48)).toBe(true);
    expect(isNearCover(50, 175, rect, 48)).toBe(false);
    expect(isNearCover(60, 60, rect, 48)).toBe(false);
  });
});