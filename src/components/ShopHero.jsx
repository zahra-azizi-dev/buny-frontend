
import Image from "next/image";
import CategorySlider from "@/components/CategorySlider";
import { ChevronRight } from "lucide-react";

export default function ShopHero({ categories }) {
  return (
    <section className="relative h-[350px] overflow-hidden bg-[url('/icons/bg-breadcrumb.jpg')] bg-cover bg-center sm:h-[380px] md:h-[410px]">
      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center justify-center px-4 pt-8 sm:px-6 sm:pt-10">
        <h1 className="text-center font-[Fredoka] text-4xl font-medium text-[#222] sm:text-5xl">
          Shop
        </h1>

        <nav className="mt-3 flex items-center gap-2 text-base text-[#222] sm:mt-4 sm:text-lg">
          <span className="font-[Fredoka]">Home</span>
          <ChevronRight size={16} />
          <span className="font-[Fredoka]">Shop</span>
        </nav>

        <CategorySlider categories={categories} />
      </div>
    </section>
  );
}
