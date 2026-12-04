
"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import Slider from "rc-slider";
import { SlidersVertical } from "lucide-react";
import "rc-slider/assets/index.css";
import { motion, AnimatePresence } from "motion/react";
import React from "react";

export default function ShopSidebar({
  colors,
  categories,
  lowestPrice,
  highestPrice,
  brands,
  sizes,
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selected = searchParams.get("color")?.split(",").filter(Boolean) ?? [];
  const selectedCategory = searchParams.get("category");
  const [minValue, setMinValue] = useState(lowestPrice);
  const [maxValue, setMaxValue] = useState(highestPrice);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isClipped, setIsClipped] = useState(false);
  const [openSections, setOpenSections] = useState({
    color: false,
    category: false,
    price: false,
    brands: false,
    sizes: false,
  });

  const toggleSection = (name) => {
    setOpenSections((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const setParam = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`?${params.toString()}`);
  };

  const headerClass = (isOpen) =>
    `flex w-full items-center justify-between rounded-full border border-gray-200 px-3 py-2 text-sm transition-colors sm:px-5 sm:text-base ${
      isOpen ? "bg-gray-100" : "bg-white"
    }`;

  const dropdownClass =
    "ml-0 absolute top-full z-10 mt-2 w-full min-w-0 bg-white p-3 shadow-lg sm:ml-[10px] sm:p-4";

  const arrow = (isOpen) => (
    <span
      className={`text-xs transition-transform ${isOpen ? "rotate-180" : ""}`}
    >
      ▼
    </span>
  );

  function handleFilterClick() {
    setIsClipped(true);
    setIsFilterOpen(!isFilterOpen);
  }

  const hasOpenSection = Object.values(openSections).some(Boolean);
  const handleReset = () => {
    router.push("?");
    setMaxValue(highestPrice);
    setMinValue(lowestPrice);
    setOpenSections({
      color: false,
      category: false,
      price: false,
      brands: false,
      sizes: false,
    });
  };
  const hasActiveFilter = searchParams.toString() !== "";

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 pt-6 sm:gap-3 sm:pt-10">
        <button
          onClick={() => handleFilterClick()}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
            isFilterOpen
              ? "border-[#719378] bg-[#719378] text-white hover:bg-[#719378] hover:text-amber-50"
              : "border-black bg-white text-black"
          }`}
        >
          <SlidersVertical size={20} />
        </button>

        {hasActiveFilter && (
          <button
            onClick={handleReset}
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs transition-colors hover:bg-[#719378] hover:text-amber-50 sm:h-12 sm:w-12 sm:text-sm ${
              isFilterOpen
                ? "border-[#719378] bg-[#719378] text-white"
                : "border-gray-200 bg-white text-black"
            }`}
          >
            Reset
          </button>
        )}
      </div>

      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 ${
              isClipped ? "overflow-hidden" : ""
            }`}
            onAnimationComplete={() => setIsClipped(false)}
          >
            <div className="relative min-w-0">
              <button
                onClick={() => toggleSection("color")}
                className={headerClass(openSections.color)}
              >
                Color {arrow(openSections.color)}
              </button>

              {openSections.color && (
                <div className={`${dropdownClass} flex flex-wrap gap-2 sm:gap-3`}>
                  {colors.map((color) => {
                    const hex = color.color_hex.replace("#", "");
                    const isSelected = selected.includes(hex);
                    return (
                      <button
                        key={color.color_hex}
                        type="button"
                        aria-label={color.color_name}
                        title={color.color_name}
                        style={{ backgroundColor: color.color_hex }}
                        className={`h-7 w-7 rounded-full border border-gray-300 sm:h-8 sm:w-8 ${
                          isSelected ? "ring-2 ring-black ring-offset-2" : ""
                        }`}
                        onClick={() => {
                          const newList = isSelected
                            ? selected.filter((item) => item !== hex)
                            : [...selected, hex];
                          const params = new URLSearchParams(
                            searchParams.toString(),
                          );
                          if (newList.length === 0) params.delete("color");
                          else params.set("color", newList.join(","));
                          router.push(`?${params.toString()}`);
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                onClick={() => toggleSection("category")}
                className={headerClass(openSections.category)}
              >
                Categories {arrow(openSections.category)}
              </button>

              {openSections.category && (
                <div className={`${dropdownClass} flex flex-col gap-2`}>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setParam("category", category.slug)}
                      className={`text-left text-sm text-gray-600 hover:text-black sm:text-base ${
                        selectedCategory === category.slug
                          ? "font-semibold text-black"
                          : ""
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                onClick={() => toggleSection("price")}
                className={headerClass(openSections.price)}
              >
                Price {arrow(openSections.price)}
              </button>

              {openSections.price && (
                <div className={`${dropdownClass} px-4 sm:px-6`}>
                  <Slider
                    range
                    min={lowestPrice}
                    max={highestPrice}
                    value={[minValue, maxValue]}
                    onChange={(val) => {
                      setMinValue(val[0]);
                      setMaxValue(val[1]);
                    }}
                    onChangeComplete={(val) => {
                      const params = new URLSearchParams(
                        searchParams.toString(),
                      );
                      params.set("minPrice", val[0]);
                      params.set("maxPrice", val[1]);
                      router.push(`?${params.toString()}`);
                    }}
                  />

                  <p className="mt-3 text-xs text-gray-600 sm:text-sm">
                    ${minValue} - ${maxValue}
                  </p>
                </div>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                onClick={() => toggleSection("brands")}
                className={headerClass(openSections.brands)}
              >
                Brands {arrow(openSections.brands)}
              </button>

              {openSections.brands && (
                <div className={`${dropdownClass} flex flex-col gap-2`}>
                  {brands.map((brand) => (
                    <button
                      key={brand.id}
                      onClick={() => setParam("brand", brand.name)}
                      className="text-left text-sm text-gray-600 hover:text-black sm:text-base"
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                onClick={() => toggleSection("sizes")}
                className={headerClass(openSections.sizes)}
              >
                Sizes {arrow(openSections.sizes)}
              </button>

              {openSections.sizes && (
                <div className={`${dropdownClass} flex flex-wrap gap-2`}>
                  {sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setParam("size", s.name)}
                      className="rounded-full border border-gray-300 px-3 py-1 text-xs hover:bg-gray-100 sm:px-4 sm:text-sm"
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
