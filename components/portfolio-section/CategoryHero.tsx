import Image from "next/image";
import BlockLogo from "@/components/Logo";
import type { PortfolioHeroCta } from "./shoots";

// Якорь коллажа под hero — стрелка вниз прокручивает к нему
export const CATEGORY_PHOTOS_ANCHOR_ID = "category-photos";

interface CategoryHeroProps {
  imageSrc: string;
  title: string;
  cta: PortfolioHeroCta;
}

export default function CategoryHero({ imageSrc, title, cta }: CategoryHeroProps) {
  return (
    <section className="relative flex h-svh min-h-[560px] w-full flex-col items-center overflow-hidden bg-stone-900">
      <Image
        src={imageSrc}
        alt={title}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Лёгкое затемнение, чтобы белые элементы читались поверх фото */}
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full flex-col items-center">
        {/* Логотип поверх фото: в layout для этого маршрута он скрыт (см. SiteLogo) */}
        <div className="pt-10 md:pt-14">
          <BlockLogo variant="light" />
        </div>

        <div className="mt-auto flex flex-col items-center gap-7 pb-8 md:gap-8 md:pb-10">
          <a
            href={cta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/80 bg-black/15 px-7 py-3.5 text-[11px] font-light tracking-[0.18em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:px-8"
          >
            <svg
              className="h-3.5 w-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.97 9.28c-.15.65-.53.81-1.08.5l-3.03-2.23-1.46 1.41c-.16.16-.3.3-.61.3l.22-3.09 5.63-5.09c.24-.22-.05-.34-.38-.13l-6.96 4.38-3-.94c-.65-.2-.66-.65.14-.96l11.73-4.52c.54-.2 1.02.13.82.96z" />
            </svg>
            <span>{cta.label}</span>
          </a>

          {/* Стрелка вниз — прокручивает к коллажу */}
          <a
            href={`#${CATEGORY_PHOTOS_ANCHOR_ID}`}
            aria-label="Прокрутить к фотографиям"
            className="text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
                d="M12 4v16m0 0l-6-6m6 6l6-6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
