import FeedBack from "@/components/FeedBack";
import PortfolioSection from "@/components/portfolio-section";
import Slider from "@/components/Slider";

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center justify-between py-10 px-16 bg-white sm:items-start">
      <Slider />
      <PortfolioSection />
      <FeedBack />
    </main>
  );
}
