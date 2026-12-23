'use client';

import ContactForm from './ContactForm';

export default function FeedBack() {
    
    return (
        <section id="feedback" className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start py-20'>
            <div>
                <h2 className='text-3xl md:text-4xl font-light text-gray-900 mb-5'>Связаться со мной</h2>
                <p className='text-sm text-gray-600 leading-relaxed'>Для связи со мной заполните контактную форму на сайте и я отвечу вам в ближайшее время. Или позвоните по номеру.</p>
            </div>
            <div className="w-full">
                <ContactForm />
            </div>   
        </section>
    );
}