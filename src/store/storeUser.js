import { create } from "zustand";
import { apiService } from "../services/userApi";
import { handleAuth } from "../helper/helperAuth";

export const useUserStore = create((set) => ({
  user: null,
  token: null,
  error: null,
  loading: false,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  signup: (userData) => handleAuth(apiService.signup, "addUser", userData, set),
  login: (credentials) => handleAuth(apiService.login, "loginUser", credentials, set),

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("token");
  },
}));
