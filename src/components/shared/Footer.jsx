
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

import Brand from "./Brand";

const exploreLinks = [
  { label: "الرئيسية", to: "/" },
  { label: "كتالوج الألعاب", to: "/catalog" },
  { label: "الباقات الأسبوعية", to: "/catalog?type=bundle" },
  { label: "الألعاب الاستراتيجية المميزة", to: "/catalog" },
  { label: "سهرات ومقاهي (B2B)", to: "/cafes" },
];

const guideLinks = [
  { label: "كيف تعمل دورك؟", to: "/#how-it-works" },
  { label: "الأسئلة الشائعة", to: "/#faq" },
  { label: "ضمان نظافة واكتمال القطع", to: "/#quality" },
  { label: "التوصيل والدفع عند الاستلام", to: "/#delivery" },
];

const socialLinks = [
  { label: "Instagram", icon: FaInstagram, href: "#" },
  { label: "Facebook", icon: FaFacebookF, href: "#" },
  { label: "TikTok", icon: FaTiktok, href: "#" },
];

function Footer() {
  return (
    <footer dir="rtl" className="hidden bg-[#121f3b] text-white md:block">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-5 sm:px-8 md:px-10 md:pt-10 lg:px-12">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-[1fr_1fr_1fr_1.15fr] md:gap-x-8 md:gap-y-0 lg:gap-x-12">

          {/* Brand */}
          <div className="col-span-2 flex flex-col z-40 items-start md:col-span-1">
            <Link to="/" className="inline-flex">
              <Brand size={36} light />
            </Link>

            <div className="mt-4 flex items-center gap-2.5">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors duration-300 hover:border-[#f47929] hover:bg-[#f47929]"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-3 text-sm font-bold">
              استكشف
            </h3>

            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[11px] leading-5 text-white/80 transition-colors hover:text-[#ffc233] sm:text-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guide */}
          <div>
            <h3 className="mb-3 text-sm font-bold">
              دليل الإيجار والثقة
            </h3>

            <ul className="space-y-2.5">
              {guideLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[11px] leading-5 text-white/80 transition-colors hover:text-[#ffc233] sm:text-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 rounded-xl bg-[#17294b] p-4 md:col-span-1 md:rounded-none md:bg-transparent md:p-0">
            <h3 className="mb-2 text-sm font-bold">
              تواصل سريع
            </h3>

            <p className="mb-4 text-[11px] leading-[1.8] text-white/75 sm:text-xs">
              حابب تحجز سهرة؟ فريق دورك جاهز يرد عليك خلال دقائق
              على جميع أسئلتك واستفساراتك.
            </p>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#f47929] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#e96b20]"
            >
              <FaWhatsapp size={16} />
              تواصل عبر واتساب
            </a>

            <p className="mt-3 text-center text-[10px] text-white/70 md:text-right">
              خدمة التوصيل يومياً من 10:00 ص - 10:00 م
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-7 border-t border-white/10 pt-4 md:mt-8">
          <div className="flex flex-col-reverse items-center justify-between gap-3 text-center text-[10px] text-white/65 sm:flex-row">
            <p>
              © 2026 دورك (DORAK) - جميع الحقوق محفوظة
            </p>

            <div className="flex items-center gap-3">
              <Link
                to="/terms"
                className="transition-colors hover:text-white"
              >
                الشروط والأحكام
              </Link>

              <span className="text-white/25">|</span>

              <Link
                to="/privacy"
                className="transition-colors hover:text-white"
              >
                سياسة الخصوصية
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
