'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isImmersivePortfolioPath } from "@/components/portfolio-section/shoots";

export default function Header() {
  const pathname = usePathname();
  // На страницах категорий с hero-блоком шапка прозрачная и накладывается на фото
  const immersive = isImmersivePortfolioPath(pathname);

  const navLinkClasses = (href: string) =>
    `transition-colors ${
      pathname === href
        ? immersive
          ? "text-white/60 cursor-default"
          : "text-stone-400 cursor-default"
        : immersive
          ? "text-white hover:text-white/70"
          : "text-stone-800 hover:text-black"
    }`;

  const separatorClasses = `font-extralight select-none ${
    immersive ? "text-white/40" : "text-stone-300"
  }`;

  const navItems = [
    { label: "Главная", href: "/" },
    { label: "Обо мне", href: "/about" },
  ];

  return (
    <header
      className={
        immersive
          ? "absolute top-0 left-0 z-50 w-full bg-transparent"
          : "sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xs"
      }
    >
      <div
        className={`relative mx-auto flex w-full max-w-7xl items-center px-6 py-4 border-b text-[11px] tracking-[0.18em] uppercase font-light ${
          immersive ? "border-white/25" : "border-stone-200/60"
        }`}
      >
        {/* Соцсети слева */}
        <div
          className={`flex items-center gap-5 ${
            immersive ? "text-white/85" : "text-stone-600"
          }`}
        >
          <a
            href="#"
            className={`transition-colors ${
              immersive ? "hover:text-white" : "hover:text-black"
            }`}
          >
            WA
          </a>
          <a
            href="#"
            className={`transition-colors ${
              immersive ? "hover:text-white" : "hover:text-black"
            }`}
          >
            TG
          </a>
          <a
            href="#"
            className={`transition-colors ${
              immersive ? "hover:text-white" : "hover:text-black"
            }`}
          >
            IG
          </a>
        </div>

        {/* Навигация строго по центру */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6">
          <Link href="/" className={navLinkClasses("/")}>
            Главная
          </Link>
          <span className={separatorClasses}>|</span>

          <Link href="/about" className={navLinkClasses("/about")}>
            Обо мне
          </Link>
          <span className={separatorClasses}>|</span>

          <div className="relative group py-1">
            <span
              className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                pathname.startsWith("/portfolio")
                  ? immersive
                    ? "text-white/60"
                    : "text-stone-400"
                  : immersive
                    ? "text-white group-hover:text-white/70"
                    : "text-stone-800 group-hover:text-black"
              }`}
            >
              Портфолио
              <svg
                className={`w-2.5 h-2.5 transition-transform duration-300 group-hover:rotate-180 ${
                  immersive ? "text-white" : "text-stone-700"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>

            {/* Выпадающий список с плавной анимацией появления */}
            <div className="invisible opacity-0 translate-y-1.5 scale-95 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 ease-out absolute left-1/2 -translate-x-1/2 top-full pt-2 min-w-[200px] z-50">
              <div className="bg-white/95 backdrop-blur-md border border-stone-200/80 shadow-lg py-2 flex flex-col text-center">
                <Link
                  href="/portfolio/love-story"
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase text-stone-700 hover:text-black hover:bg-stone-50 transition-colors whitespace-nowrap"
                >
                  Love story
                </Link>
                <Link
                  href="/portfolio/family"
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase text-stone-700 hover:text-black hover:bg-stone-50 transition-colors whitespace-nowrap"
                >
                  Семейные истории
                </Link>
                <Link
                  href="/portfolio/wedding"
                  className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase text-stone-700 hover:text-black hover:bg-stone-50 transition-colors whitespace-nowrap"
                >
                  Свадебные съемки
                </Link>
              </div>
            </div>
          </div>
          <span className={separatorClasses}>|</span>

          <Link href="/services" className={navLinkClasses("/services")}>
            Услуги
          </Link>
          <span className={separatorClasses}>|</span>

          <Link href="/reviews" className={navLinkClasses("/reviews")}>
            Отзывы
          </Link>
        </nav>
      </div>
    </header>
  );
}


