import Image from "next/image";
import type { Metadata } from "next";
import BlockLogo from "@/components/Logo";

export const metadata: Metadata = {
  title: "Обо мне — Юлия Каспарова",
  description: "Семейный и свадебный фотограф в Санкт-Петербурге Юлия Каспарова",
};

export default function AboutPage() {
  return (
    <main className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* Текстовая колонка слева */}
          <div className="flex flex-col justify-start text-stone-800">
            <h1 className="text-3xl md:text-4xl lg:text-[40px] font-normal leading-tight text-stone-900 mb-8">
              Добро пожаловать! Давайте знакомиться!
            </h1>

            <div className="space-y-6 text-sm font-light leading-relaxed text-stone-700">
              <p>
                Меня зовут Юля, я семейный фотограф, работаю в Санкт-Петербурге
              </p>

              <p>
                Главный принцип моей работы — фотографировать с любовью ❤️
              </p>

              <p>
                К каждому человеку, который приходит ко мне на съемку и доверяет
                моему видению, я отношусь с особым трепетом и теплом. В каждом
                вижу что-то особенное, что-то очень красивое. По-другому и как-то
                иначе для меня в этой профессии не работает. Камера не терпит
                фальши.
              </p>

              <p>
                На своем пути я бралась за разные типы съемок, начиная от
                предметной фотографии, заканчивая съемками каталогов одежды,
                изучала всевозможные направления, обучалась у прекрасных мастеров
                фотографии, и все равно каждый раз возвращалась к
                фотографированию любовных или семейных историй. В них я вижу
                большую силу, неподдельную искренность, честность, душевность и
                самое главное ЛЮБОВЬ
              </p>

              <p>
                У каждого человека за плечами своя история. И я с огромным
                трепетом и благодарностью помогаю ее рассказать с помощью камеры
                и своего взгляда на вас. Давайте пройдем этот путь вместе 💌
              </p>

              <div className="pt-4 text-right">
                <p>С любовью,</p>
                <p className="mt-1">ваш фотограф Юлия ❤️</p>
              </div>
            </div>
          </div>

          {/* Фотография справа */}
          <div className="relative aspect-[3/4] w-full overflow-hidden shadow-xs">
            <Image
              src="/images/me.jpg"
              alt="Юлия Каспарова — фотограф"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
