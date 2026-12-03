import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../features/home/HomePage";
import AuthPage from "../features/auth/pages/AuthPage";
import AccountPage from "../features/account/pages/AccountPage";
import ProtectedRoute from "./ProtectedRoute";
import CatalogPage from "../features/catalog/pages/CatalogPage";

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/catalog" element={<CatalogPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRouter;
