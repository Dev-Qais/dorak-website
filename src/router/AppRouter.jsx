import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../features/home/HomePage";
import AuthPage from "../features/auth/pages/AuthPage";
import AccountPage from "../features/account/pages/AccountPage";
import OrdersPage from "../features/account/pages/OrdersPage";
import CatalogPage from "../features/catalog/pages/CatalogPage";
import ProductDetailPage from "../features/catalog/pages/ProductDetailPage";
import GameGuidePage from "../features/catalog/pages/GameGuidePage";
import CartPage from "../features/cart/pages/CartPage";
import CheckoutPage from "../features/checkout/pages/CheckoutPage";
import OrderConfirmationPage from "../features/checkout/pages/OrderConfirmationPage";
import CafesPage from "../features/cafes/pages/CafesPage";
import NotFoundPage from "../features/misc/pages/NotFoundPage";

import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";
import OrderDetailsPage from "../features/account/pages/OrderDetailsPage";

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:slug/guide" element={<GameGuidePage />} />
        <Route path="/catalog/:slug" element={<ProductDetailPage />} />
        <Route path="/cafes" element={<CafesPage />} />

        {/* Guest-only routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<AuthPage />} />
        </Route>

        {/* Authenticated-only routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/checkout/confirmation"
            element={<OrderConfirmationPage />}
          />
          <Route
            path="/checkout/confirmation/:orderId"
            element={<OrderConfirmationPage />}
          />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/account/orders" element={<OrdersPage />} />
          <Route path="/account/orders/:id" element={<OrderDetailsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
