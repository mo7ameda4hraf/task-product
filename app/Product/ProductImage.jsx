"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import ProductDetails from "./ProductDetails"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import photo1 from "../image/360_F_649571437_eo442p0EwFcdkUOoeocbdi7VKl4VWqRP-removebg-preview.png"
import photo2 from "../image/410555708_236d2355-ef94-45ae-b51b-8d4cfb1cdbf5-removebg-preview 1.png"
import photo3 from "../image/young-adult-man-wearing-hoodie-beanie 1.png"

const images = [
    photo3,photo2,photo1,photo2,photo3,
];


export default function ProductImage() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const visibleThumbs = 3;
    const extraCount = images.length - visibleThumbs;

    return (
        <div className="product flex container justify-between pt-10">
            <ProductDetails/>
            <div className="w-[320px] ">
            
            {/* الصورة الكبيرة */}
            <Swiper
                modules={[Navigation, Thumbs]}
                navigation
                thumbs={{ swiper: thumbsSwiper }}
                className="rounded-2xl"
            >
                {images.map((img, i) => (
                <SwiperSlide key={i}>
                    <div className="relative w-[200px] h-[300px]">
                    <Image
                        src={img}
                        alt="product"
                        fill
                        className="object-cover rounded-2xl"
                        priority={i === 0}
                    />
                    </div>
                </SwiperSlide>
                ))}
            </Swiper>

            {/* الصور الصغيرة */}
            <Swiper
                modules={[Thumbs]}
                onSwiper={setThumbsSwiper}
                spaceBetween={8}
                slidesPerView={4}
                watchSlidesProgress
                className="mt-4"
                >
                {images.slice(0, 3).map((img, i) => (
                    <SwiperSlide key={i}>
                    <div className="relative h-[70px] cursor-pointer rounded-lg overflow-hidden border">
                        <Image
                        src={img}
                        alt="thumb"
                        
                        className="object-cover"
                        />

                        {/* +2 Overlay */}
                        {i === 0 && extraCount > 0 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xl font-semibold">
                            +{extraCount}
                        </div>
                        )}
                    </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            </div>
        </div>
    );
}
