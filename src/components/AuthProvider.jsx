"use client";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { fetchCart } from "@/lib/cart";
import { useWishlistStore } from "@/store/useWishlistStore";
import { fetchWishlist } from "@/lib/wishlist";
export default function AuthProvider({ children }) {
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const userId = useAuthStore((state) => state.user?.id);
  const loading = useAuthStore((state) => state.loading);
  const setCart = useCartStore((state) => state.setCart);
  const setWishlist = useWishlistStore((state) => state.setWishlist);
  useEffect(() => {
    async function init() {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      setLoading(false);
      console.log(data.session?.user);
    }
    init();
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      },
    );
    return () => listener.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (loading) return;

    setCart([]);
    setWishlist([]);
    if (!userId) return;

    let cancelled = false;

    async function loadCart() {
      const items = await fetchCart();
      if (!cancelled && items !== null) {
        setCart(items);
      }
    }
    async function loadWishlist() {
      const items = await fetchWishlist();
      if (!cancelled && items !== null) {
        setWishlist(items);
      }
    }

    loadCart();
    loadWishlist();

    return () => {
      cancelled = true;
    };
  }, [userId, loading, setCart, setWishlist]);

  return children;
}
