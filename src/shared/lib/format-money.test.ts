import { describe, expect, it } from "vitest";
import { formatMoney } from "./format-money";

function normalizeSpaces(value: string) {
  return value.replace(/\u00a0|\u202f/g, " ");
}

describe("formatMoney", () => {
  it("formats the training total as rubles", () => {
    expect(normalizeSpaces(formatMoney(13178600) ?? "")).toBe("131 786,00 ₽");
  });

  it("does not format a missing price as zero", () => {
    expect(formatMoney(null)).toBeNull();
  });
});
