import React from "react";
import HeroSlider from "@/components/HeroSlider";
import CategorySection from "@/components/CategorySection";
import NewArrivals from "@/components/NewArrivals";
import ProductHotspot from "@/components/ProductHotspot";
import ProductBaseCategory from "@/components/ProductBaseCategory";
import Blogs from "@/components/Blogs";
import BrandSlider from "@/components/BrandSlider";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <CategorySection />
      <NewArrivals />
      <ProductHotspot />
      <ProductBaseCategory />
      <BrandSlider />
      <Blogs />
    </div>
  );
}
