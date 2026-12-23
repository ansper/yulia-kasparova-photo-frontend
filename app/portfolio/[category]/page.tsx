import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHero, {
  CATEGORY_PHOTOS_ANCHOR_ID,
} from "@/components/portfolio-section/CategoryHero";
import ShootCard from "@/components/portfolio-section/ShootCard";
import ShootCollage from "@/components/portfolio-section/ShootCollage";
import {
  getPortfolioCategory,
  portfolioCategories,
} from "@/components/portfolio-section/shoots";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return portfolioCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[category]">): Promise<Metadata> {
  const { category } = await params;
  const currentCategory = getPortfolioCategory(category);

  if (!currentCategory) {
    return { title: "Портфолио — Юлия Каспарова" };
  }

  return {
    title: `${currentCategory.title} — Юлия Каспарова`,
    description: currentCategory.description,
  };
}

export default function PortfolioCategoryPage({
  params,
}: PageProps<"/portfolio/[category]">) {
  return (
    <main className="w-full bg-white">
      <Suspense
        fallback={<div className="mx-auto min-h-[60vh] w-full max-w-6xl px-6" />}
      >
        <PortfolioCategoryContent params={params} />
      </Suspense>
    </main>
  );
}

async function PortfolioCategoryContent({
  params,
}: Pick<PageProps<"/portfolio/[category]">, "params">) {
  const { category } = await params;
  const currentCategory = getPortfolioCategory(category);

  if (!currentCategory) {
    notFound();
  }

  const heroCta = currentCategory.heroCta;

  // Категория с hero-блоком (свадьбы): фото во весь экран с кнопкой, ниже — коллаж
  if (currentCategory.heroImageSrc && heroCta) {
    return (
      <>
        <h1 className="sr-only">{currentCategory.title}</h1>

        <CategoryHero
          imageSrc={currentCategory.heroImageSrc}
          title={currentCategory.title}
          cta={heroCta}
        />

        <section
          id={CATEGORY_PHOTOS_ANCHOR_ID}
          aria-label={`Фотографии: ${currentCategory.title}`}
          className="mx-auto w-full max-w-4xl px-6 py-12 md:py-16"
        >
          <ShootCollage
            photos={currentCategory.photos ?? []}
            title={currentCategory.title}
          />
        </section>
      </>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
      {/* Заголовок скрыт: на макете страница состоит только из сетки карточек */}
      <h1 className="sr-only">{currentCategory.title}</h1>

      {currentCategory.shoots.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 md:gap-x-14 lg:grid-cols-3">
          {currentCategory.shoots.map((shoot) => (
            <ShootCard
              key={shoot.id}
              title={shoot.title}
              imageSrc={shoot.imageSrc}
              href={`/portfolio/${currentCategory.slug}/${shoot.id}`}
            />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm font-light text-stone-500">
          Фотографии этой съёмки скоро появятся здесь.
        </p>
      )}
    </div>
  );
}
