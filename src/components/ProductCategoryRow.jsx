
"use client";
import { useState } from "react";
import React from "react";
import ProductCard from "./ProductCard";
import ProductSlider from "./ProductSlider";
import Image from "next/image";

export default function ProductCategoryRow({ products, categories }) {
  const [selectCategory, setSelectCategory] = useState(null);

  const filterCategory = products.filter(
    (val) =>
      val.product_categories.some(
        (item) => item.categories.id === selectCategory,
      ) || selectCategory === null,
  );

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-start gap-2 overflow-x-auto px-2 pb-3 sm:mb-8 sm:justify-center sm:gap-5 md:gap-8 lg:gap-10">
        <button
          onClick={() => setSelectCategory(null)}
          className="relative isolate shrink-0 px-5 py-3 text-base font-medium sm:px-6 sm:py-3.5 sm:text-lg md:px-7 md:py-4 md:text-xl lg:px-8"
        >
          {selectCategory === null && (
            <Image
              src="/icons/ellipse.png"
              alt=""
              fill
              className="-z-10 object-contain"
            />
          )}
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectCategory(cat.id)}
            className="relative isolate shrink-0 px-5 py-3 text-base font-medium sm:px-6 sm:py-3.5 sm:text-lg md:px-7 md:py-4 md:text-xl lg:px-8"
          >
            {selectCategory === cat.id && (
              <Image
                src="/icons/ellipse.png"
                alt=""
                fill
                className="-z-10 object-contain"
              />
            )}
            {cat.name}
          </button>
        ))}
      </div>

      <ProductSlider
        products={filterCategory}
        key={selectCategory === null ? "null" : selectCategory}
      />
    </div>
  );
}
