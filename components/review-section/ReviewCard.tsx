import Image from "next/image";

export interface Review {
  id: string | number;
  authorName: string;
  avatarUrl?: string;
  socialLink?: {
    url: string;
    label?: string;
  };
  text: string;
}

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const { authorName, avatarUrl, socialLink, text } = review;

  // Извлекаем первую букву имени для дефолтного аватара
  const initialLetter = authorName.trim().charAt(0).toUpperCase();

  return (
    <div className="flex flex-col items-center text-center">
      {/* Аватар */}
      <div className="relative mb-6 h-36 w-36 overflow-hidden rounded-full border border-stone-200/50 shadow-xs">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={authorName}
            fill
            sizes="144px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-white text-3xl font-light text-stone-400">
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
