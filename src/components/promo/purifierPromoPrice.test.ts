import { describe, expect, it } from "vitest";
import { PURIFIER_PROMO_PRICES, PURIFIER_PROMO_VALID_UNTIL } from "./PurifierPromoPrice";

describe("Акция на пурифайеры", () => {
  it("показывает для ПУРИФАЙЕРА старую цену 7 150 руб. и акционную 6 000 руб.", () => {
    expect(PURIFIER_PROMO_PRICES.purifier).toEqual({
      regular: "7 150 руб.",
      promo: "6 000 руб.",
    });
  });

  it("показывает для ПУРИФАЙЕРА 2 старую цену 9 450 руб. и акционную 8 450 руб.", () => {
    expect(PURIFIER_PROMO_PRICES.purifier2).toEqual({
      regular: "9 450 руб.",
      promo: "8 450 руб.",
    });
  });

  it("действует до 01.03.2027 года", () => {
    expect(PURIFIER_PROMO_VALID_UNTIL).toBe("01.03.2027");
  });
});
