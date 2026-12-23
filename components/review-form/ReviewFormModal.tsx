"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
import type { ChangeEvent, MouseEvent } from "react";
import { sendReviewForm, type ReviewFormState } from "@/app/action/review";

const initialState: ReviewFormState = {
  success: false,
  message: "",
};

interface ReviewFormModalProps {
  onClose: () => void;
}

export default function ReviewFormModal({ onClose }: ReviewFormModalProps) {
  const [state, formAction, isPending] = useActionState(
    sendReviewForm,
    initialState,
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Фокус на первом поле при открытии формы
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  // Закрытие по Escape и блокировка прокрутки страницы под модалкой
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Освобождаем blob-ссылку превью при замене фото и закрытии формы
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  // Клик по затемнённому фону закрывает форму
  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/50">
      <div
        className="flex min-h-full items-center justify-center p-4 sm:p-6"
        onClick={handleBackdropClick}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-form-title"
          className="relative w-full max-w-[920px] bg-white px-8 py-10 shadow-xl sm:px-12 md:px-16 md:py-16 lg:px-24 lg:py-20"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть форму отзыва"
            className="absolute top-5 right-5 cursor-pointer text-stone-400 transition-colors hover:text-stone-700 md:top-8 md:right-9"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          </button>

          <h2
            id="review-form-title"
            className="mb-8 text-3xl font-light text-stone-900 md:mb-10 md:text-4xl"
          >
            Ваш отзыв
          </h2>

          <form action={formAction} className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_150px] md:gap-12">
              <div className="flex flex-col gap-3">
                <input
                  ref={nameInputRef}
                  type="text"
                  name="authorName"
                  placeholder="Ваше имя"
                  required
                  className="w-full bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-1 focus:ring-[#9E8470] focus:outline-none"
                />

                <input
                  type="text"
                  name="socialUrl"
                  inputMode="url"
                  placeholder="Ссылка на соцсеть (необязательно)"
                  className="w-full bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-1 focus:ring-[#9E8470] focus:outline-none"
                />

                <textarea
                  name="text"
                  placeholder="Ваш отзыв"
                  rows={7}
                  required
                  className="w-full resize-none bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-1 focus:ring-[#9E8470] focus:outline-none"
                />
              </div>

              {/* Фото к отзыву: круглая заглушка с камерой или превью */}
              <div className="flex flex-col items-center">
                <div className="relative h-36 w-36 overflow-hidden rounded-full bg-[#F5F5F5]">
                  {previewUrl ? (
                    <Image
                      src={previewUrl}
                      alt="Выбранное фото к отзыву"
                      fill
                      unoptimized
                      sizes="144px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <svg
                        className="h-11 w-11 text-stone-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M6.5 7.5h1.1l.95-1.62a1 1 0 0 1 .87-.5h5.16a1 1 0 0 1 .87.5l.95 1.62h1.1A2.5 2.5 0 0 1 20 10v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17v-7a2.5 2.5 0 0 1 2.5-2.5Z"
                        />
                        <circle cx="12" cy="13.5" r="3.2" />
                      </svg>
                    </div>
                  )}
                </div>

                <label className="mt-5 cursor-pointer text-center text-sm text-stone-800 underline underline-offset-4 transition-colors hover:text-[#9E8470] focus-within:text-[#9E8470]">
                  {previewUrl ? "Заменить фото" : "Выбрать фото"}
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="mt-4">
              <button
                type="submit"
                disabled={isPending}
                className="cursor-pointer rounded-full bg-[#9E8470] px-10 py-4 text-xs tracking-wider text-white uppercase transition-colors hover:bg-[#8A725F] disabled:opacity-60"
              >
                {isPending ? "Отправка..." : "Отправить"}
              </button>
            </div>

            {state.message && (
              <p
                className={`mt-2 text-sm ${
                  state.success ? "text-green-700" : "text-red-600"
                }`}
              >
                {state.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

