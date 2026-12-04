"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";
import { updateCartItemQuantity, removeCartItem } from "@/lib/cart";

export default function CartContent() {
  const cartStore = useCartStore((state) => state.cartStore);

  const removeFromCartStore = useCartStore(
    (state) => state.removeFromCartStore,
  );

  const updateQuantity = useCartStore((state) => state.updateQuantity);
  async function changeQuantity(item, quantity) {
    if (quantity === item.quantity) return;

    const saved = await updateCartItemQuantity(item.cartItemId, quantity);
    if (saved) updateQuantity(item, quantity);
  }

  async function handleRemove(item) {
    const removed = await removeCartItem(item.cartItemId);
    if (removed) removeFromCartStore(item);
  }

  function totalPrice(total, item) {
    return item.price * item.quantity + total;
  }

  const cartTotal = cartStore.reduce(totalPrice, 0);
  const freeShippingPrice = 500;

  const remainingForFreeShipping = Math.max(freeShippingPrice - cartTotal, 0);

  const shippingProgress = Math.min((cartTotal / freeShippingPrice) * 100, 100);

  const hasFreeShipping = cartTotal >= freeShippingPrice;

  return (
    <div className="min-h-screen bg-[#FCFAF7]">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8 lg:py-16">
        <div className="mb-10">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A98C78]">
            Shopping bag
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.02em] text-[#302A26] md:text-4xl">
            Your Cart
          </h1>
        </div>
        <div className="mb-10 border-y border-[#E8E0D8] py-5">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            {hasFreeShipping ? (
              <p className="text-sm font-medium text-[#A65F3E]">
                Free shipping unlocked
              </p>
            ) : (
              <p className="text-sm text-[#756960]">
                Spend{" "}
                <span className="font-medium text-[#A65F3E]">
                  ${remainingForFreeShipping.toFixed(2)}
                </span>{" "}
                more for free shipping
              </p>
            )}

            <span className="text-[11px] text-[#A59A91]">
              Free shipping over ${freeShippingPrice}
            </span>
          </div>

          <div className="h-[3px] w-full bg-[#E9E2DB]">
            <div
              className="h-full bg-[#C96D48] transition-all duration-500"
              style={{
                width: `${shippingProgress}%`,
              }}
            />
          </div>
        </div>
        {cartStore.length === 0 ? (
          <div className="py-24 text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#A98C78]">
              Shopping bag
            </p>

            <h2 className="mb-4 text-2xl font-medium text-[#302A26]">
              Your cart is empty
            </h2>

            <p className="mx-auto mb-7 max-w-md text-sm leading-6 text-[#8D817B]">
              Looks like you haven&apos;t added anything to your cart yet.
            </p>

            <Link
              href="/shop"
              className="inline-flex h-11 items-center justify-center bg-[#302A26] px-8 text-sm font-medium text-white transition hover:bg-[#453B35]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div>
              <div className="hidden border-b border-[#E8E0D8] pb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#9C9088] md:grid md:grid-cols-[minmax(0,1fr)_90px_135px_90px_50px] md:items-center md:gap-4">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span />
              </div>
              {cartStore.map((val) => (
                <div
                  key={`${val.id}-${val.colorId}-${val.sizeId}`}
                  className="border-b border-[#E8E0D8] py-7"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_90px_135px_90px_50px] md:items-center md:gap-4">
                    <div className="flex min-w-0 items-center gap-5">
                      <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-[#F3EEE8] md:h-32 md:w-28">
                        {val.image ? (
                          <Image
                            src={val.image}
                            alt={val.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="mb-2 text-sm font-medium text-[#302A26] md:text-base">
                          {val.name}
                        </p>

                        <div className="space-y-1 text-xs text-[#8F837A]">
                          <p>
                            Color:{" "}
                            <span className="text-[#5F544D]">
                              {val.colorName}
                            </span>
                          </p>

                          <p>
                            Size:{" "}
                            <span className="text-[#5F544D]">
                              {val.sizeName}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-[#5F544D]">
                        ${val.price.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <div className="flex h-9 w-fit items-center border border-[#DDD4CC]">
                        <button
                          onClick={() =>
                            changeQuantity(val, Math.max(val.quantity - 1, 1))
                          }
                          className="flex h-9 w-9 items-center justify-center text-lg text-[#756960] transition hover:text-[#C96D48]"
                        >
                          −
                        </button>

                        <span className="w-8 text-center text-xs font-medium text-[#302A26]">
                          {val.quantity}
                        </span>

                        <button
                          onClick={() =>
                            changeQuantity(
                              val,
                              Math.min(val.quantity + 1, val.stock),
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center text-lg text-[#756960] transition hover:text-[#C96D48]"
                        >
                          +
                        </button>
                      </div>

                      <p className="mt-2 text-[10px] text-[#A59A91]">
                        {val.stock} available
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#302A26]">
                        ${(val.price * val.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <button
                        onClick={() => handleRemove(val)}
                        className="text-[11px] text-[#A59A91] underline underline-offset-4 transition hover:text-[#C96D48]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/shop"
                  className="text-sm text-[#655950] underline underline-offset-4 transition hover:text-[#C96D48]"
                >
                  ← Continue shopping
                </Link>
              </div>
            </div>
            <aside>
              <div className="lg:sticky lg:top-8">
                <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A98C78]">
                  Cart totals
                </p>

                <div className="border-t border-[#DDD4CC]">
                  <div className="flex items-center justify-between border-b border-[#E8E0D8] py-4 text-sm">
                    <span className="text-[#80746C]">Subtotal</span>

                    <span className="font-medium text-[#302A26]">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#E8E0D8] py-4 text-sm">
                    <span className="text-[#80746C]">Shipping</span>

                    <span className="font-medium text-[#A65F3E]">
                      {hasFreeShipping ? "Free" : "Calculated at checkout"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-6">
                    <span className="text-base font-medium text-[#302A26]">
                      Total
                    </span>

                    <span className="text-xl font-medium text-[#302A26]">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <Link
                    href="/checkout"
                    className="w-full flex justify-center bg-[#302A26] py-4 text-sm font-medium text-white transition hover:bg-[#453B35]"
                  >
                    Proceed to checkout
                  </Link>

                  <p className="mt-4 text-center text-[11px] leading-5 text-[#A59A91]">
                    Taxes and shipping calculated at checkout.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
