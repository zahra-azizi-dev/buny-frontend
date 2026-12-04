"use client";

import { useShop } from "@/context/ShopProvider";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useState, useEffect } from "react";
import React from "react";

export default function SearchPanel() {
  const { isSearchPanelOpen, setIsSearchPanelOpen } = useShop();
  const [results, setResults] = useState([]);
  const [searchedText, setSearchedText] = useState("");
  const [Written, setWritten] = useState("");

  useEffect(() => {
    if (Written.length < 2) {
      setResults([]);
      setSearchedText("");
      return;
    }
    let cancelled = false;
    async function Sup() {
      const { data, error } = await supabase
        .from("products")
        .select(
          `
          id,
          name,
          slug,
          price,
          sale_price,
          product_images (
            image_url,
            sort_order
          )
        `,
        )
        .ilike("name", `%${Written}%`);
      if (!cancelled) {
        if (error) {
          console.error(error);
        }
        setResults(data ?? []);
        setSearchedText(Written);
      }
    }

    Sup();
    return () => {
      cancelled = true;
    };
  }, [Written]);

  function empty() {
    setIsSearchPanelOpen(false);
    setWritten("");
  }

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-y-auto bg-white/70 backdrop-blur-[3px] transition-all duration-300 ${
        isSearchPanelOpen ? "opacity-100" : "invisible opacity-0"
      }`}
    >
      <div
        className={`absolute left-0 right-0 top-0 max-h-[100dvh] overflow-y-auto bg-white shadow-[0_12px_40px_rgba(80,90,90,0.12)] transition-transform duration-300 ease-out ${
          isSearchPanelOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-10 lg:px-16">
          <div className="flex items-center justify-between py-4 sm:py-6 md:py-7">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full sm:h-11 sm:w-11"
                style={{ backgroundColor: "#C4CDCE" }}
              >
                <span className="text-lg sm:text-xl">⌕</span>
              </div>

              <div>
                <p
                  className="text-[10px] font-[Fredoka] uppercase tracking-[0.15em] sm:text-xs sm:tracking-[0.2em]"
                  style={{ color: "#DB915F" }}
                >
                  Find your favorite
                </p>

                <h2 className="mt-0.5 text-xl font-[Fredoka] font-semibold text-[#333D3E] sm:mt-1 sm:text-2xl">
                  Search
                </h2>
              </div>
            </div>

            <button
              onClick={() => empty()}
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C4CDCE]/40 text-lg text-[#596365] transition hover:bg-[#DB915F]/15 hover:text-[#DB915F] sm:h-10 sm:w-10 sm:text-xl"
            >
              ×
            </button>
          </div>

          <div className="pb-5 sm:pb-7 md:pb-8">
            <div className="flex h-14 items-center rounded-full border border-[#C4CDCE] bg-[#FDFDFC] px-3 shadow-[0_5px_20px_rgba(100,110,110,0.06)] sm:h-[68px] sm:px-6">
              <div className="mr-2.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C4CDCE]/35 sm:mr-4 sm:h-10 sm:w-10">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="6.5"
                    stroke="#596365"
                    strokeWidth="1.8"
                  />

                  <path
                    d="M16 16L21 21"
                    stroke="#DB915F"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <input
                value={Written}
                onChange={(e) => setWritten(e.target.value)}
                type="text"
                placeholder="What are you looking for?"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#333D3E] outline-none placeholder:text-[#9AA4A5] sm:text-base"
              />
            </div>
          </div>

          {Written.length >= 2 && results.length > 0 && (
            <div className="pb-6 sm:pb-8 md:pb-10">
              <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 md:gap-x-7 md:gap-y-10 lg:grid-cols-4">
                {results.map((product) => {
                  const image = product.product_images?.sort(
                    (a, b) => a.sort_order - b.sort_order,
                  )[0]?.image_url;

                  const hasDiscount =
                    product.sale_price != null &&
                    product.sale_price < product.price;

                  return (
                    <Link
                      key={product.id}
                      href={`/shop/${product.slug}`}
                      onClick={() => empty()}
                      className="group block cursor-pointer"
                    >
                      <div className="relative aspect-square overflow-hidden bg-[#F3F4F3]">
                        {image && (
                          <img
                            src={image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>

                      <div className="pt-3 text-center sm:pt-4 md:pt-5">
                        <h3 className="mx-auto max-w-[190px] break-words font-[Fredoka] text-xs leading-5 text-[#333D3E] sm:text-sm sm:leading-6 md:text-[15px]">
                          {product.name}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:mt-2">
                          {hasDiscount && (
                            <span className="font-[Fredoka] text-xs text-[#A5AAAA] line-through sm:text-sm">
                              ${Number(product.price).toFixed(2)}
                            </span>
                          )}

                          <span
                            className="font-[Fredoka] text-xs font-medium sm:text-sm"
                            style={{ color: "#719378" }}
                          >
                            $
                            {Number(
                              hasDiscount ? product.sale_price : product.price,
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {Written.length >= 2 &&
            searchedText === Written &&
            results.length === 0 && (
              <div className="pb-6 text-center sm:pb-10">
                <p className="font-[Fredoka] text-xs text-[#9AA4A5] sm:text-sm">
                  No products found
                </p>
              </div>
            )}
        </div>

        <div className="relative h-5 overflow-hidden">
          <div className="absolute -bottom-7 left-1/2 h-14 w-[115%] -translate-x-1/2 rounded-[50%] bg-white" />
        </div>
      </div>
    </div>
  );
}
