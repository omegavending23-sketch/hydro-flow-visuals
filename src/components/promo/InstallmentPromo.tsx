import { Button } from "@/components/ui/button";
import { openLeadForm } from "@/components/LeadFormDialog";
import installmentImage from "@/assets/installment-december-2026.png.asset.json";
import installmentFallback from "@/assets/installment-december-2026-fallback.webp";
import { installmentOffer } from "./installmentOffer";

const imageUrl = new URL(installmentImage.url, "https://hydro-flow-visuals.lovable.app").href;
const deadline = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(`${installmentOffer.validUntil}T00:00:00Z`)).replace(/\s*г\.$/, " года");

const InstallmentPromo = () => (
  <section className="section-padding" aria-labelledby="installment-title">
    <div className="container mx-auto max-w-6xl">
      <div className="grid md:grid-cols-[2fr_3fr] gap-8 md:gap-10 items-center bg-muted/50 rounded-lg p-5 md:p-10">
        <img
          src={imageUrl}
          onError={(event) => {
            const image = event.currentTarget;
            if (image.dataset.fallbackApplied) return;
            image.dataset.fallbackApplied = "true";
            image.src = installmentFallback;
          }}
          alt="ВОДОМАТ — рассрочка на 6 месяцев до 31 декабря 2026 года"
          width={768}
          height={1365}
          loading="lazy"
          decoding="async"
          className="w-full max-w-sm mx-auto rounded-lg object-contain"
        />
        <div className="min-w-0 space-y-4 text-foreground">
          <h2 id="installment-title" className="font-heading font-bold text-2xl md:text-3xl break-words">
            🔥 УНИКАЛЬНОЕ ПРЕДЛОЖЕНИЕ ОТ КОМПАНИИ «ВОДОМАТ»! 💧
          </h2>
          <p className="text-muted-foreground">Хотите начать собственный бизнес, но не готовы сразу оплачивать всю стоимость оборудования?</p>
          <p>Мы подготовили для наших партнёров специальное предложение! 🎁</p>
          <p className="font-heading font-bold text-xl text-gradient-water">🚀 ПРИОБРЕТАЙТЕ ЛЮБОЙ ВОДОМАТ В РАССРОЧКУ НА {installmentOffer.months} МЕСЯЦЕВ!</p>
          <p className="font-semibold">Как это работает?</p>
          <ul className="space-y-3">
            <li>✅ Вы выбираете любую модель водомата.</li>
            <li>✅ Забираете оборудование сразу, не дожидаясь полной оплаты.</li>
            <li>✅ Рассчитываетесь по договору в течение {installmentOffer.months} месяцев равными частями.</li>
          </ul>
          <p>💰 Никаких ожиданий! Получаете водомат сейчас, а оплачиваете постепенно.</p>
          <p className="font-semibold">⏳ ВАЖНО! Предложение действует только до {deadline}.</p>
          <p className="font-semibold">Не откладывайте запуск собственного бизнеса на потом!</p>
          <p className="text-muted-foreground">📩 Напишите нам прямо сейчас! Подберём подходящую модель, расскажем об условиях рассрочки и поможем сделать первый шаг к собственному бизнесу.</p>
          <p className="font-semibold">💧 ВОДОМАТ — начните зарабатывать, не откладывая покупку оборудования!</p>
          <Button size="lg" onClick={() => openLeadForm()} className="h-auto py-3 whitespace-normal font-heading font-semibold">
            Обсудить условия рассрочки
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default InstallmentPromo;