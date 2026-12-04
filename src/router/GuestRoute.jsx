import { Navigate, Outlet } from "react-router-dom";

import PageLoader from "../components/shared/PageLoader";
import useAuthStore from "../store/authStore";

function GuestRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  if (isInitializing) {
    return <PageLoader label="جارٍ التحقق من الجلسة..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
}

export default GuestRoute;
