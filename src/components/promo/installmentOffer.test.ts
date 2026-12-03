import { describe, expect, it } from "vitest";
import { installmentOffer } from "./installmentOffer";

describe("Условия рассрочки", () => {
  it("предоставляется на 6 месяцев", () => {
    expect(installmentOffer.months).toBe(6);
  });

  it("действует до 31 декабря 2026 года", () => {
    expect(installmentOffer.validUntil).toBe("2026-12-31");
  });
});