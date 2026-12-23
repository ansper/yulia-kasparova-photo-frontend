import type { Metadata } from "next";
import Link from "next/link";
import ReviewCard from "@/components/review-section/ReviewCard";
import { reviews } from "@/components/review-section/reviews";

export const metadata: Metadata = {
  title: "Отзывы — Юлия Каспарова",
  description:
    "Отзывы клиентов о фотосессиях с Юлией Каспаровой в Санкт-Петербурге.",
};

export default function ReviewsPage() {
  return (
    <main className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto w-full max-w-4xl px-6">
        <h1 className="sr-only">Отзывы</h1>

        {/* Ссылка на форму обратной связи на главной */}
        <div className="mb-12 flex justify-center md:mb-16">
          <Link
            href="/#feedback"
            className="inline-flex items-center gap-2 text-sm font-light text-[#9E8470] transition-colors hover:text-[#8A725F]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H9l-5 3v-4.6A8.5 8.5 0 0 1 12.5 3h0A8.5 8.5 0 0 1 21 11.5Z"
              />
            </svg>
            Оставить отзыв
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} size="large" />
          ))}
        </div>

        {/* Дубль кнопки внизу: для тех, кто дочитал отзывы до конца */}
        <div className="mt-16 flex justify-center md:mt-20">
          <Link
            href="/#feedback"
            className="inline-flex items-center justify-center rounded-full bg-[#9E8470] px-8 py-3.5 text-[11px] tracking-widest text-white uppercase transition-colors hover:bg-[#8A725F]"
          >
            Оставить отзыв
          </Link>
        </div>
      </div>
    </main>
  );
}
