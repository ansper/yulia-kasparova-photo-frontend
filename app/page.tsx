import FAQSection from "@/components/FAQ-section";
import FeedBack from "@/components/FeedBack";
import BlockLogo from "@/components/Logo";
import PortfolioSection from "@/components/portfolio-section";
import ReviewSection from "@/components/review-section";
import Slider from "@/components/Slider";

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center justify-between py-10 bg-white sm:items-start">
      <Slider />
      <PortfolioSection />
      <FAQSection />
      <FeedBack />
      <ReviewSection />
    </main>
  );
}
