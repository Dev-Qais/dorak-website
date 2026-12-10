import { NavLink, useNavigate } from "react-router-dom";
import { House, LayoutGrid, ShoppingCart, User } from "lucide-react";

import useCartStore from "../../store/cartStore";
import useAuthStore from "../../store/authStore";

// شريط التنقل السفلي للموبايل (Client/MobileBottomNav)
// الترتيب من اليمين لليسار: الرئيسية، الكتالوج، ارمِ النرد، السلة، حسابي.

const ACTIVE = "text-orange";
const INACTIVE = "text-[#64748B]";

function NavItem({ to, end = false, icon: Icon, label, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive: active }) => {
        return `flex h-full flex-1 flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors ${
          active ? ACTIVE : INACTIVE
        }`;
      }}
    >
      <span className="relative">
        <Icon size={22} strokeWidth={2.1} />
        {children}
      </span>
      <span>{label}</span>
    </NavLink>
  );
}

function MobileBottomNav() {
  const navigate = useNavigate();

  const cartCount = useCartStore((state) => state.items.length);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const accountPath = isAuthenticated ? "/account" : "/login";

  const handleRollDice = () => {
    // ينقل إلى قسم رمي النرد في الصفحة الرئيسية؛ HomePage يتولّى التمرير إليه.
    navigate({ pathname: "/", hash: "#dice-roll" });
  };

  return (
    <nav
      dir="rtl"
      aria-label="التنقل السفلي"
      className="fixed bottom-0 inset-x-0 z-50 box-content flex h-16 items-center justify-around border-t-[1.5px] border-[#121F3B] bg-white px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <NavItem to="/" end icon={House} label="الرئيسية" />
      <NavItem to="/catalog" icon={LayoutGrid} label="الكتالوج" />

      {/* الزر الأوسط البارز */}
      <button
        type="button"
        onClick={handleRollDice}
        className="flex h-full flex-1 flex-col items-center justify-end gap-1 pb-1.5"
      >
        {/* حجر النرد نفسه هو المربع: أرضية برتقالية كاملة ونقاط بيضاء (وجه 3) */}
        <span className="-mt-7 block h-12 w-12 overflow-hidden rounded-2xl border-2 border-[#121F3B] bg-[#F47929] p-0 shadow-[3px_3px_0_#121F3B] transition-transform active:translate-y-0.5 active:shadow-[1px_1px_0_#121F3B]">
          <svg viewBox="0 0 48 48" className="block h-full w-full" aria-hidden="true">
            <rect width="48" height="48" fill="#F47929" />
            <circle cx="14" cy="14" r="4.5" fill="#FFFFFF" />
            <circle cx="24" cy="24" r="4.5" fill="#FFFFFF" />
            <circle cx="34" cy="34" r="4.5" fill="#FFFFFF" />
          </svg>
        </span>
        <span className="text-[11px] font-black text-navy">ارمِ النرد</span>
      </button>

      <NavItem to="/cart" icon={ShoppingCart} label="السلة">
        {cartCount > 0 && (
          <span className="absolute -right-2.5 -top-2 flex min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-orange px-1 font-english text-[10px] font-bold leading-[14px] text-white">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </NavItem>

      <NavItem to={accountPath} icon={User} label="حسابي" />
    </nav>
  );
}

export default MobileBottomNav;
