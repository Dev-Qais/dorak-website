
import { useEffect, useState } from "react";

import AppRouter from "./router/AppRouter";
import Intro from "./features/intro/components/Intro";

import useAuthStore from "./store/authStore";
import axiosInstance from "./api/axiosInstance";
import { refreshSession } from "./api/refreshApi";

let authInitializationPromise = null;

async function initializeAuth() {
  if (authInitializationPromise) return authInitializationPromise;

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

      const tokens = await refreshSession(refreshToken);

      updateTokens({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        expiresIn: tokens.expiresIn,
      });

      const { data: user } = await axiosInstance.get("/auth/me");
      setUser(user);
    } catch (error) {
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        logout();
      } else {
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
  const [showIntro, setShowIntro] = useState(
    () => sessionStorage.getItem("dorak-intro-seen") !== "true",
  );

  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <>
      {showIntro ? (
        <Intro onFinish={() => setShowIntro(false)} />
      ) : (
        <AppRouter />
      )}
    </>
  );
}

export default App;
