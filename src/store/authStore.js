
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      // Authentication data
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresIn: null,

      // Authentication status
      isAuthenticated: false,
      isInitializing: true,

      // Save authentication data after login
      login: ({ user, accessToken, refreshToken, expiresIn }) =>
        set({
          user,
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
          isInitializing: false,
        }),

      // Update tokens after successful refresh
      updateTokens: ({ accessToken, refreshToken, expiresIn }) =>
        set({
          accessToken,
          refreshToken,
          expiresIn,
          isAuthenticated: true,
        }),

      // Update authenticated user
      setUser: (user) => set({ user }),

      // Finish initial session restoration
      finishInitialization: () =>
        set({
          isInitializing: false,
        }),

      // Clear authentication data
      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          expiresIn: null,
          isAuthenticated: false,
          isInitializing: false,
        }),
    }),
    {
      name: "dorak-website-auth",
      storage: createJSONStorage(() => sessionStorage),

      // Persist only the user snapshot and refresh token.
      partialize: (state) => ({
        user: state.user,
        refreshToken: state.refreshToken,
        isAuthenticated: Boolean(state.user),
      }),
    },
  ),
);

export default useAuthStore;
