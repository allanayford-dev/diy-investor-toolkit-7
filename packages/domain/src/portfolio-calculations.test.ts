import { describe, expect, it } from "vitest";
import {
  calculateAllocation,
  calculateYieldOnCost,
} from "./portfolio-calculations.js";
import {
  calculateAcceptableBuyPrice,
  calculateBuySignal,
} from "./watchlist-calculations.js";
import { calculateInflationAdjustedMonthlyCost } from "./projection-calculations.js";

describe("calculateAllocation", () => {
  it("matches video demo ~68% cash with $7k cash", () => {
    const result = calculateAllocation({
      stocksMarketValue: "3241",
      cryptoMarketValue: "0",
      cashBalance: "7000",
    });
    expect(parseFloat(result.cashPercent)).toBeGreaterThan(65);
    expect(parseFloat(result.cashPercent)).toBeLessThan(70);
  });
});

describe("calculateYieldOnCost", () => {
  it("handles portfolio yield example", () => {
    const yoc = calculateYieldOnCost("409", "10000");
    expect(parseFloat(yoc)).toBeCloseTo(4.09, 1);
  });
});

describe("watchlist PEP examples", () => {
  it("$200 IV 10% MOS → $180 acceptable (video demo)", () => {
    expect(calculateAcceptableBuyPrice("200", 10)).toBe("180.00");
  });

  it("20% MOS → $160 acceptable", () => {
    expect(calculateAcceptableBuyPrice("200", 20)).toBe("160.00");
  });

  it("buy signal when acceptable > market (market below 180)", () => {
    expect(calculateBuySignal("180.00", "170")).toBe(true);
  });

  it("no buy signal at 20% MOS when market above acceptable", () => {
    expect(calculateBuySignal("160.00", "170")).toBe(false);
  });
});

describe("inflation COL", () => {
  it("compounds monthly cost over 30 years at 2.25%", () => {
    const year30 = calculateInflationAdjustedMonthlyCost("3750", 2.25, 30);
    const val = parseFloat(year30);
    // Formula: 3750 * (1.0225)^30 ≈ 7310. Video narration cites ~$731 (likely transcript typo).
    expect(val).toBeGreaterThan(7000);
    expect(val).toBeLessThan(7500);
  });
});
