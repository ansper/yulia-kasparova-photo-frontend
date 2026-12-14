"use client";

import { useState } from "react";
import Image from "next/image";
import FAQItem from "./FAQItem";

const questions = [
  {
    question: "Я могу забронировать съёмку?",
    answer:
      "Да. Напишите мне через форму обратной связи, и мы обсудим дату и детали съёмки.",
  },
  {
    question: "Сколько будет стоить съёмка?",
    answer:
      "Стоимость зависит от формата и продолжительности съёмки. Напишите мне, чтобы обсудить подходящий вариант.",
  },
  {
    question: "Как я могу узнать свободные даты?",
    answer:
      "Отправьте желаемую дату через форму обратной связи — я проверю расписание и отвечу вам.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-label="Часто задаваемые вопросы"
      className="w-full bg-stone-100 px-5 py-12 md:px-6 md:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-[clamp(40px,10vw,120px)]">
        <div className="relative aspect-[1.78] overflow-hidden">
          <Image
            src="/images/faq-bride.jpg"
            alt="Невеста с букетом"
            fill
            sizes="(max-width: 700px) 100vw, 40vw"
            className="object-cover"
          />
        </div>

        <div>
          {questions.map((item, index) => (
            <FAQItem
              key={item.question}
              id={`faq-${index}`}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? null : index))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}