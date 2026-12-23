import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShootCard from "@/components/portfolio-section/ShootCard";
import ShootCollage from "@/components/portfolio-section/ShootCollage";
import {
  getPortfolioCategory,
  getShoot,
  portfolioCategories,
} from "@/components/portfolio-section/shoots";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return portfolioCategories.flatMap((category) =>
    category.shoots.map((shoot) => ({
      category: category.slug,
      shoot: shoot.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[category]/[shoot]">): Promise<Metadata> {
  const { category, shoot } = await params;
  const currentCategory = getPortfolioCategory(category);
  const currentShoot = currentCategory && getShoot(currentCategory, shoot);

  if (!currentCategory || !currentShoot) {
    return { title: "Портфолио — Юлия Каспарова" };
  }

  return {
    title: `${currentShoot.title} — ${currentCategory.title} — Юлия Каспарова`,
    description: `${currentCategory.title}: фотосессия «${currentShoot.title}» в Санкт-Петербурге.`,
  };
}

export default function ShootPage({
  params,
}: PageProps<"/portfolio/[category]/[shoot]">) {
  return (
    <main className="w-full bg-white py-10 md:py-14">
      <Suspense
        fallback={<div className="mx-auto min-h-[60vh] w-full max-w-6xl px-6" />}
      >
        <ShootContent params={params} />
      </Suspense>
    </main>
  );
}

async function ShootContent({
  params,
}: Pick<PageProps<"/portfolio/[category]/[shoot]">, "params">) {
  const { category, shoot } = await params;
  const currentCategory = getPortfolioCategory(category);
  const currentShoot = currentCategory && getShoot(currentCategory, shoot);

  if (!currentCategory || !currentShoot) {
    notFound();
  }

  const otherShoots = currentCategory.shoots.filter(
    (item) => item.id !== currentShoot.id,
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      {/* Заголовок скрыт: на макете сверху сразу идёт коллаж */}
      <h1 className="sr-only">{currentShoot.title}</h1>

      <div className="mx-auto max-w-4xl">
        <ShootCollage photos={currentShoot.photos ?? []} title={currentShoot.title} />
      </div>

      {otherShoots.length > 0 && (
        <section
          aria-label={`Другие фотосессии: ${currentCategory.title}`}
          className="mt-16 md:mt-20"
        >
          <h2 className="mb-10 text-center text-[13px] font-light tracking-[0.18em] text-stone-700 uppercase md:mb-12">
            {currentCategory.title}
          </h2>

          <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 md:gap-x-14 lg:grid-cols-3">
            {otherShoots.map((item) => (
              <ShootCard
                key={item.id}
                title={item.title}
                imageSrc={item.imageSrc}
                href={`/portfolio/${currentCategory.slug}/${item.id}`}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
