import { motion, useInView } from "framer-motion";
import { Check, Minus, X } from "lucide-react";
import { useRef } from "react";

const comparisonData: { feature: string; wodomat: string; others: string; isPrice?: boolean }[] = [
  { feature: "Озонирование тары", wodomat: "В базе", others: "За доплату" },
  { feature: "Повышающий насос + мембрана 3313", wodomat: "В базе", others: "За доплату" },
  { feature: "Минерализация воды (pH около 7,5)", wodomat: "В базе", others: "За доплату" },
  { feature: "Брендирование: фриз + наклейки", wodomat: "В базе", others: "За доплату" },
  { feature: "Озонирование воды", wodomat: "В базе", others: "Нет" },
  { feature: "10 ступеней очистки", wodomat: "В базе", others: "Нет" },
  { feature: "ЖК-табло (индикатор) налива", wodomat: "В базе", others: "За доплату" },
  { feature: "Ножки, колёса, наклейки", wodomat: "В базе", others: "За доплату" },
  { feature: "Цена", wodomat: "6 000 руб.", others: "6 000 руб.", isPrice: true },
];

const PurifierComparisonTable = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-14 md:py-20 px-4 md:px-8" ref={ref} aria-labelledby="purifier-comparison-title">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-heading font-semibold bg-primary/10 text-primary mb-4">
            Сравнение
          </span>
          <h2 id="purifier-comparison-title" className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
            <span className="text-gradient-water">ПУРИФАЙЕР ВОДОМАТ</span> vs аналоги конкурентов
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Сравнение при одинаковой цене — полная комплектация без доплат
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card overflow-hidden"
        >
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 md:p-5 font-heading font-semibold text-muted-foreground text-sm uppercase tracking-wider w-[35%]">
                    Что
                  </th>
                  <th className="p-4 md:p-5 text-center w-[35%]">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20">
                      <span className="font-heading font-bold text-primary text-base">ПУРИФАЙЕР ВОДОМАТ</span>
                    </div>
                  </th>
                  <th className="p-4 md:p-5 text-center font-heading font-semibold text-muted-foreground text-sm w-[30%]">
                    Аналоги конкурентов
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                    className={`border-b border-border/30 last:border-0 hover:bg-primary/[0.03] transition-colors ${row.isPrice ? "bg-primary/10" : ""}`}
                  >
                    <td className={`p-4 md:p-5 font-medium text-foreground text-sm ${row.isPrice ? "font-heading font-bold text-base" : ""}`}>
                      {row.feature}
                    </td>
                    <td className="p-4 md:p-5 text-center">
                      {row.isPrice ? (
                        <span className="text-base font-heading font-bold text-primary">{row.wodomat}</span>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          {row.wodomat}
                        </span>
                      )}
                    </td>
                    <td className="p-4 md:p-5 text-center">
                      {row.isPrice ? (
                        <span className="text-base font-heading font-bold text-destructive/80">{row.others}</span>
                      ) : row.others === "Нет" ? (
                        <span className="inline-flex items-center gap-2 text-sm text-destructive/70">
                          <X className="w-5 h-5 flex-shrink-0" />
                          {row.others}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <Minus className="w-5 h-5 flex-shrink-0 text-muted-foreground/50" />
                          {row.others}
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-border/30">
            {comparisonData.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                className={`p-4 space-y-2 ${row.isPrice ? "bg-primary/10" : ""}`}
              >
                <p className="font-heading font-semibold text-foreground text-sm">{row.feature}</p>
                <div className="flex items-start gap-2 text-sm">
                  {!row.isPrice && <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />}
                  <span className={`text-primary font-medium ${row.isPrice ? "font-heading font-bold text-base" : ""}`}>
                    {row.wodomat}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  {!row.isPrice && (row.others === "Нет" ? (
                    <X className="w-4 h-4 text-destructive/70 mt-0.5 flex-shrink-0" />
                  ) : (
                    <Minus className="w-4 h-4 text-muted-foreground/50 mt-0.5 flex-shrink-0" />
                  ))}
                  <span className={row.isPrice ? "font-heading font-bold text-base text-destructive/80" : "text-muted-foreground"}>
                    {row.others}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <p className="mt-4 text-xs text-muted-foreground text-center">
          Данные по аналогам конкурентов основаны на их открытом описании и перечне дополнительных опций.
        </p>
      </div>
    </section>
  );
};

export default PurifierComparisonTable;
