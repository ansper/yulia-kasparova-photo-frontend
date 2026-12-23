'use server';

export interface ReviewFormState {
    success: boolean;
    message: string;
}

const MAX_PHOTO_SIZE = 10 * 1024 * 1024;

export async function sendReviewForm(
    prevState: ReviewFormState,
    formData: FormData
): Promise<ReviewFormState> {
    const authorName = formData.get('authorName')?.toString().trim();
    const socialUrl = formData.get('socialUrl')?.toString().trim();
    const text = formData.get('text')?.toString().trim();
    const photo = formData.get('photo');

    // Простая проверка обязательных полей
    if (!authorName || !text) {
        return {
            success: false,
            message: 'Пожалуйста, укажите имя и текст отзыва.',
        };
    }

    // Фото необязательно: если выбрано — проверяем тип и размер
    if (photo instanceof File && photo.size > 0) {
        if (photo.type && !photo.type.startsWith('image/')) {
            return {
                success: false,
                message: 'Фото должно быть изображением.',
            };
        }

        if (photo.size > MAX_PHOTO_SIZE) {
            return {
                success: false,
                message: 'Фото должно быть не больше 10 МБ.',
            };
        }
    }

    try {
        // Здесь будет отправка отзыва в Telegram / на почту / в CRM
        console.log('Новый отзыв с сайта:', {
            authorName,
            socialUrl,
            text,
            photoName:
                photo instanceof File && photo.size > 0 ? photo.name : null,
        });

        return {
            success: true,
            message: 'Спасибо! Ваш отзыв отправлен.',
        };
    } catch {
        return {
            success: false,
            message: 'Произошла ошибка при отправке. Попробуйте позже.',
        };
    }
}
