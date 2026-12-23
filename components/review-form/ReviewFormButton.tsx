"use client";

import { useReviewModal } from "./ReviewModalProvider";

interface ReviewFormButtonProps {
  // "link" — ссылка-«облачко» над сеткой отзывов, "pill" — кнопка под сеткой
  variant?: "link" | "pill";
}

export default function ReviewFormButton({
  variant = "pill",
}: ReviewFormButtonProps) {
  const { openModal } = useReviewModal();

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={openModal}
        className="inline-flex cursor-pointer items-center gap-2 text-sm font-light text-[#9E8470] transition-colors hover:text-[#8A725F]"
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
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openModal}
      className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#9E8470] px-8 py-3.5 text-[11px] tracking-widest text-white uppercase transition-colors hover:bg-[#8A725F]"
    >
      Оставить отзыв
    </button>
  );
}
