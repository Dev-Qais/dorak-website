import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaSignOutAlt,
  FaChevronDown,
  FaTimes,
  FaTrash,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

import Brand from "./Brand";
import MobileMenu from "./MobileMenu";
import HeaderSearch from "./HeaderSearch";
import Notifications from "./Notifications";

import useCartStore from "../../store/cartStore";
import useAuthStore, { getUserDisplayName } from "../../store/authStore";
import { navigationLinks } from "../../data/navigation";

import cartIcon from "../../assets/icons/shopping-cart.svg";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const accountRef = useRef(null);
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const updateWeeks = useCartStore((state) => state.updateWeeks);

  const cartCount = cartItems.length;

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const userName = getUserDisplayName(user);

  const cartTotal = cartItems.reduce((total, item) => {
    const quantity = item.mode === "buy" ? item.quantity : item.weeks;
    return total + item.price * quantity;
  }, 0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsAccountOpen(false);
        setIsCartOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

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

  const handleLogout = () => {
    logout();
    closePanels();
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  const formatPrice = (price) => new Intl.NumberFormat("ar-SY").format(price);

  const renderCart = () => (
    <button
      type="button"
      onClick={() => {
        setIsCartOpen(true);
        closePanels();
      }}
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

          <span className="max-w-[110px] truncate">{userName || "حسابي"}</span>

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
      <header className="sticky top-0 z-50 h-[76px] border-b border-[#e8ded5] bg-white/95 backdrop-blur-md">
        <div
          dir="ltr"
          className="flex h-full items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-10"
        >
          {/* Left Actions */}
          <div className="flex shrink-0 items-center justify-start gap-2 lg:gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              {renderAuthAction()}
            </div>

            <Notifications />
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

      {/* Cart Drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-visibility duration-300 ${
          isCartOpen ? "visible" : "invisible"
        }`}
      >
        {/* Overlay */}
        <button
          type="button"
          aria-label="إغلاق السلة"
          onClick={() => setIsCartOpen(false)}
          className={`absolute inset-0 bg-navy/40 backdrop-blur-[2px] transition-opacity duration-300 ${
            isCartOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <aside
          dir="rtl"
          aria-label="سلة التسوق"
          aria-modal="true"
          role="dialog"
          className={`absolute left-0 top-0 flex h-full w-full max-w-[430px] flex-col bg-[#fffbf8] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCartOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b-2 border-navy px-6">
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="إغلاق السلة"
              className="flex size-12 items-center justify-center rounded-2xl border-2 border-navy text-navy transition-colors hover:border-orange hover:text-orange"
            >
              <FaTimes size={20} />
            </button>

            <div className="flex items-center gap-3">
              <span className="text-2xl font-extrabold text-navy">
                سلة سهرتك
              </span>

              <span className="flex size-9 items-center justify-center rounded-full bg-orange font-english text-sm font-bold text-navy">
                {cartCount}
              </span>
            </div>
          </div>

          {/* Delivery Notice */}
          <div className="px-6 pt-7">
            <div className="rounded-2xl border border-[#f1ded6] bg-[#fff0eb] px-4 py-4 text-center text-sm font-bold text-navy shadow-sm">
              <span>🚚 توصيل للمحافظات | دفع عند الاستلام | دليل QR</span>
            </div>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {cartItems.length === 0 ? (
              <div className="flex h-full min-h-[350px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex size-24 items-center justify-center rounded-3xl bg-[#fff0eb] text-orange">
                  <span className="text-5xl">✧</span>
                </div>

                <h3 className="mb-3 text-2xl font-extrabold text-navy">
                  سلتك لسه فاضية!
                </h3>

                <p className="mb-8 max-w-[270px] text-base leading-7 text-navy/70">
                  اختار ألعابك المفضلة وجهّز سهرتك معنا.
                </p>

                <Link
                  to="/catalog"
                  onClick={() => setIsCartOpen(false)}
                  className="text-lg font-bold text-orange underline underline-offset-4 transition-colors hover:text-navy"
                >
                  متابعة التصفح
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex gap-4 rounded-2xl border border-[#eee2dc] bg-white p-3 shadow-sm"
                  >
                    <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="truncate font-bold text-navy">
                          {item.name}
                        </h4>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`حذف ${item.name}`}
                          className="shrink-0 p-1 text-red-500 transition-colors hover:text-red-700"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>

                      <p className="mt-1 text-sm text-navy/60">
                        {item.mode === "buy" ? "شراء" : "إيجار أسبوعي"}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              item.mode === "buy"
                                ? updateQuantity(
                                    item.cartKey,
                                    item.quantity - 1,
                                  )
                                : updateWeeks(item.cartKey, item.weeks - 1)
                            }
                            className="flex size-7 items-center justify-center rounded-lg border border-navy/20 text-navy hover:border-orange"
                          >
                            <FaMinus size={10} />
                          </button>

                          <span className="font-english text-sm font-bold text-navy">
                            {item.mode === "buy" ? item.quantity : item.weeks}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              item.mode === "buy"
                                ? updateQuantity(
                                    item.cartKey,
                                    item.quantity + 1,
                                  )
                                : updateWeeks(item.cartKey, item.weeks + 1)
                            }
                            className="flex size-7 items-center justify-center rounded-lg border border-navy/20 text-navy hover:border-orange"
                          >
                            <FaPlus size={10} />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-orange">
                          {formatPrice(
                            item.price *
                              (item.mode === "buy"
                                ? item.quantity
                                : item.weeks),
                          )}{" "}
                          ل.س
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="shrink-0 border-t border-[#eee2dc] bg-white px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-bold text-navy">الإجمالي</span>
                <span className="text-xl font-extrabold text-orange">
                  {formatPrice(cartTotal)} ل.س
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full rounded-xl bg-orange py-4 font-bold text-white transition-colors duration-200 hover:bg-navy"
              >
                إتمام الطلب
              </button>
            </div>
          )}
        </aside>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        userName={userName}
      />
    </>
  );
}

export default Header;
