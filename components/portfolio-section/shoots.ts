export type PortfolioCategorySlug = "love-story" | "family" | "wedding";

export interface ShootPhoto {
  // Путь к фото в public/images; пока не задан — на его месте заглушка
  src?: string;
  alt?: string;
}

export interface Shoot {
  // slug съёмки: /portfolio/[category]/[id]
  id: string;
  title: string;
  // Обложка для карточки в списках; пока не задана — заглушка
  imageSrc?: string;
  // Фото для коллажа на странице съёмки
  photos?: ShootPhoto[];
}

export interface PortfolioHeroCta {
  label: string;
  url: string;
}

export interface PortfolioCategory {
  slug: PortfolioCategorySlug;
  title: string;
  description: string;
  // Фон полноэкранного hero-блока в начале страницы категории
  heroImageSrc?: string;
  // Кнопка в hero-блоке (ведёт в Telegram)
  heroCta?: PortfolioHeroCta;
  // Коллаж на странице категории: если hero задан, выводится под ним вместо сетки съёмок
  photos?: ShootPhoto[];
  shoots: Shoot[];
}

export const portfolioCategories: PortfolioCategory[] = [
  {
    slug: "love-story",
    title: "Love story",
    description:
      "Love story фотосессии в Санкт-Петербурге: нежные, живые и атмосферные кадры для влюблённых.",
    shoots: [
      { id: "picnic-on-the-gulf", title: "Пикник на Финском заливе" },
      { id: "tenderness", title: "Нежность" },
      { id: "minimalism", title: "Минимализм" },
      { id: "new-year-mood", title: "Новогоднее настроение" },
      { id: "cozy-evening", title: "Уютный вечер" },
      { id: "autumn-in-the-forest", title: "Осень в лесу" },
    ],
  },
  {
    slug: "family",
    title: "Семейные истории",
    description:
      "Семейные фотосессии в Санкт-Петербурге: тёплые и искренние кадры для всей семьи.",
    shoots: [
      { id: "winter-tale", title: "Зимняя сказка" },
      { id: "autumn-mood", title: "Осеннее настроение" },
    ],
  },
  {
    slug: "wedding",
    title: "Свадебные съемки",
    description:
      "Свадебные фотосессии в Санкт-Петербурге: камерные свадьбы и съёмка свадебного дня.",
    heroImageSrc: "/images/faq-bride.jpg",
    heroCta: {
      label: "Узнать свободна ли моя дата",
      url: "https://t.me/yulchanskiiiy",
    },
    // Фото коллажа добавим позже — пока показываются заглушки
    photos: [],
    // Свадебные съёмки отдельными карточками добавим позже
    shoots: [],
  },
];

export function getPortfolioCategory(slug: string): PortfolioCategory | undefined {
  return portfolioCategories.find((category) => category.slug === slug);
}

export function getShoot(category: PortfolioCategory, shootId: string): Shoot | undefined {
  return category.shoots.find((shoot) => shoot.id === shootId);
}

// Маршруты категорий с hero-блоком: шапка накладывается на фото, логотип рендерится в hero
export function isImmersivePortfolioPath(pathname: string): boolean {
  return portfolioCategories.some(
    (category) =>
      Boolean(category.heroImageSrc) &&
      pathname === `/portfolio/${category.slug}`,
  );
}
