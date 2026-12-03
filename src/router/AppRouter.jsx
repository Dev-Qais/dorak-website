import { createBrowserRouter, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// import Home from "../pages/Home";
// import Catalog from "../pages/Catalog";
// import Cafes from "../pages/Cafes";
// import Cart from "../pages/Cart";

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/cafes" element={<Cafes />} />
        <Route path="/cart" element={<Cart />} /> */}
      </Route>
    </Routes>
  );
}

export default AppRouter;
