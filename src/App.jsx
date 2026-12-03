
import { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import useAuthStore from "./store/authStore";
import axiosInstance from "./api/axiosInstance";
import { refreshSession } from "./api/refreshApi";

// Prevent duplicate initialization in React StrictMode.
let authInitializationPromise = null;

async function initializeAuth() {
  if (authInitializationPromise) {
    return authInitializationPromise;
  }

  authInitializationPromise = (async () => {
    const {
      refreshToken,
      updateTokens,
      setUser,
      logout,
      finishInitialization,
    } = useAuthStore.getState();

    try {
      if (!refreshToken) return;

      // Refresh the session in the background.
      const tokens = await refreshSession(refreshToken);

      updateTokens({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        expiresIn: tokens.expiresIn,
      });

      // Fetch the latest user data.
      const { data: user } = await axiosInstance.get("/auth/me");

      setUser(user);
    } catch (error) {
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        // The session is definitively invalid.
        logout();
      } else {
        // Keep the cached user during temporary server/network issues.
        const currentUser = useAuthStore.getState().user;

        useAuthStore.setState({
          isAuthenticated: Boolean(currentUser),
        });
      }
    } finally {
      finishInitialization();
    }
  })();

  return authInitializationPromise;
}

function App() {
  useEffect(() => {
    initializeAuth();
  }, []);

  return <AppRouter />;
}

export default App;
