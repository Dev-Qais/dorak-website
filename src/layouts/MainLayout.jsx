import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/shared/Header";
import Footer from "../components/shared/Footer";
<<<<<<< HEAD
import MobileBottomNav from "../components/shared/MobileBottomNav";
import PageLoader from "../components/shared/PageLoader";
import RouteLoader from "../components/shared/RouteLoader";
=======
import ScrollToTop from "../components/shared/ScrollToTop";
>>>>>>> 679cb6b4df46828829ca95d03940c2c820883d4c

function MainLayout() {
  return (
    <>
<<<<<<< HEAD
      {/* شاشة النرد: عند فتح الموقع وعند كل تنقّل بين الصفحات */}
      <RouteLoader />
=======
      <ScrollToTop />
>>>>>>> 679cb6b4df46828829ca95d03940c2c820883d4c

      <Header />

      {/* pb-24 في الموبايل حتى لا يغطي الشريط السفلي الثابت آخر المحتوى */}
      <main className="pb-24 md:pb-0">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* الفوتر مخفي في الموبايل ويُكتفى بالشريط السفلي */}
      <Footer />

      {/* خارج <main> وخارج أي حاوية فيها overflow أو transform */}
      <MobileBottomNav />
    </>
  );
}

export default MainLayout;
