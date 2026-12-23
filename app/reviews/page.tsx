import type { Metadata } from "next";
import ReviewCard from "@/components/review-section/ReviewCard";
import { reviews } from "@/components/review-section/reviews";
import ReviewFormButton from "@/components/review-form/ReviewFormButton";
import ReviewModalProvider from "@/components/review-form/ReviewModalProvider";

export const metadata: Metadata = {
  title: "Отзывы — Юлия Каспарова",
  description:
    "Отзывы клиентов о фотосессиях с Юлией Каспаровой в Санкт-Петербурге.",
};

export default function ReviewsPage() {
  return (
    <main className="w-full bg-white py-10 md:py-14">
      <ReviewModalProvider>
        <div className="mx-auto w-full max-w-4xl px-6">
          <h1 className="sr-only">Отзывы</h1>

          {/* Ссылка-«облачко»: открывает модалку с формой отзыва */}
          <div className="mb-12 flex justify-center md:mb-16">
            <ReviewFormButton variant="link" />
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} size="large" />
            ))}
          </div>

          {/* Дубль кнопки внизу: для тех, кто дочитал отзывы до конца */}
          <div className="mt-16 flex justify-center md:mt-20">
            <ReviewFormButton variant="pill" />
          </div>
        </div>
      </ReviewModalProvider>
    </main>
  );
}

