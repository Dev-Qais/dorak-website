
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

      // localStorage وليس sessionStorage: الجلسة تبقى بعد إغلاق المتصفح.
      storage: createJSONStorage(() => localStorage),

      // نحفظ المستخدم والتوكنات وحالة الدخول (isInitializing لا تُحفظ).
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresIn: state.expiresIn,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);

/**
 * اسم المستخدم للعرض: الـ API يرجّع firstName/lastName،
 * ونترك بدائل name / fullName / username في حال تغيّر شكل الرد.
 */
export function getUserDisplayName(user) {
  if (!user) return "";

  const composed = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    composed ||
    user.name ||
    user.fullName ||
    user.username ||
    ""
  ).trim();
}

export default useAuthStore;
