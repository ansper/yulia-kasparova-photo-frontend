import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] w-full flex-col items-center justify-center bg-white px-6 py-16 text-center">
      <h1 className="font-serif text-6xl font-light text-stone-900 md:text-8xl">
        404
      </h1>
      <h2 className="mt-4 text-xl font-light text-stone-800 md:text-2xl">
        Страница не найдена
      </h2>
      <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-stone-600">
        К сожалению, запрашиваемая страница не существует или была перемещена.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#9E8470] px-8 py-3.5 text-xs font-light uppercase tracking-widest text-white transition-colors hover:bg-[#8A725F]"
      >
        Вернуться на главную
      </Link>
    </main>
  );
}
