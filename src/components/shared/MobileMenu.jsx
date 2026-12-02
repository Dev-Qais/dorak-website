import { useEffect } from "react";
import { NavLink } from "react-router-dom";

import Brand from "./Brand";
import { navigationLinks } from "../../data/navigation";

function MobileMenu({
  isOpen,
  onClose,
  isAuthenticated = false,
  userName = "",
}) {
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
        isOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="إغلاق القائمة"
        onClick={onClose}
        className={`absolute inset-0 bg-navy/55 backdrop-blur-[3px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Menu panel */}
      <aside
        dir="rtl"
        className={`absolute inset-y-0 right-0 flex w-[min(88%,440px)] flex-col overflow-y-auto bg-[#fffaf6] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-28 top-36 size-72 rounded-full bg-orange/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 bottom-24 size-64 rounded-full bg-purple/10 blur-3xl" />

        {/* Top section */}
        <div className="relative flex items-center justify-between border-b border-navy/10 px-6 py-6">
          <Brand size={34} />

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="flex size-10 items-center justify-center rounded-full border border-navy/15 text-2xl text-navy transition-all hover:border-orange hover:bg-orange hover:text-white"
          >
            ×
          </button>
        </div>

        {/* Intro */}
        <div className="relative px-7 pb-7 pt-10">
          <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-orange">
            DORAK EXPERIENCE
          </span>

          <h2 className="text-3xl font-bold leading-relaxed text-navy">
            وقتك أحلى
            <br />
            <span className="text-orange">مع دورك.</span>
          </h2>

          <p className="mt-3 max-w-[270px] text-sm leading-7 text-gray-600">
            اكتشف عالماً من الألعاب والتجارب التي تجمعكم.
          </p>
        </div>

        {/* Navigation */}
        <nav className="relative flex flex-col px-5">
          {navigationLinks.map((item, index) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between border-b border-navy/10 px-2 py-5 transition-colors duration-200 ${
                  isActive ? "text-orange" : "text-navy hover:text-orange"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-5">
                    <span
                      className={`font-english text-xs transition-colors ${
                        isActive ? "text-orange" : "text-navy/35"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <span className="text-xl font-bold">{item.label}</span>
                  </div>

                  <span
                    className={`text-xl transition-transform duration-300 ${
                      isActive
                        ? "translate-x-0 text-orange"
                        : "translate-x-2 text-navy/30 group-hover:translate-x-0 group-hover:text-orange"
                    }`}
                  >
                    ←
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom actions */}

        {/* Bottom actions */}
        <div className="relative mt-auto px-6 pb-8 pt-10">
          <NavLink
            to={isAuthenticated ? "/account" : "/login"}
            onClick={onClose}
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-navy px-5 text-base font-bold text-white shadow-lg shadow-navy/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange"
          >
            <span className="text-white">
              {isAuthenticated ? userName || "حسابي" : "ابدأ رحلتك معنا"}
            </span>

            <span className="text-xl text-white" aria-hidden="true">
              ←
            </span>
          </NavLink>

          <p className="mt-5 text-center text-[11px] tracking-wide text-navy/40">
            DORAK — MAKE EVERY TURN COUNT
          </p>
        </div>
      </aside>
    </div>
  );
}

export default MobileMenu;
