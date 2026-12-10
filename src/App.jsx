import { Suspense, lazy, useEffect, useState } from "react";

import AppRouter from "./router/AppRouter";
import PageLoader from "./components/shared/PageLoader";

import useAuthStore from "./store/authStore";
import axiosInstance from "./api/axiosInstance";
import { refreshSession } from "./api/refreshApi";

import useNotificationSocket from "./hooks/notifications/useNotificationSocket";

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
      // لا يوجد refreshToken محفوظ: ننظّف أي بقايا جلسة قديمة.
      if (!refreshToken) {
        if (useAuthStore.getState().isAuthenticated) logout();
        return;
      }

      const session = await refreshSession(refreshToken);

      if (!session?.accessToken) {
        throw new Error("Invalid refresh response");
      }

      updateTokens({
        accessToken: session.accessToken,
        // بعض الردود لا تُرجع refreshToken جديداً، فنبقي القديم.
        refreshToken: session.refreshToken || refreshToken,
        expiresIn: session.expiresIn ?? useAuthStore.getState().expiresIn,
      });

      // بيانات المستخدم: من رد التجديد إن وُجدت،
      // وإلا من /auth/me إذا لم تكن محفوظة في الستور.
      const userFromRefresh = session.user || null;

      if (userFromRefresh) {
        setUser(userFromRefresh);
      } else if (!useAuthStore.getState().user) {
        const { data } = await axiosInstance.get("/auth/me");
        setUser(data?.user || data);
      }
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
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
  // اتصال الإشعارات الفورية للمستخدم المسجّل دخوله.
  useNotificationSocket();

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

  return (
    <Suspense fallback={<PageLoader />}>
      <AppRouter />
    </Suspense>
  );
}

export default App;
