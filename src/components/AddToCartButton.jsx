"use client";
import { useProductView } from "@/context/ProductViewProvider";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { addCartItem, fetchCart } from "@/lib/cart";
import React, { useState } from "react";
export default function AddToCartButton({ product }) {
  const { selectColor, selectSize, selectQuantity } = useProductView();
  const setCart = useCartStore((state) => state.setCart);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const hasColors = product.product_colors.length > 0;
  const hasSize = product.product_sizes.length > 0;
  const handleAddToCart = async () => {
    if (loading || isSaving) return;

    if (!user) {
      router.push("/login");
      return;
    }

    if ((hasColors && !selectColor) || (hasSize && !selectSize)) return;

    setIsSaving(true);

    try {
      const saved = await addCartItem({
        id: product.id,
        colorId: selectColor?.id,
        sizeId: selectSize?.id,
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
  };
  return (
    <button
      onClick={handleAddToCart}
      disabled={isSaving}
      className="h-12 flex-1 rounded-full bg-red-600 text-white font-semibold transition-colors duration-300 hover:bg-[#719378] disabled:cursor-wait disabled:opacity-60"
    >
      {isSaving ? "Adding..." : "Add to cart"}
    </button>
  );
}
