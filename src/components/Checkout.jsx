"use client";
import React from "react";
import { useCartStore } from "@/store/useCartStore";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { clearCartItems } from "@/lib/cart";
export default function Checkout() {
  const cartstore = useCartStore((state) => state.cartStore);
  const clearCart = useCartStore((state) => state.clearCart);
  const user = useAuthStore((state) => state.user);
  const authLoading = useAuthStore((state) => state.loading);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, seterrorMessage] = useState("");
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Germany",
  });
  function totalcart(total, item) {
    return item.price * item.quantity + total;
  }
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  const cartTotal = cartstore.reduce(totalcart, 0);
  const freeShippingPrice = 500;
  const hasFreeShipping = cartTotal >= freeShippingPrice;
  const shippingCost = hasFreeShipping ? 0 : 15;
  const orderTotal = cartTotal + shippingCost;
  async function handleSubmit(e) {
    e.preventDefault();
    if (authLoading) {
      return;
    }
    if (!user) {
      router.push("/login");
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .insert({
        email: form.email,
        first_name: form.firstName,
        user_id: user.id,
        last_name: form.lastName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        postal_code: form.postalCode,
        country: form.country,
        total: orderTotal,
      })
      .select()
      .single();
    if (error) {
      setLoading(false);
      seterrorMessage("Something went wrong. Please try again");
      console.log(error);
      return;
    }
    const { error: itemsError } = await supabase.from("order_items").insert(
      cartstore.map((item) => ({
        order_id: data.id,
        product_id: item.id,
        color_name: item.colorName,
        size_name: item.sizeName,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
    );
    if (itemsError) {
      setLoading(false);
      seterrorMessage("Something went wrong. Please try again");
      return;
    }
    await clearCartItems(user.id);
    clearCart();
    router.push("/order-success");
  }
  return (
    <div className="min-h-screen bg-[#FAF9F7] px-5 py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 border-b border-[#E8E0D8] pb-6">
          <h1 className="text-3xl font-medium tracking-tight text-[#302A26] md:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-[#8B8078]">
            Complete your order below.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
            <div>
              <section className="border-b border-[#E8E0D8] pb-9">
                <h2 className="mb-6 text-lg font-medium text-[#302A26]">
                  Contact information
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-xs text-[#80746C]">
                      Email
                    </label>

                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      required
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs text-[#80746C]">
                      First name
                    </label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      type="text"
                      required
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs text-[#80746C]">
                      Last name
                    </label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      type="text"
                      required
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-xs text-[#80746C]">
                      Phone
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      type="text"
                      required
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                    />
                  </div>
                </div>
              </section>
              <section className="border-b border-[#E8E0D8] py-9">
                <h2 className="mb-6 text-lg font-medium text-[#302A26]">
                  Shipping address
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs text-[#80746C]">
                      Address
                    </label>

                    <input
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                    />
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs text-[#80746C]">
                        City
                      </label>

                      <input
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        type="text"
                        className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#719378]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-[#80746C]">
                        Postal code
                      </label>

                      <input
                        name="postalCode"
                        value={form.postalCode}
                        onChange={handleChange}
                        required
                        type="text"
                        className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm outline-none focus:border-[#719378]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-xs text-[#80746C]">
                      Country
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="w-full border border-[#DDD5CE] bg-white px-4 py-3 text-sm text-[#302A26] outline-none focus:border-[#719378]"
                    >
                      <option>Germany</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>France</option>
                    </select>
                  </div>
                </div>
              </section>
              <section className="pt-9">
                <h2 className="mb-6 text-lg font-medium text-[#302A26]">
                  Pay on delivery
                </h2>
                <p className="mb-6 text-lg font-medium text-[#302A26]">
                  You will pay when your order arrives.
                </p>
              </section>
            </div>
            <aside className="lg:pl-4">
              <div className="sticky top-8">
                <h2 className="mb-6 text-lg font-medium text-[#302A26]">
                  Your order
                </h2>
                <div className="space-y-5 border-b border-[#E8E0D8] pb-6">
                  {cartstore.map((item) => (
                    <div
                      key={`${item.id}-${item.colorId}-${item.sizeId}`}
                      className="flex items-center gap-4"
                    >
                      <div className="relative h-20 w-20 shrink-0 bg-[#F1EEEA]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />

                        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#719378] px-1 text-[10px] text-white">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#302A26]">
                          {item.name}
                        </p>

                        {item.colorName && (
                          <p className="mt-1 text-xs text-[#9A8E86]">
                            {item.colorName}
                          </p>
                        )}
                      </div>

                      <p className="text-sm text-[#302A26]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-4 py-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#80746C]">Subtotal</span>
                    <span className="text-[#302A26]">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#80746C]">Shipping</span>

                    <span className="text-[#302A26]">
                      {hasFreeShipping ? "Free" : "$" + shippingCost.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E8E0D8] pt-5">
                  <span className="text-base font-medium text-[#302A26]">
                    Total
                  </span>

                  <span className="text-xl font-medium text-[#302A26]">
                    ${orderTotal.toFixed(2)}
                  </span>
                </div>

                <button
                  disabled={cartstore.length === 0 || loading}
                  type="submit"
                  className="mt-7 w-full disabled:cursor-not-allowed disabled:opacity-50 bg-[#719378] py-4 text-sm font-medium text-white transition hover:bg-[#607F66]"
                >
                  {loading ? "please wait" : "place order"}
                </button>
                {errorMessage && (
                  <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
                )}
              </div>
            </aside>
          </div>
        </form>
      </div>
    </div>
  );
}
