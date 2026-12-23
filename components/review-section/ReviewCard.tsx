import Image from "next/image";
import type { Review } from "./reviews";

interface ReviewCardProps {
  review: Review;
  // "large" — аватар во всю ширину колонки (страница отзывов), "default" — фиксированный (главная)
  size?: "default" | "large";
}

const avatarSizeClasses = {
  default: "mb-6 h-36 w-36",
  large: "mb-6 aspect-square w-full max-w-[260px]",
};

const letterSizeClasses = {
  default: "text-3xl",
  large: "text-6xl",
};

export default function ReviewCard({ review, size = "default" }: ReviewCardProps) {
  const { authorName, avatarUrl, socialLink, text } = review;

  // Извлекаем первую букву имени для дефолтного аватара
  const initialLetter = authorName.trim().charAt(0).toUpperCase();

  return (
    <div className="flex flex-col items-center text-center">
      {/* Аватар */}
      <div
        className={`relative overflow-hidden rounded-full border border-stone-200/50 shadow-xs ${avatarSizeClasses[size]}`}
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={authorName}
            fill
            sizes={size === "large" ? "260px" : "144px"}
            className="object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-stone-100 font-light text-stone-400 ${letterSizeClasses[size]}`}
          >
            {initialLetter}
          </div>
        )}
      </div>

      {/* Имя */}
      <h3 className="mb-1 font-serif text-xl font-normal text-[#9E8470]">
        {authorName}
      </h3>

      {/* Ссылка на соцсеть (если есть) */}
      {socialLink && (
        <a
          href={socialLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 text-xs font-light text-[#9E8470]/80 transition-colors hover:text-[#8A725F] hover:underline"
        >
          {socialLink.label || socialLink.url}
        </a>
      )}

      {/* Текст отзыва */}
      <p className="max-w-sm text-xs font-light leading-relaxed text-stone-700 md:text-sm">
        {text}
      </p>
    </div>
  );
}
