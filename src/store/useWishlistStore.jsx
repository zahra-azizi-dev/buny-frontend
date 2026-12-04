import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addWishlistItem, removeWishlistItem } from "@/lib/wishlist";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],

      addToWishlist: (product) => {
        if (get().wishlist.some((val) => val.id === product.id)) return;

        set((state) => ({ wishlist: [...state.wishlist, product] }));

        addWishlistItem(product.id).then((ok) => {
          if (!ok) {
            set((state) => ({
              wishlist: state.wishlist.filter((item) => item.id !== product.id),
            }));
          }
        });
      },

      removeFromWishlist: (id) => {
        const product = get().wishlist.find((item) => item.id === id);
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== id),
        }));

        removeWishlistItem(id).then((ok) => {
          if (!ok && product) {
            set((state) => ({ wishlist: [...state.wishlist, product] }));
          }
        });
      },

      setWishlist: (items) => set({ wishlist: items }),
    }),
    { name: "wishlist-storage" },
  ),
);
