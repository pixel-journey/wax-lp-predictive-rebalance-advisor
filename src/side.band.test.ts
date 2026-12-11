import { describe, expect, it } from "vitest";
import { bandWidth, distanceToBand, isInside, isOnHigh, isOnLow, place } from "./side";

describe("price band", () => {
  it("keeps both edges inside and measures distance", () => {
    expect(place(100n, 100n, 200n)).toBe("inside");
    expect(isOnLow(100n, 100n, 200n)).toBe(true);
    expect(isOnHigh(200n, 100n, 200n)).toBe(true);
    expect(isInside(150n, 100n, 200n)).toBe(true);
    expect(place(99n, 100n, 200n)).toBe("below");
    expect(bandWidth(100n, 200n)).toBe(100n);
    expect(distanceToBand(150n, 100n, 200n)).toBe(50n);
    expect(distanceToBand(90n, 100n, 200n)).toBe(-10n);
    expect(distanceToBand(210n, 100n, 200n)).toBe(-10n);
  });
});
