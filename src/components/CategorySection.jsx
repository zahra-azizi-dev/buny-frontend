"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const categories = [
  { name: "Toys", image: "/icons/category-1 (1).jpg", slug: "toys" },
  { name: "Boys", image: "/icons/category-2.jpg", slug: "boys" },
  { name: "Girls", image: "/icons/slider-7.jpg", slug: "girls" },
  { name: "Baby", image: "/icons/category-4.jpg", slug: "baby" },
];

export default function CategorySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  useEffect(() => {
    const observ = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) {
      observ.observe(sectionRef.current);
    }
    return () => observ.disconnect();
  }, []);
  return (
    <div
      ref={sectionRef}
      className={`relative grid grid-cols-2 gap-4 overflow-hidden bg-[#F3F3F3] px-4 py-10 transition-all duration-1000 md:grid-cols-3 md:gap-6 md:px-8 md:py-16 lg:flex ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div
        className={`absolute left-0 z-0 hidden transition-all duration-1000 delay-1000 md:block ${
          isVisible ? "top-[-10px] opacity-100" : "top-[50px] opacity-0"
        }`}
      >
        <Image src="/icons/teddy-3.png" alt="" width={150} height={150} />
      </div>

      <div className="relative z-10 col-span-2 flex flex-col items-center justify-center gap-4 rounded-t-[120px] bg-[#F2E1E5] px-6 py-12 text-center md:col-span-3 md:rounded-t-[180px] md:py-16 lg:w-1/5 lg:rounded-t-[225px]">
        <h3 className="text-xl font-[Fredoka] font-medium md:text-2xl">
          All set for adventure!
        </h3>
        <Link
          href="/shop"
          className="rounded-full border bg-[#7ca386] px-8 py-2 text-sm text-white"
        >
          Shop Now
        </Link>
      </div>

      {categories.map((val) => (
        <Link
          href={`/shop?category=${val.slug}`}
          key={val.name}
          className="relative z-10 h-[260px] overflow-hidden rounded-t-[100px] sm:h-[320px] md:rounded-t-[140px] lg:h-[400px] lg:w-1/5 lg:rounded-t-[225px]"
        >
          <Image
            src={val.image}
            alt={val.name}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <div className="absolute inset-0 -z-10 h-16 w-32 -translate-y-2 rounded-full bg-pink-200/60 blur-lg" />

            <p className="relative text-lg font-medium text-black md:text-xl">
              {val.name}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}