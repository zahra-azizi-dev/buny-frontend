"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mount, setMount] = useState(false);
  useEffect(() => {
    const time = setTimeout(() => {
      setMount(true);
    }, 900);
    return () => clearTimeout(time);
  }, [currentSlide]);
  useEffect(() => {
    const slider = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(slider);
  }, []);
  const slides = [
    {
      left: { main: "/icons/teddy (1).jpg", decor: "/icons/balloon.png" },
      center: "/icons/slider-7.jpg",
      right: { main: "/icons/boy.png", decor: "/icons/leaves.png" },
      title: ["simple", "and", "timeless"],
    },
    {
      left: { main: "/icons/slider25.png", decor: "/icons/balloon.png" },
      center: "/icons/slider-8.jpg",
      right: {
        main: "/icons/Product-Single-002-image-main.jpg",
        decor: "/icons/leaves.png",
      },
      title: ["Kids", "Deals,", "Sales"],
    },
  ];

  const slide = slides[currentSlide];
  const nextSlide = () => {
    setMount(false);
    setCurrentSlide((val) => (val + 1) % slides.length);
  };

  const prevSlide = () => {
    setMount(false);
    setCurrentSlide((val) => (val - 1 + slides.length) % slides.length);
  };

  const titleBase =
    "font-[Fredoka] text-center text-4xl leading-[1.1] text-black transition-all duration-500 sm:text-5xl lg:text-7xl";

  return (
    <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden px-4 md:min-h-[700px] md:justify-between md:px-8">
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-30 -translate-y-1/2 md:left-6"
      >
        <ArrowLeft className="h-7 w-7 md:h-9 md:w-9" strokeWidth={1.5} />
      </button>

      <div
        key={currentSlide}
        className="flex w-full flex-1 items-center justify-center md:justify-between"
      >
        <div
          className={`relative hidden h-[480px] w-[30%] transition-all delay-100 duration-700 md:block lg:h-[600px] lg:w-[35%] ${
            mount ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
          }`}
        >
          <Image
            src={slide.left.main}
            alt="Teddy bear"
            width={500}
            height={600}
            className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 object-contain"
          />
          <Image
            src={slide.left.decor}
            alt=""
            width={50}
            height={50}
            className={`absolute left-[75%] top-[15%] object-contain transition-all delay-500 duration-500 ${
              mount ? "opacity-100 scale-100" : "opacity-0 scale-0"
            }`}
          />
        </div>

        <div
          className={`relative z-10 h-[460px] w-[260px] transition-all delay-300 duration-700 sm:w-[300px] md:h-[480px] md:w-[36%] lg:h-[580px] lg:w-[25%] ${
            mount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-t-[130px] md:rounded-t-[225px]">
            <Image
              src={slide.center}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 36vw, 300px"
              alt="Simple and timeless"
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center lg:static lg:block">
            <h2
              className={`${titleBase} lg:absolute lg:left-10 lg:top-[38%] lg:w-[90%] lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                mount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "700ms" }}
            >
              {slide.title[0]}
            </h2>
            <h3
              className={`${titleBase} lg:absolute lg:left-56 lg:top-[38%] lg:w-[90%] lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                mount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "850ms" }}
            >
              {slide.title[1]}
            </h3>
            <h4
              className={`${titleBase} lg:absolute lg:-right-72 lg:top-75 lg:w-[90%] lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                mount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "1000ms" }}
            >
              {slide.title[2]}
            </h4>
          </div>

          <Link
            href="/shop"
            className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#7ca386] px-10 py-3 text-sm text-white md:bottom-12 lg:bottom-24 lg:px-16"
          >
            Shop Now
          </Link>
        </div>

        {/* راست (از تبلت به بالا) */}
        <div
          className={`relative hidden h-[480px] w-[30%] transition-all delay-100 duration-700 md:block lg:h-[600px] lg:w-[35%] ${
            mount ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
          }`}
        >
          <Image
            src={slide.right.decor}
            alt=""
            width={20}
            height={20}
            className={`absolute right-[80%] top-[15%] z-30 object-contain transition-all delay-500 duration-500 ${
              mount ? "opacity-100 scale-100" : "opacity-0 scale-0"
            }`}
          />
          <Image
            src={slide.right.main}
            alt="Boy"
            width={500}
            height={600}
            className="absolute bottom-0 left-1/2 z-10 h-full w-auto -translate-x-1/2 object-contain"
          />
        </div>
      </div>

      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-30 -translate-y-1/2 md:right-6"
      >
        <ArrowRight className="h-7 w-7 md:h-9 md:w-9" strokeWidth={1.5} />
      </button>
    </div>
  );
}
