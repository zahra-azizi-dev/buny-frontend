
"use client";
import { useWishlistStore } from "@/store/useWishlistStore";
import Image from "next/image";
import Price from "./Price";
import React from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopProvider";
import { X, ShoppingBag } from "lucide-react";

export default function WishlistContent() {
  const wishlist = useWishlistStore((state) => state.wishlist);

  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist,
  );

  const { setQuickViewProduct } = useShop();

  return (
    <div>
      {wishlist.length === 0 ? (
        <div className="flex min-h-[500px] items-center justify-center px-4 py-12 sm:min-h-[650px] sm:py-16">
          <div className="flex max-w-xl flex-col items-center text-center">
            <div className="relative mb-5 h-36 w-36 sm:mb-7 sm:h-[190px] sm:w-[190px]">
              <span className="absolute left-2 top-5 text-lg text-[#d98b5f] sm:text-xl">
                ✦
              </span>

              <span className="absolute right-2 top-8 text-base text-[#9aaa91] sm:text-lg">
                ♡
              </span>

              <span className="absolute bottom-8 left-5 text-base text-[#d98b5f] sm:text-lg">
                ✦
              </span>

              <Image
                src="/icons/heart.png"
                alt="Wishlist"
                fill
                className="object-contain"
              />
            </div>

            <h1 className="font-[Fredoka] text-2xl font-medium text-[#302A26] sm:text-4xl md:text-5xl">
              Your Wishlist is Empty! ♡
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#8b817a] sm:mt-4 sm:text-[15px] sm:leading-7">
              Nothing here yet! Find something lovely for your little one and
              save it here for later.
            </p>

            <p className="mt-2 text-xs text-[#719378] sm:text-[14px]">
              Your next favorite outfit might be waiting for you ♡
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#719378] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5f8066] sm:mt-8 sm:px-9 sm:text-sm"
            >
              Continue Shopping
              <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl px-3 py-8 sm:px-4 sm:py-12">
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#eee7e0] pb-4 sm:mb-9 sm:pb-5">
            <div className="min-w-0">
              <h2 className="font-[Fredoka] text-2xl font-medium text-[#302A26] sm:text-3xl">
                My Wishlist <span className="text-[#d98b5f]">♡</span>
              </h2>

              <p className="mt-1 text-xs text-[#958980] sm:mt-2 sm:text-sm">
                Your favorite little things, all in one place.
              </p>
            </div>

            <span className="shrink-0 text-xs text-[#8b817a] sm:text-sm">
              {wishlist.length} {wishlist.length === 1 ? "Item" : "Items"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((product) => {
              return (
                <div key={product.id} className="group min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#f6f3ef]">
                    {product.product_images?.[0]?.image_url ? (
                      <Image
                        src={product.product_images[0].image_url}
                        alt={product.name}
                        fill
                        className="object-cover p-2 transition-transform duration-500 group-hover:scale-105 sm:p-3"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-gray-400 sm:text-sm">
                        No Image
                      </div>
                    )}

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-white/90 text-[#b17d6b] shadow-sm transition-all duration-300 hover:bg-[#c75110] hover:text-white sm:right-3 sm:top-3 sm:h-9 sm:w-9"
                    >
                      <X size={17} strokeWidth={1.7} />
                    </button>
                  </div>

                  <div className="px-0.5 pt-3 sm:px-1 sm:pt-4">
                    <h3 className="mb-2 truncate font-[Nunito] text-xs font-bold tracking-[0.1px] text-[#302A26] transition-colors group-hover:text-[#719378] sm:mb-3 sm:text-[15px]">
                      {product.name}
                    </h3>

                    <div className="flex min-h-[36px] flex-wrap items-center justify-between gap-2 sm:min-h-[42px]">
                      <div className="font-[Nunito] text-xs font-bold text-[#719378] sm:text-[14px]">
                        <Price product={product} />
                      </div>

                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="inline-flex shrink-0 items-center justify-center gap-1 bg-[#719378] px-2 py-2 font-[Nunito] text-[10px] font-bold text-white transition-all duration-300 hover:bg-[#5f8066] sm:gap-1.5 sm:px-4 sm:py-2.5 sm:text-[13px]"
                      >
                        <ShoppingBag size={14} strokeWidth={1.8} />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
