import { Navigate, Outlet, useLocation } from "react-router-dom";

import PageLoader from "../components/shared/PageLoader";
import useAuthStore from "../store/authStore";

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const location = useLocation();

  // Wait for the stored session to be restored before deciding.
  if (isInitializing) {
    return <PageLoader label="جارٍ التحقق من الجلسة..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
