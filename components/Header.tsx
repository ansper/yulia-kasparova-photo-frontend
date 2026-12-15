'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { label: "Главная", href: "/" },
    { label: "Обо мне", href: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xs">
      <div className="relative mx-auto flex w-full max-w-7xl items-center px-6 py-4 border-b border-stone-200/60 text-[11px] tracking-[0.18em] uppercase font-light">
        {/* Соцсети слева */}
        <div className="flex items-center gap-5 text-stone-600">
          <a href="#" className="hover:text-black transition-colors">
            WA
          </a>
          <a href="#" className="hover:text-black transition-colors">
            TG
          </a>
          <a href="#" className="hover:text-black transition-colors">
            IG
          </a>
        </div>

        {/* Навигация строго по центру */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === "/"
                ? "text-stone-400 cursor-default"
                : "text-stone-800 hover:text-black"
            }`}
          >
            Главная
          </Link>
          <span className="text-stone-300 font-extralight select-none">|</span>

          <Link
            href="/about"
            className={`transition-colors ${
              pathname === "/about"
                ? "text-stone-400 cursor-default"
                : "text-stone-800 hover:text-black"
            }`}
          >
            Обо мне
          </Link>
          <span className="text-stone-300 font-extralight select-none">|</span>

          <div className="relative group py-1">
            <span
              className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                pathname.startsWith("/portfolio")
                  ? "text-stone-400"
                  : "text-stone-800 group-hover:text-black"
              }`}
            >
              Портфолио
              <svg
                className="w-2.5 h-2.5 text-stone-700 transition-transform duration-300 group-hover:rotate-180"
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
          <span className="text-stone-300 font-extralight select-none">|</span>

          <Link
            href="/services"
            className={`transition-colors ${
              pathname === "/services"
                ? "text-stone-400 cursor-default"
                : "text-stone-800 hover:text-black"
            }`}
          >
            Услуги
          </Link>
          <span className="text-stone-300 font-extralight select-none">|</span>

          <Link
            href="/reviews"
            className={`transition-colors ${
              pathname === "/reviews"
                ? "text-stone-400 cursor-default"
                : "text-stone-800 hover:text-black"
            }`}
          >
            Отзывы
          </Link>
        </nav>
      </div>
    </header>
  );
}


