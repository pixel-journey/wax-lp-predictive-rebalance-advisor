/**
 * Where a price sits against a low and a high.
 * Both edges are inside. This is not advice to move liquidity.
 */

export type Side = "below" | "inside" | "above";

export function place(price: bigint, low: bigint, high: bigint): Side {
  if (low <= 0n || high <= 0n || price <= 0n) throw new Error("price, low, and high must be positive");
  if (low >= high) throw new Error("low must be below high");
  if (price < low) return "below";
  if (price > high) return "above";
  return "inside";
}

export function placeSafe(
  price: bigint,
  low: bigint,
  high: bigint
): { ok: false; reason: string } | { ok: true; side: Side } {
  try {
    return { ok: true, side: place(price, low, high) };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "invalid band" };
  }
}

/** Inclusive: equal to low or high is inside. Not advice to move liquidity. */
export function isInside(price: bigint, low: bigint, high: bigint): boolean {
  return place(price, low, high) === "inside";
}

/** True only on the low bound (still inside). */
export function isOnLow(price: bigint, low: bigint, high: bigint): boolean {
  place(price, low, high);
  return price === low;
}

/** True only on the high bound (still inside). */
export function isOnHigh(price: bigint, low: bigint, high: bigint): boolean {
  place(price, low, high);
  return price === high;
}

/** Width of the band in price units. */
export function bandWidth(low: bigint, high: bigint): bigint {
  if (low <= 0n || high <= 0n) throw new Error("price, low, and high must be positive");
  if (low >= high) throw new Error("low must be below high");
  return high - low;
}

/**
 * Signed distance from the nearest edge.
 * Negative when outside (how far past the edge). Zero on an edge. Positive inside.
 */
export function distanceToBand(price: bigint, low: bigint, high: bigint): bigint {
  const side = place(price, low, high);
  if (side === "below") return price - low;
  if (side === "above") return high - price;
  const toLow = price - low;
  const toHigh = high - price;
  return toLow < toHigh ? toLow : toHigh;
}

/**
 * Which edge is closer. A tie is the middle of an even span, or either edge
 * of a one-step band. Outside the band the nearer edge is the one you crossed.
 * Not a rebalance order.
 */
export function nearerEdge(
  price: bigint,
  low: bigint,
  high: bigint,
): "low" | "high" | "tie" {
  place(price, low, high);
  const toLow = price < low ? low - price : price - low;
  const toHigh = price > high ? price - high : high - price;
  if (toLow < toHigh) return "low";
  if (toHigh < toLow) return "high";
  return "tie";
}
