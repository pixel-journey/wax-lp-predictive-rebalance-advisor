import { describe, expect, it } from "vitest";
import { distanceToBand, nearerEdge, place } from "./side";

describe("distance is not the side", () => {
  it("one step inside and one step outside have the same magnitude", () => {
    expect(place(9n, 10n, 20n)).toBe("below");
    expect(place(11n, 10n, 20n)).toBe("inside");
    expect(distanceToBand(9n, 10n, 20n)).toBe(-1n);
    expect(distanceToBand(11n, 10n, 20n)).toBe(1n);
  });

  it("the middle of 10 to 20 is a tie, and 14 is nearer the low", () => {
    expect(nearerEdge(15n, 10n, 20n)).toBe("tie");
    expect(nearerEdge(14n, 10n, 20n)).toBe("low");
    expect(nearerEdge(16n, 10n, 20n)).toBe("high");
    expect(nearerEdge(9n, 10n, 20n)).toBe("low");
    expect(nearerEdge(21n, 10n, 20n)).toBe("high");
  });
});
