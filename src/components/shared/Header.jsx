
import { useState } from "react";
import { NavLink } from "react-router-dom";

import Brand from "./Brand";
import MobileMenu from "./MobileMenu";
import CartDrawer from "./CartDrawer";
import Button from "../ui/Button";

import useCartStore from "../../store/cartStore";
import { navigationLinks } from "../../data/navigation";

import searchIcon from "../../assets/icons/search.svg";
import cartIcon from "../../assets/icons/shopping-cart.svg";

function Header({
  isAuthenticated = false,
  userName = "",
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const cartCount = useCartStore((state) => state.items.length);

  const closePanels = () => {
    setIsSearchOpen(false);
    setIsMenuOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen((current) => !current);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
    setIsSearchOpen(false);
  };

  const openCart = () => {
    closePanels();
    setIsCartOpen(true);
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

  const renderSearch = () => (
    <button
      type="button"
      onClick={toggleSearch}
      aria-label={isSearchOpen ? "إغلاق البحث" : "فتح البحث"}
      aria-expanded={isSearchOpen}
      className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
        isSearchOpen
          ? "border-orange bg-cream"
          : "border-navy/80 bg-white hover:border-orange hover:bg-cream"
      }`}
    >
      <img src={searchIcon} alt="" className="size-[19px]" />
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e8ded5] bg-white/95 backdrop-blur-md">
        {/* Main Header */}
        <div
          dir="ltr"
          className="flex items-center justify-between gap-3 px-4 py-6 sm:px-6 lg:gap-6 lg:px-10"
        >
          {/* Left Actions */}
          <div className="flex shrink-0 items-center justify-start gap-2 lg:gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              {isAuthenticated ? (
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-xl border border-navy/80 px-3 py-2 text-sm font-bold text-navy transition-colors hover:border-orange"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-navy text-cream">
                    {userName.trim().charAt(0) || "ح"}
                  </span>

                  <span>{userName || "حسابي"}</span>
                  <span className="text-xs">⌄</span>
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-navy px-6 py-2.5 text-sm font-bold transition-colors hover:bg-navy/90"
                >
                  <span className="whitespace-nowrap text-white">
                    دخول
                  </span>
                </NavLink>
              )}
            </div>

            {renderCart()}
            {renderSearch()}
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

        {/* Search Panel */}
        <div
          inert={!isSearchOpen}
          className={`overflow-hidden border-t border-border-warm bg-white transition-all duration-300 ${
            isSearchOpen
              ? "max-h-52 opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-5 sm:px-6 lg:px-10">
            <form
              dir="rtl"
              onSubmit={(event) => event.preventDefault()}
              className="flex items-center gap-3 rounded-xl border border-navy/30 px-4 py-3 focus-within:border-orange"
            >
              <input
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="ابحث عن لعبة أو باقة..."
                className="min-w-0 flex-1 bg-transparent text-right text-sm text-navy outline-none placeholder:text-gray-600"
              />

              {searchValue && (
                <button
                  type="button"
                  onClick={() => setSearchValue("")}
                  aria-label="مسح البحث"
                  className="text-xl text-navy"
                >
                  ×
                </button>
              )}
            </form>

            <div
              dir="rtl"
              className="flex flex-wrap items-center gap-2 text-xs"
            >
              <span className="text-gray-600">اقتراحات:</span>

              {["باقة سهرة العائلة", "كاتان", "للاعبَين"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSearchValue(item)}
                  className="rounded-full border border-navy/15 px-3 py-1.5 text-navy transition-colors hover:border-orange hover:text-orange"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        userName={userName}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default Header;
