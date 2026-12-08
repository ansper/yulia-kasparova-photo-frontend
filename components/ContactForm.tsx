'use client';

import { useActionState } from 'react';
import { sendContactForm, FormState } from '@/app/action/contact';

const initialState: FormState = {
    success: false,
    message: '',
};

export default function ContactForm() {
    const [state, formAction, isPending] = useActionState(
        sendContactForm,
        initialState
    );

    return (
        <form action={formAction} className="w-full max-w-lg flex flex-col gap-3">
            <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                required
                className="w-full bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#9E8470]"
            />

            <input
                type="text"
                name="contact"
                placeholder="Контактный телефон или email"
                required
                className="w-full bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#9E8470]"
            />

            <textarea
                name="message"
                placeholder="Ваше сообщение"
                rows={6}
                className="w-full bg-[#EFEFEF] px-5 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 resize-none focus:outline-none focus:ring-1 focus:ring-[#9E8470]"
            />

            <div className="mt-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-[#9E8470] hover:bg-[#8A725F] disabled:opacity-60 text-white text-xs tracking-wider uppercase px-10 py-4 rounded-full transition-colors cursor-pointer"
                    >
                    {isPending ? 'Отправка...' : 'Отправить'}
                </button>
            </div>

            {/* Уведомление об успехе или ошибке */}
            {state.message && (
                <p
                    className={`text-sm mt-2 ${
                    state.success ? 'text-green-700' : 'text-red-600'
                    }`}
                    >
                    {state.message}
                </p>
            )}
        </form>
    )
}