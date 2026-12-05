
import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUser, FaSignOutAlt, FaArrowLeft } from "react-icons/fa";

import Brand from "./Brand";
import { navigationLinks } from "../../data/navigation";
import useAuthStore, { getUserDisplayName } from "../../store/authStore";

function MobileMenu({ isOpen, onClose, isAuthenticated = false, userName = "" }) {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/");
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div
      inert={!isOpen}
      className={`fixed inset-0 z-[60] lg:hidden ${
        isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
    >
      <button
        type="button"
        aria-label="إغلاق القائمة"
        onClick={onClose}
        className={`absolute inset-0 bg-navy/55 backdrop-blur-[3px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        dir="rtl"
        className={`absolute inset-y-0 right-0 flex w-[min(88%,440px)] flex-col overflow-y-auto bg-[#fffaf6] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-navy/10 px-6 py-5">
          <Brand size={30} />

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="flex size-9 items-center justify-center rounded-full border border-navy/15 text-xl text-navy transition-colors hover:border-orange hover:bg-orange hover:text-white"
          >
            ×
          </button>
        </div>

        {/* Intro */}
        <div className="relative px-7 pb-6 pt-8">
          <span className="mb-3 block text-[10px] font-bold tracking-[0.2em] text-orange">
            DORAK EXPERIENCE
          </span>

          <h2 className="text-[27px] font-bold leading-relaxed text-navy">
            وقتك أحلى
            <br />
            <span className="text-orange">مع دورك.</span>
          </h2>

          <p className="mt-2 max-w-[270px] text-sm leading-7 text-gray-600">
            اكتشف عالماً من الألعاب والتجارب التي تجمعكم.
          </p>
        </div>

        {/* Navigation */}
        <nav className="relative flex flex-col px-6">
          {navigationLinks.map((item, index) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between border-b border-navy/10 px-1 py-4 transition-colors ${
                  isActive ? "text-orange" : "text-navy hover:text-orange"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="text-base font-bold">{item.label}</span>
                  <span
                    className={`text-xs ${
                      isActive ? "text-orange" : "text-navy/30"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="relative mt-auto space-y-3 px-6 pb-7 pt-8">
          {isAuthenticated ? (
            <>
              <NavLink
                to="/account"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white p-3 transition-colors hover:border-orange/40"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                  <FaUser size={15} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-gray-500">حسابي</span>
                  <span className="block truncate text-sm font-bold text-navy">
                    {userName || getUserDisplayName(user) || "مستخدم دورك"}
                  </span>
                </span>

                <FaArrowLeft className="text-xs text-navy/40" />
              </NavLink>

              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
              >
                <FaSignOutAlt size={14} />
                تسجيل الخروج
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/catalog"
                onClick={onClose}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange px-4 text-sm font-bold text-white transition-colors hover:bg-[#e96b20]"
              >
                تصفح الألعاب الآن
                <FaArrowLeft size={12} />
              </NavLink>

              <NavLink
                to="/login"
                onClick={onClose}
                className="flex min-h-12 w-full items-center justify-center rounded-lg border border-navy bg-white px-4 text-sm font-bold text-navy transition-colors hover:bg-cream"
              >
                تسجيل الدخول / إنشاء حساب
              </NavLink>
            </>
          )}

          <p className="pt-2 text-center text-[10px] tracking-wide text-navy/40">
            DORAK — MAKE EVERY TURN COUNT
          </p>
        </div>
      </aside>
    </div>
  );
}

export default MobileMenu;
