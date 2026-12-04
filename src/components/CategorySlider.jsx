"use client";
import "swiper/css";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
export default function CategorySlider({ categories }) {
  return (
    <div className="mx-auto mt-6 flex w-full max-w-[780px] items-center gap-1 px-2 sm:mt-8 sm:gap-3 sm:px-4 md:mt-10 md:gap-6 md:px-0">
      <button
        aria-label="Previous"
        className="category-prev shrink-0 [&.swiper-button-disabled]:opacity-30"
      >
        <ArrowLeft
          className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8"
          strokeWidth={1.5}
        />
      </button>

      <Swiper
        className="min-w-0 flex-1"
        modules={[Navigation]}
        navigation={{ prevEl: ".category-prev", nextEl: ".category-next" }}
        slidesPerView={2}
        spaceBetween={8}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 12,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 16,
          },
        }}
      >
        {categories.map((category) => {
          return (
            <SwiperSlide key={category.id}>
              <Link
                href={`/shop?category=${encodeURIComponent(category.slug)}`}
                scroll={false}
                className="group flex flex-col items-center gap-2 sm:gap-3"
              >
                <div className="rounded-full border-2 border-transparent p-1 transition-colors group-hover:border-[#719378] sm:p-1.5">
                  <Image
                    src={category.image_url}
                    alt={category.name}
                    width={120}
                    height={120}
                    className="h-[68px] w-[68px] rounded-full object-cover sm:h-[84px] sm:w-[84px] md:h-[120px] md:w-[120px]"
                  />
                </div>
                <span className="text-center text-xs sm:text-sm md:text-base">
                  {category.name}
                </span>
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <button
        aria-label="Next"
        className="category-next shrink-0 [&.swiper-button-disabled]:opacity-30"
      >
        <ArrowRight
          className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8"
          strokeWidth={1.5}
        />
      </button>
    </div>
  );
}
