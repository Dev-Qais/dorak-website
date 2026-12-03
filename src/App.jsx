import { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import useAuthStore from "./store/authStore";
import { restoreSession } from "./api/axiosInstance";

function App() {
  useEffect(() => {
    const initializeAuth = async () => {
      const { refreshToken, finishInitialization } =
        useAuthStore.getState();

      // No saved session
      if (!refreshToken) {
        finishInitialization();
        return;
      }

      try {
        // Restore session using the refresh token
        await restoreSession();
      } catch {
        // restoreSession already clears the session on failure
      } finally {
        finishInitialization();
      }
    };

    initializeAuth();
  }, []);

  return <AppRouter />;
}

export default App;