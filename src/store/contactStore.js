import { create } from "zustand";

export const useContactStore = create((set) => ({
  contacts: [],
  loading: false,
  error: null,

  handleAction: async (helperName, payload = null, updateState = null) => {
    set({ loading: true, error: null });

    try {
      const { contactHelpers } = await import("../helper/contactHelper");

      if (!contactHelpers[helperName]) {
        throw new Error(`Helper function "${helperName}" not found`);
      }

      const result = await contactHelpers[helperName](payload);

      if (updateState) {
        set((state) => updateState(state, result));
      }

      set({ loading: false });
      return result;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },
}));
