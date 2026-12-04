"use client";
import { useState } from "react";
import { Heart, ArrowRight, Search, ArrowLeftRight } from "lucide-react";
import { useShop } from "@/context/ShopProvider";
import Image from "next/image";
import Link from "next/link";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCompareStore } from "@/store/useCompareStore";
import Price from "./Price";
import ColorPicker from "./ColorPicker";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

function Tip({ label }) {
  return (
    <span
      className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2
                 whitespace-nowrap rounded bg-black px-3 py-1.5 text-sm text-white
                 opacity-0 transition-opacity duration-200 max-md:hidden
                 group-hover/btn:opacity-100
                 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2
                 after:border-4 after:border-transparent after:border-t-black"
    >
      {label}
    </span>
  );
}
export default function ProductCard({ product }) {
  const hasDiscount = product.sale_price < product.price;
  const [selectedColor, setSelectedColor] = useState(null);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const router = useRouter();
  const hoverImage =
    selectedColor?.image_url ?? product.product_images[1]?.image_url;
  const {
    setIsWishlistOpen,
    setQuickViewProduct,
    isCompareOpen,
    setIsCompareOpen,
  } = useShop();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const addToWishlist = useWishlistStore((state) => state.addToWishlist);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist,
  );
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const addToCompare = useCompareStore((state) => state.addToCompareList);
  function handleWishlist() {
    if (loading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
      setIsWishlistOpen(true);
    }
  }
  function handleCompare() {
    addToCompare(product);
    setIsCompareOpen(true);
  }

  const actionBtn =
    "flex group/btn relative h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition-colors hover:bg-[rgb(198,84,18)] hover:text-white md:h-12 md:w-12";

  return (
    <div className="mt-4 flex flex-col items-center gap-1 text-center">
      <div className="group relative aspect-[4/5] w-full overflow-hidden bg-[#F5F1EA]">
        <Link href={`/shop/${product.slug}`}>
          {product.product_images[0]?.image_url ? (
            <Image
              src={product.product_images[0]?.image_url}
              alt={product.name}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </Link>
        {hoverImage && (
          <Image
            src={hoverImage}
            className="pointer-events-none object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            alt="product-hoverImage"
          />
        )}
        <div
          className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2
                     transition-all duration-300
                     md:bottom-6 md:translate-y-3 md:gap-3 md:opacity-0
                     md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <Link
            href={`/shop/${product.slug}`}
            className={`${actionBtn} max-sm:hidden`}
          >
            <ArrowRight size={18} />
            <Tip label="Read More" />
          </Link>

          <button
            className={actionBtn}
            onClick={() => setQuickViewProduct(product)}
          >
            <Search size={18} />
            <Tip label="Quick View" />
          </button>

          <button onClick={handleWishlist} className={actionBtn}>
            <Heart
              size={18}
              className={isInWishlist ? "fill-red-500 text-red-500" : ""}
            />
            <Tip label="WishList" />
          </button>

          <button
            className={`${actionBtn} max-sm:hidden`}
            onClick={handleCompare}
          >
            <ArrowLeftRight size={18} />
            <Tip label="Compare" />
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500 md:text-base">
        {product.product_categories?.[0]?.categories?.name || ""}
      </p>
      <p className="text-base font-medium text-black md:text-lg">
        {product.name}
      </p>
      <span className="text-sm text-[#719378] md:text-base">
        <Price product={product} />
      </span>
      <ColorPicker
        colors={product.product_colors}
        selected={selectedColor}
        onSelect={(color) =>
          setSelectedColor(selectedColor?.id === color.id ? null : color)
        }
      />
    </div>
  );
}
