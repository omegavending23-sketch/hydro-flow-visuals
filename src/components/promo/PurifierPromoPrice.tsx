export const PURIFIER_PROMO_VALID_UNTIL = "01.03.2027";

export const PURIFIER_PROMO_PRICES = {
  purifier: { regular: "7 150 руб.", promo: "6 000 руб." },
  purifier2: { regular: "9 450 руб.", promo: "8 450 руб." },
} as const;

export type PurifierPromoModel = keyof typeof PURIFIER_PROMO_PRICES;

type PurifierPromoPriceProps = {
  model: PurifierPromoModel;
  className?: string;
};

const PurifierPromoPrice = ({ model, className = "" }: PurifierPromoPriceProps) => {
  const offer = PURIFIER_PROMO_PRICES[model];

  return (
    <div>
      <p className={`font-heading font-bold text-foreground ${className}`}>
        <s className="mr-3 inline-block text-[0.7em] font-semibold text-muted-foreground">
          {offer.regular}
        </s>
        <span className="inline-block text-gradient-water">{offer.promo}</span>
      </p>
      <p className="mt-2">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-heading text-xs font-semibold text-primary">
          Акция до {PURIFIER_PROMO_VALID_UNTIL} года
        </span>
      </p>
    </div>
  );
};

export default PurifierPromoPrice;
