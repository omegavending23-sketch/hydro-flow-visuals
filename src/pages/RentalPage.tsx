import Header from "@/components/Header";
import RentalSection from "@/components/RentalSection";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/usePageMeta";

const RentalPage = () => {
  usePageMeta(
    "ВОДОМАТ - Аренда пурифайера для организаций и предприятий",
    "Пурифайер купить, пурифайер купить цена, пурифайер с газированной водой, пурифайер в аренду, аренда пурифайера"
  );
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <RentalSection />
      </div>
      <Footer />
    </div>
  );
};

export default RentalPage;
