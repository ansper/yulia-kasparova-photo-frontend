'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from 'swiper/modules';
import Image from "next/image";

import 'swiper/css';
import 'swiper/css/navigation';

interface SlideItem {
    id: number;
    src: string;
    alt: string;
}

const slides: SlideItem[] = [
    { id: 1, src: '/images/slide-1.jpg', alt: 'слайд1'},
    { id: 2, src: '/images/slide-2.jpg', alt: 'слайд2'},
    { id: 3, src: '/images/slide-3.jpg', alt: 'слайд3'},
    { id: 4, src: '/images/slide-4.jpg', alt: 'слайд4'},
    { id: 5, src: '/images/slide-5.jpg', alt: 'слайд5'},
];

export default function Slider() {
    return (
        <section className="w-full overflow-hidden relative">
            <Swiper
                modules={[Navigation]}
                loop={true}
                centeredSlides={true}
                navigation={true}
                spaceBetween={16}
                slidesPerView={1.3}
                breakpoints={{
                    640: {
                        slidesPerView: 2.3,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 3.4,
                        spaceBetween: 24,
                    },
                }}
                className="w-full"
            >
            {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                    <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden">
                        <Image
                            src={slide.src}
                            alt={slide.alt}
                            fill
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 30vw"
                            className="object-cover"
                        />
                    </div>
                </SwiperSlide>
            ))}
            </Swiper>
        </section>
    );
}