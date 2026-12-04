import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../features/home/HomePage";
import AuthPage from "../features/auth/pages/AuthPage";
import AccountPage from "../features/account/pages/AccountPage";
import CatalogPage from "../features/catalog/pages/CatalogPage";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import OrdersPage from "../features/account/pages/OrdersPage";
import EventsPage from "../features/events/pages/EventsPage";

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cafes" element={<EventsPage />} />

        {/* Guest-only routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<AuthPage />} />
        </Route>

        {/* Authenticated-only routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountPage />} />
          <Route path="/account/orders" element={<OrdersPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRouter;
