'use client';

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-100 py-12 px-4 text-center">
            <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
                {/* Соцсети и быстрая связь */}
                <div className="flex gap-6 text-sm text-gray-600">
                <a
                    href="https://t.me/yulchanskiiiy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black transition-colors"
                >
                    Telegram
                </a>
                <a
                    href="https://vk.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black transition-colors"
                >
                    ВКонтакте
                </a>
                <a
                    href="tel:+79990000000"
                    className="hover:text-black transition-colors"
                >
                    +7 (999) 000-00-00
                </a>
                </div>

                {/* Правовая информация (обязательно при наличии формы на сайте) */}
                {/* <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-400">
                <Link href="/privacy" className="underline hover:text-gray-600">
                    Политика конфиденциальности
                </Link>
                <span>Самозанятая Каспарова Юлия (ИНН 000000000000)</span>
                </div> */}

                {/* Копирайт */}
                <p className="text-xs text-gray-400 mt-2">
                © 2026 Юлия Каспарова. Все права защищены.
                </p>
            </div>
        </footer>
    );
}