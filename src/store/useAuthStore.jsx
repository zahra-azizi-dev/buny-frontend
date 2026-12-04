import { create } from "zustand";
export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  setUser: (value) => set({ user: value }),
  setLoading: (value) => set({ loading: value }),
}));
