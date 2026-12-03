
import { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import useAuthStore from "./store/authStore";

function App() {
  useEffect(() => {
    const initializeAuth = () => {
      const { finishInitialization } = useAuthStore.getState();

      finishInitialization();
    };

    initializeAuth();
  }, []);

  return <AppRouter />;
}

export default App;
