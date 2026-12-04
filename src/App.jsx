
import { Suspense, lazy, useEffect, useState } from "react";

import AppRouter from "./router/AppRouter";
import PageLoader from "./components/shared/PageLoader";

import useAuthStore from "./store/authStore";
import axiosInstance from "./api/axiosInstance";
import { refreshSession } from "./api/refreshApi";

// المقدّمة تحمل three.js كاملاً، لذلك تُقسم إلى حزمة منفصلة.
const Intro = lazy(() => import("./features/intro/components/Intro"));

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

  if (showIntro) {
    return (
      <Suspense fallback={<PageLoader label="جارٍ تحضير المقدّمة..." />}>
        <Intro onFinish={() => setShowIntro(false)} />
      </Suspense>
    );
  }

  return <AppRouter />;
}

export default App;
