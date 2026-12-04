
"use client";
import ProductCard from "./ProductCard";
import React from "react";
import "swiper/css";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProductSlider({ products }) {
  return (
    <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3 md:gap-6">
      <button className="product-prev shrink-0 [&.swiper-button-disabled]:opacity-30">
        <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" strokeWidth={1.5} />
      </button>
      <Swiper
        className="min-w-0 flex-1"
        modules={[Navigation]}
        navigation={{ prevEl: ".product-prev", nextEl: ".product-next" }}
        slidesPerView={2}
        spaceBetween={10}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 16,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 24,
          },
        }}
      >
        {products.map((val) => {
          return (
            <SwiperSlide key={val.id}>
              <ProductCard product={val} />
            </SwiperSlide>
          );
        })}
      </Swiper>
      <button className="product-next shrink-0 [&.swiper-button-disabled]:opacity-30">
        <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" strokeWidth={1.5} />
      </button>
    </div>
  );
}
