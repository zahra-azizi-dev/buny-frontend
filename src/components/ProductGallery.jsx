
"use client";
import { useState } from "react";
import Image from "next/image";
import React from "react";
import ZoomImage from "./ZoomImage";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useProductView } from "@/context/ProductViewProvider";

export default function ProductGallery({ images, name }) {
  const { selectedIndex, setSelectedIndex } = useProductView();

  if (images.length === 0)
    return (
      <div className="flex aspect-[4/5] w-full items-center justify-center bg-[#f3f3f3] text-gray-400">
        No Image
      </div>
    );

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
      <div className="flex w-full shrink-0 flex-row gap-2 overflow-x-auto pb-1 sm:w-[85px] sm:flex-col sm:gap-3 sm:overflow-x-visible sm:pb-0 md:w-[100px] lg:w-[110px]">
        {images.map((img, index) => {
          return (
            <button
              key={img.image_url}
              onClick={() => setSelectedIndex(index)}
              className={`relative aspect-[4/5] w-[65px] shrink-0 overflow-hidden border-2 bg-[#f3f3f3] sm:w-full ${
                index === selectedIndex
                  ? "border-black"
                  : "border-transparent"
              }`}
            >
              <Image
                src={img.image_url}
                alt={name}
                fill
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      <div className="relative aspect-[4/5] w-full flex-1 bg-[#f3f3f3]">
        <ZoomImage src={images[selectedIndex].image_url} alt={name} />
      </div>
    </div>
  );
}
