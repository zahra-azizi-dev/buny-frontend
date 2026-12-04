
"use client";
import { useShop } from "@/context/ShopProvider";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import ColorPicker from "./ColorPicker";
import Price from "./Price";
import SizeSelector from "./SizeSelector";
import QuantitySelector from "./QuantitySelector";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { addCartItem, fetchCart } from "@/lib/cart";

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct } = useShop();
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectQuantity, setSelectQuantity] = useState(1);
  const setCart = useCartStore((state) => state.setCart);
  const [isSaving, setIsSaving] = useState(false);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const router = useRouter();
  if (!product) return null;

  const hasColors = product.product_colors.length > 0;
  const hasSize = product.product_sizes.length > 0;

  function closeModal() {
    setSelectedColor(null);
    setSelectedSize(null);
    setSelectQuantity(1);
    setQuickViewProduct(null);
  }

  async function handlebuttone() {
    if (loading || isSaving) return;

    if (!user) {
      closeModal();
      router.push("/login");
      return;
    }

    if ((hasColors && !selectedColor) || (hasSize && !selectedSize)) {
      return alert("please select");
    }

    setIsSaving(true);

    try {
      const saved = await addCartItem({
        id: product.id,
        colorId: selectedColor?.id,
        sizeId: selectedSize?.id,
        quantity: selectQuantity,
        stock: product.stock,
      });

      if (!saved) {
        alert("Could not add to cart. Please try again.");
        return;
      }

      const items = await fetchCart();
      if (items !== null) {
        setCart(items);
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4">
        <div className="relative grid max-h-[95dvh] w-full max-w-4xl grid-cols-1 overflow-hidden bg-white sm:max-h-[90vh] md:grid-cols-2">
          <button
            onClick={closeModal}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-100 sm:right-4 sm:top-4 sm:h-11 sm:w-11"
          >
            <X size={20} />
          </button>

          <div className="relative aspect-square max-h-[38vh] bg-[#f3f3f3] sm:max-h-none md:aspect-auto md:min-h-[500px]">
            {product.product_images[0]?.image_url ? (
              <Image
                src={product.product_images[0]?.image_url}
                alt={product.name}
                className="object-contain p-5 sm:p-8"
                fill
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                No Image
              </div>
            )}
          </div>

          <div className="flex min-h-0 flex-col gap-3 overflow-y-auto p-4 sm:gap-4 sm:p-6 md:p-8">
            <h2 className="pr-10 text-xl font-medium text-black sm:text-2xl md:text-3xl">
              {product.name}
            </h2>

            <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600 sm:mt-4 sm:text-base sm:leading-7">
              {product.description}
            </p>

            <Price product={product} />

            <div className="flex flex-wrap items-center gap-3">
              <ColorPicker
                colors={product.product_colors}
                selected={selectedColor}
                onSelect={(color) =>
                  setSelectedColor(
                    selectedColor?.id === color.id ? null : color,
                  )
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SizeSelector
                sizes={product.product_sizes.map((item) => item.sizes)}
                selected={selectedSize}
                onSelect={setSelectedSize}
              />
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <QuantitySelector
                stock={product.stock}
                value={selectQuantity}
                onChange={setSelectQuantity}
              />

              <button
                onClick={handlebuttone}
                disabled={isSaving}
                className="h-11 w-full flex-1 rounded-full bg-[#719378] text-sm font-semibold text-white transition-colors hover:bg-[rgb(198,84,18)] disabled:cursor-wait disabled:opacity-60 sm:h-12 sm:text-base"
              >
                {isSaving ? "Adding..." : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
