import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCompareStore = create(
  persist(
    (set) => ({
      compareList: [],
      addToCompareList: (product) =>
        set((state) => {
          const exists = state.compareList.some((val) => product.id === val.id);
          if (exists) {
            return state;
          } else {
           return(
             ({ compareList: [...state.compareList, product] })
           )
          }
        }),
      removeFromCompareList: (id) =>
        set((state) => ({
          compareList: state.compareList.filter((item) => item.id !== id),
        })),
    }),
    { name: "compareList-storage" },
  ),
);
