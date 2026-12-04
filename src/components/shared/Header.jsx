
import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { FaUser, FaSignOutAlt, FaChevronDown } from "react-icons/fa";

import Brand from "./Brand";
import MobileMenu from "./MobileMenu";
import CartDrawer from "./CartDrawer";
import HeaderSearch from "./HeaderSearch";

import useCartStore from "../../store/cartStore";
import useAuthStore from "../../store/authStore";
import { navigationLinks } from "../../data/navigation";

import cartIcon from "../../assets/icons/shopping-cart.svg";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const accountRef = useRef(null);

  const cartCount = useCartStore((state) => state.items.length);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const userName = user?.name || "";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // إغلاق قائمة الحساب عند تغيّر حالة تسجيل الدخول.
  const [wasAuthenticated, setWasAuthenticated] = useState(isAuthenticated);

  if (wasAuthenticated !== isAuthenticated) {
    setWasAuthenticated(isAuthenticated);
    setIsAccountOpen(false);
  }

  const closePanels = () => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
    setIsAccountOpen(false);
  };

  const openCart = () => {
    closePanels();
    setIsCartOpen(true);
  };

  const handleLogout = () => {
    logout();
    closePanels();
  };

  const renderCart = () => (
    <button
      type="button"
      onClick={openCart}
      aria-label={`فتح سلة التسوق، ${cartCount} منتجات`}
      aria-expanded={isCartOpen}
      className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-navy/80 bg-white transition-all duration-200 hover:border-orange hover:bg-cream"
    >
      <img src={cartIcon} alt="" className="size-5" />

      {cartCount > 0 && (
        <span className="absolute -left-1.5 -top-1.5 flex size-[19px] items-center justify-center rounded-full border-2 border-white bg-orange font-english text-[10px] font-bold text-white">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );

  const renderAuthAction = () => {
    if (!isAuthenticated) {
      return (
        <NavLink
          to="/login"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange"
        >
          <span className="text-white">دخول</span>
        </NavLink>
      );
    }

    return (
      <div ref={accountRef} className="relative">
        <button
          type="button"
          onClick={() => setIsAccountOpen((current) => !current)}
          aria-expanded={isAccountOpen}
          aria-haspopup="menu"
          className={`flex min-h-10 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${
            isAccountOpen
              ? "border-orange bg-cream text-orange"
              : "border-navy/80 bg-white text-navy hover:border-orange"
          }`}
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-navy text-cream">
            {userName.trim().charAt(0) || <FaUser size={12} />}
          </span>

          <span className="max-w-[110px] truncate">
            {userName || "حسابي"}
          </span>

          <FaChevronDown
            size={10}
            className={`transition-transform duration-200 ${
              isAccountOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isAccountOpen && (
          <div
            role="menu"
            className="absolute left-0 top-full z-[70] mt-2 w-48 overflow-hidden rounded-xl border border-navy/10 bg-white p-1.5 shadow-xl shadow-navy/10"
          >
            <NavLink
              to="/account"
              role="menuitem"
              onClick={() => setIsAccountOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-navy transition-colors hover:bg-cream hover:text-orange"
            >
              <FaUser size={14} />
              حسابي
            </NavLink>

            <div className="my-1 border-t border-navy/10" />

            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              <FaSignOutAlt size={14} />
              تسجيل الخروج
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e8ded5] bg-white/95 backdrop-blur-md">
        <div
          dir="ltr"
          className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:gap-6 lg:px-10"
        >
          {/* Left Actions */}
          <div className="flex shrink-0 items-center justify-start gap-2 lg:gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              {renderAuthAction()}
            </div>

            {renderCart()}
            <HeaderSearch />
          </div>

          {/* Navigation */}
          <nav
            dir="rtl"
            aria-label="التنقل الرئيسي"
            className="hidden items-center justify-center gap-10 lg:flex xl:gap-14"
          >
            {navigationLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-3 text-[15px] transition-colors duration-200 xl:text-base ${
                    isActive
                      ? "font-bold text-orange"
                      : "font-medium text-navy hover:text-orange"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 right-0 h-[3px] rounded-full bg-orange transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Brand */}
          <NavLink
            to="/"
            onClick={closePanels}
            aria-label="دورك - الصفحة الرئيسية"
            className="flex shrink-0 items-center"
          >
            <Brand size={32} />
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isMenuOpen}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-navy/80 bg-white transition-colors hover:border-orange lg:hidden"
          >
            <span className="relative flex h-[18px] w-[21px] flex-col justify-between">
              <span
                className={`h-[2px] w-full rounded-full bg-navy transition-all duration-300 ${
                  isMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full bg-navy transition-all duration-200 ${
                  isMenuOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full bg-navy transition-all duration-300 ${
                  isMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        userName={userName}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default Header;
