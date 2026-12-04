import { create } from "zustand";
import { persist } from "zustand/middleware";
export const useCartStore = create(
  persist(
    (set) => ({
      cartStore: [],
      addItem: (product) =>
        set((state) => {
          const existing = state.cartStore.find(
            (item) =>
              item.id === product.id &&
              item.colorId === product.colorId &&
              item.sizeId === product.sizeId,
          );
          if (existing) {
            return {
              cartStore: state.cartStore.map((item) => {
                return item.id === product.id &&
                  item.colorId === product.colorId &&
                  item.sizeId === product.sizeId
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + product.quantity,
                        item.stock,
                      ),
                    }
                  : item;
              }),
            };
          }
          return { cartStore: [...state.cartStore, product] };
        }),
      removeFromCartStore: (product) =>
        set((state) => ({
          cartStore: state.cartStore.filter(
            (item) =>
              item.id !== product.id ||
              item.colorId !== product.colorId ||
              item.sizeId !== product.sizeId,
          ),
        })),
      updateQuantity: (product, quantity) =>
        set((state) => ({
          cartStore: state.cartStore.map((item) => {
            return item.id === product.id &&
              item.colorId === product.colorId &&
              item.sizeId === product.sizeId
              ? { ...item, quantity: quantity }
              : item;
          }),
        })),
      clearCart: () => set({ cartStore: [] }),
      setCart: (items) => set({ cartStore: items }),
    }),
    { name: "cart-storage" },
  ),
);
