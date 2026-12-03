import { createBrowserRouter, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Catalog from "../features/catalog/pages/CatalogPage";

// import HomePage from "../features/home/pages/HomePage";
// import CafesPage from "../features/cafes/pages/CafesPage";
// import CartPage from "../features/cart/pages/CartPage";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/catalog" replace />,
      },
      {
        path: "/catalog",
        element: <Catalog />,
      },
      // {
      //   path: "/cafes",
      //   element: <CafesPage />,
      // },
      // {
      //   path: "/cart",
      //   element: <CartPage />,
      // },
    ],
  },
]);

export default router;