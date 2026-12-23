import Link from "next/link";
import { Playfair_Display, Manrope } from "next/font/google";

const logoTitleFont = Playfair_Display({
  subsets: ["cyrillic", "latin"],
  weight: ["700", "800"],
  style: ["normal", "italic"],
});

const logoSubtitleFont = Manrope({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500"],
});

interface BlockLogoProps {
  // "light" — белая версия для тёмного фона (hero-блок)
  variant?: "dark" | "light";
}

export default function BlockLogo({ variant = "dark" }: BlockLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-stone-900";
  const subtitleColor =
    variant === "light" ? "text-white/85" : "text-stone-600";

  return (
    <div className="w-full flex flex-col items-center justify-center py-10">
      <Link
        href="/"
        className={`${logoTitleFont.className} text-4xl md:text-5xl font-bold italic tracking-tight ${titleColor} hover:opacity-80 transition`}
      >
        Юлия Каспарова
      </Link>
      <span
        className={`${logoSubtitleFont.className} text-[11px] tracking-[0.25em] font-medium ${subtitleColor} uppercase mt-1.5`}
      >
        Снимаю с любовью
      </span>
    </div>
  );
}
