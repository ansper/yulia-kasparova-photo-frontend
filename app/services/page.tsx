import Image from "next/image";
import FeedBack from "@/components/FeedBack";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Услуги и стоимость — Юлия Каспарова",
  description: "Пакеты услуг и стоимость фотосессий в Санкт-Петербурге: прогулочный, средний и большой пакеты.",
};

interface ServicePackage {
  id: string;
  title: string;
  imageSrc: string;
  features: string[];
  price: string;
  orderUrl: string;
}

const servicePackages: ServicePackage[] = [
  {
    id: "walk",
    title: "Прогулочный\nпакет",
    imageSrc: "/images/family-story.jpg",
    features: [
      "30 минут съёмки",
      "помощь с выбором локации",
      "30 фото в обработке",
      "хранение фото на вашем личном сайте 3 месяца",
    ],
    price: "5.000 рублей",
    orderUrl: "https://t.me/yulia_kasparova",
  },
  {
    id: "medium",
    title: "Средний пакет",
    imageSrc: "/images/love-story.jpg",
    features: [
      "1-2 часа съёмки",
      "помощь с выбором локации",
      "возможна съёмка в студии (студия оплачивается отдельно)",
      "60 фото в обработке",
      "хранение фото на вашем личном сайте 6 месяцев",
    ],
    price: "6.500 рублей|час",
    orderUrl: "https://t.me/yulia_kasparova",
  },
  {
    id: "large",
    title: "Большой пакет",
    imageSrc: "/images/slide-4.jpg",
    features: [
      "от 2 часов съёмки",
      "помощь с выбором локации",
      "возможна съёмка в студии (студия не включена в стоимость)",
      "Около 100 фото в обработке",
      "хранение фото на вашем личном сайте 1.5 года",
    ],
    price: "10.000 рублей|час",
    orderUrl: "https://t.me/yulia_kasparova",
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Заголовок и подзаголовок */}
        <div className="text-center mb-14 md:mb-16">
          <h1 className="text-3xl md:text-4xl font-normal text-stone-900 mb-3 tracking-normal">
            Стоимость услуг
          </h1>
          <p className="text-sm md:text-base font-light text-stone-600">
            Я стремлюсь к тому, чтобы фотографии были живыми, настоящими, и со вкусом❤️
          </p>
        </div>

        {/* Сетка тарифов */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-stretch">
          {servicePackages.map((pkg) => (
            <div key={pkg.id} className="flex flex-col h-full text-left">
              {/* Фотография */}
              <div className="relative aspect-square w-full overflow-hidden mb-6">
                <Image
                  src={pkg.imageSrc}
                  alt={pkg.title.replace("\n", " ")}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Название пакета */}
              <h2 className="text-2xl font-light text-stone-900 mb-4 min-h-[3.5rem] whitespace-pre-line leading-tight">
                {pkg.title}
              </h2>

              {/* Список особенностей */}
              <ul className="space-y-2 text-xs md:text-[13px] font-light leading-relaxed text-stone-700 mb-8 flex-1">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2 text-stone-400 select-none">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Цена */}
              <div className="text-xl md:text-2xl font-serif text-[#9E8470] mb-6">
                {pkg.price}
              </div>

              {/* Кнопка заказа в Telegram */}
              <div>
                <a
                  href={pkg.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#9E8470] hover:bg-[#8A725F] text-white text-[11px] tracking-widest uppercase px-7 py-3 rounded-full transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.97 9.28c-.15.65-.53.81-1.08.5l-3.03-2.23-1.46 1.41c-.16.16-.3.3-.61.3l.22-3.09 5.63-5.09c.24-.22-.05-.34-.38-.13l-6.96 4.38-3-.94c-.65-.2-.66-.65.14-.96l11.73-4.52c.54-.2 1.02.13.82.96z" />
                  </svg>
                  <span>Заказать</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        {/* Карточка «Камерная свадьба» во всю ширину блока */}
        <div className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-stone-200/70">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 lg:gap-20 items-center">
            {/* Фотография слева */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/WeddingService.png"
                alt="Камерная свадьба"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Описание справа (центрировано по вертикали относительно фото) */}
            <div className="flex flex-col justify-center text-left text-stone-800">
              <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-6">
                Камерная свадьба
              </h2>

              <p className="text-sm font-normal text-stone-900 mb-3">
                В услугу входит:
              </p>

              <ul className="space-y-2.5 text-xs md:text-sm font-light leading-relaxed text-stone-700 mb-6">
                <li className="flex items-start">
                  <span className="mr-2 text-stone-400 select-none">•</span>
                  <span>Съемка 3 часа (ЗАГС и прогулка)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-stone-400 select-none">•</span>
                  <span>Готовый результат в течении недели</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-stone-400 select-none">•</span>
                  <span>
                    Отдаю около 150 фото в обработке и ретуши на вашем
                    персональном сайте с хранением 1.5 года
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-stone-400 select-none">•</span>
                  <span>
                    Консультация и помощь в выборе локаций и подрядчиков
                  </span>
                </li>
              </ul>

              {/* Цены */}
              <div className="space-y-1 mb-8 text-sm md:text-base font-light text-stone-800">
                <p>
                  Ценность —{" "}
                  <span className="font-normal text-stone-900">
                    20.000 рублей за 3 часа
                  </span>
                </p>
                <p>
                  Каждый последующий час —{" "}
                  <span className="font-normal text-stone-900">
                    8.500 рублей
                  </span>
                </p>
              </div>

              {/* Кнопка заказа */}
              <div>
                <a
                  href="https://t.me/yulia_kasparova"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#9E8470] hover:bg-[#8A725F] text-white text-[11px] tracking-widest uppercase px-7 py-3 rounded-full transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.97 9.28c-.15.65-.53.81-1.08.5l-3.03-2.23-1.46 1.41c-.16.16-.3.3-.61.3l.22-3.09 5.63-5.09c.24-.22-.05-.34-.38-.13l-6.96 4.38-3-.94c-.65-.2-.66-.65.14-.96l11.73-4.52c.54-.2 1.02.13.82.96z" />
                  </svg>
                  <span>Заказать</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Баннер с фиксированным фоном во всю ширину экрана (параллакс при скролле) */}
      <div
        className="w-full h-[400px] md:h-[520px] lg:h-[600px] bg-fixed bg-center bg-cover mt-20 md:mt-28"
        style={{ backgroundImage: "url('/images/hands.jpg')" }}
      />

      {/* Дополнительная и важная информация */}
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-20 text-left">
          {/* Дополнительно */}
          <div>
            <h3 className="font-serif text-2xl text-[#9E8470] mb-4">
              Дополнительно
            </h3>
            <p className="text-xs md:text-sm font-light text-stone-700 leading-relaxed">
              Дополнительно вы можете заказать фотокнигу
            </p>
          </div>

          {/* Важная информация */}
          <div>
            <h3 className="font-serif text-2xl text-[#9E8470] mb-4">
              Важная информация
            </h3>
            <p className="text-xs md:text-sm font-normal text-stone-800 mb-3">
              Прочитайте информацию перед бронированием съемки
            </p>
            <div className="space-y-1.5 text-xs md:text-sm font-light text-stone-700 leading-relaxed">
              <p>Срок обработки фотографий — до 2-х недель.</p>
              <p>Оплата производится в полном объеме в день съемки.</p>
              <p>
                Конфиденциальность съемки обсуждается на этапе разработки съемки
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Форма обратной связи */}
      <div className="border-t border-stone-200/70 w-full px-6">
        <FeedBack />
      </div>
    </main>
  );
}
