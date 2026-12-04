"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useShop } from "@/context/ShopProvider";
import { useWishlistStore } from "@/store/useWishlistStore";

import Price from "./Price";

export default function WishlistModal() {
  const { isWishlistOpen, setIsWishlistOpen } = useShop();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist,
  );

  if (!isWishlistOpen) return null;

  const closeModal = () => setIsWishlistOpen(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4">
      <div className="flex max-h-[95dvh] h-[600px] w-full max-w-[875px] flex-col bg-white sm:max-h-[90vh]">
        <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3 sm:px-6 sm:py-4">
          <h2 className="flex min-w-0 items-center gap-2 text-lg sm:text-2xl">
            <Heart size={22} className="shrink-0 sm:h-[26px] sm:w-[26px]" />
            <span>Wishlist ({wishlist.length})</span>
          </h2>

          <button
            onClick={closeModal}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 sm:h-11 sm:w-11"
          >
            <X size={20} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 sm:px-6">
          {wishlist.map((product) => {
            return (
              <div
                key={product.id}
                className="flex flex-wrap items-center gap-2 border-b border-gray-100 py-3 sm:flex-nowrap sm:gap-4 sm:py-4"
              >
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="shrink-0 text-gray-400 hover:text-black"
                >
                  <X size={18} />
                </button>

                <div className="relative h-[75px] w-[60px] shrink-0 bg-[#f3f3f3] sm:h-[100px] sm:w-[80px]">
                  {product.product_images[0]?.image_url ? (
                    <Image
                      src={product.product_images[0]?.image_url}
                      alt={product.name}
                      className="object-contain p-2"
                      fill
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-gray-400">
                      No Image
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm sm:text-lg">
                    {product.name}
                  </p>
                  <Price product={product} />
                </div>

                <Link
                  href={`/shop/${product.slug}`}
                  onClick={closeModal}
                  className="ml-auto shrink-0 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white sm:px-6 sm:py-3 sm:text-sm"
                >
                  Read more
                </Link>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 border-t border-gray-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-4">
          <Link
            href="/wishlist"
            onClick={closeModal}
            className="rounded-full bg-red-600 px-4 py-2.5 text-center text-xs font-semibold text-white sm:px-6 sm:py-3 sm:text-sm"
          >
            Open Wishlist Page
          </Link>

          <Link
            href="/shop"
            onClick={closeModal}
            className="rounded-full border border-gray-200 px-4 py-2.5 text-xs text-gray-600 hover:bg-gray-100 sm:px-6 sm:py-3 sm:text-sm"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
