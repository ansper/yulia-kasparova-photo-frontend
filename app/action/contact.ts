'use server';

export interface FormState {
    success: boolean;
    message: string;
}

export async function sendContactForm(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const name = formData.get('name')?.toString().trim();
    const contact = formData.get('contact')?.toString().trim();
    const message = formData.get('message')?.toString().trim();

    // Простая проверка обязательных полей
    if (!name || !contact) {
        return {
        success: false,
        message: 'Пожалуйста, укажите имя и телефон или email.',
        };
    }

    try {
        // Здесь будет отправка в Telegram / на почту / в CRM
        console.log('Новая заявка с сайта:', { name, contact, message });

        return {
            success: true,
            message: 'Спасибо! Ваше сообщение отправлено, я скоро свяжусь с вами.',
        };
    } catch (error) {
        return {
            success: false,
            message: 'Произошла ошибка при отправке. Попробуйте позже.',
        };
    }
}