import ReviewCard from "./ReviewCard";
import { latestReviews } from "./reviews";

export default function ReviewSection() {
  return (
    <section aria-label="Отзывы клиентов" className="w-full bg-[#f6f5f3] py-16 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 items-start">
          {latestReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
