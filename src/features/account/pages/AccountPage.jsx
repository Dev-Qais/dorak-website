import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  CircleUserRound,
  Clock3,
  Crown,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";
import useAuthStore from "../../../store/authStore";

const MotionDiv = motion.div;

function getInitials(firstName, lastName) {
  return `${firstName?.[0] || ""}${lastName?.[0] || ""}` || "D";
}

function formatDate(date) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("ar", {
    year: "numeric",
    month: "long",
  }).format(parsedDate);
}

function InfoCard({ icon: Icon, label, value, description }) {
  return (
    <div className="group flex min-w-0 items-start gap-4 rounded-2xl border border-[#eae6e2] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#f47929]/30 hover:shadow-[0_14px_35px_rgba(18,31,59,0.06)] sm:p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff2eb] text-[#f47929] transition-colors duration-300 group-hover:bg-[#f47929] group-hover:text-white">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      <div className="min-w-0">
        <p className="mb-2 text-xs text-[#9299a5]">{label}</p>

        <p className="truncate text-sm font-bold text-[#121f3b] sm:text-base">
          {value || "غير متوفر"}
        </p>

        {description && (
          <p className="mt-1 text-xs text-[#a5abb5]">{description}</p>
        )}
      </div>
    </div>
  );
}

function AccountPage() {
  const user = useAuthStore((state) => state.user);

  const firstName = user?.firstName || "";
  const lastName = user?.lastName || "";
  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const initials = getInitials(firstName, lastName);

  const accountDetails = [
    {
      icon: Mail,
      label: "البريد الإلكتروني",
      value: user?.email,
      description: "البريد المرتبط بحسابك",
    },
    {
      icon: Phone,
      label: "رقم الهاتف",
      value: user?.phone,
      description: "رقم التواصل الخاص بك",
    },
    {
      icon: MapPin,
      label: "المحافظة",
      value: user?.governorate,
      description: "موقعك المسجل في دورك",
    },
    {
      icon: CalendarDays,
      label: "تاريخ الانضمام",
      value: formatDate(user?.createdAt),
      description: "منذ انضمامك إلى عائلة دورك",
    },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#fffbf8] pb-20 pt-7 sm:pt-10"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-7 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[13px]"
        >
          <Link
            to="/"
            className="text-[#939aa7] transition-colors hover:text-[#f47929]"
          >
            الرئيسية
          </Link>

          <ChevronLeft size={15} className="text-[#c3c5ca]" />

          <span className="font-bold text-[#121f3b]">حسابي</span>
        </nav>

        {/* Hero */}
        <MotionDiv
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative isolate mb-8 overflow-hidden rounded-[28px] bg-[#101c35] text-white shadow-[0_25px_65px_rgba(18,31,59,0.13)] sm:rounded-[36px]"
        >
          {/* Background details */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-24 -top-36 h-[360px] w-[360px] rounded-full border border-white/[0.07]" />
            <div className="absolute -left-12 -top-24 h-[270px] w-[270px] rounded-full border border-white/[0.07]" />
            <div className="absolute -bottom-48 right-[30%] h-[420px] w-[420px] rounded-full bg-[#f47929]/10 blur-[100px]" />
            <div className="absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full bg-[#6d4092]/20 blur-[90px]" />

            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                maskImage:
                  "linear-gradient(to left, transparent, black, transparent)",
              }}
            />
          </div>

          <div className="relative flex flex-col gap-9 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-12">
            {/* Welcome */}
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffc233]/25 bg-[#ffc233]/[0.08] px-4 py-2">
                <Sparkles size={14} className="text-[#ffc233]" />
                <span className="text-[11px] font-semibold tracking-wide text-[#ffc233]">
                  مساحتك الخاصة في دورك
                </span>
              </div>

              <p className="mb-3 text-sm text-white/55">
                أهلاً بعودتك، يسعدنا وجودك معنا
              </p>

              <h1 className="text-3xl font-extrabold leading-[1.5] tracking-tight sm:text-4xl lg:text-[46px]">
                {fullName || "مرحباً بك"}
                <span className="text-[#f47929]">.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
                كل تفاصيل تجربتك مع دورك أصبحت أقرب إليك. تابع طلباتك، وأدر
                معلومات حسابك بكل سهولة.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs text-white/75">
                  <ShieldCheck size={15} className="text-[#ffc233]" />
                  حسابك الشخصي
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs text-white/75">
                  <BadgeCheck size={15} className="text-[#f47929]" />
                  مرحباً بك في دورك
                </span>
              </div>
            </div>

            {/* Profile Identity */}
            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-md sm:min-w-[270px] sm:p-6 lg:flex-col lg:items-center lg:justify-center lg:rounded-[28px] lg:px-10 lg:py-8">
              <div className="relative">
                <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border border-[#ffc233]/30 bg-gradient-to-br from-[#f47929] to-[#b84b16] text-2xl font-extrabold text-white shadow-[0_12px_35px_rgba(244,121,41,0.25)] sm:h-[90px] sm:w-[90px] sm:text-3xl">
                  {initials}
                </div>

                <span className="absolute -bottom-2 -left-2 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-[#101c35] bg-[#ffc233] text-[#101c35]">
                  <Crown size={12} fill="currentColor" />
                </span>
              </div>

              <div className="min-w-0 lg:text-center">
                <p className="mb-1 text-xs text-white/45">حساب دورك</p>

                <h2 className="truncate text-lg font-bold text-white">
                  {fullName || "عميل دورك"}
                </h2>

                <p className="mt-1 truncate text-xs text-white/45">
                  {user?.email || "أهلاً بك في دورك"}
                </p>
              </div>
            </div>
          </div>

          <div className="h-[3px] bg-gradient-to-l from-[#ffc233] via-[#f47929] to-transparent" />
        </MotionDiv>

        {/* Section Heading */}
        <MotionDiv
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5 flex items-end justify-between gap-4"
        >
          <div>
            <p className="mb-2 text-[11px] font-bold tracking-[0.12em] text-[#f47929]">
              YOUR EXPERIENCE
            </p>

            <h2 className="text-xl font-extrabold text-[#121f3b] sm:text-2xl">
              ماذا تريد أن تفعل؟
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#9299a5] sm:text-sm">
              اختر الخدمة التي تريد الوصول إليها.
            </p>
          </div>

          <div className="hidden items-center gap-2 text-xs text-[#a1a6b0] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f47929]" />
            لوحة حسابك
          </div>
        </MotionDiv>

        {/* Orders Feature */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mb-12"
        >
          <Link
            to="/account/orders"
            className="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#e9e1d9] bg-white p-6 shadow-[0_12px_40px_rgba(18,31,59,0.035)] transition-all duration-500 hover:-translate-y-1 hover:border-[#f47929]/40 hover:shadow-[0_24px_55px_rgba(18,31,59,0.09)] sm:p-9 lg:flex-row lg:items-center lg:p-10"
          >
            <div className="pointer-events-none absolute -left-20 -top-28 h-[320px] w-[320px] rounded-full border border-[#f47929]/[0.08] transition-transform duration-700 group-hover:scale-110" />

            <div className="pointer-events-none absolute -left-8 -top-16 h-[230px] w-[230px] rounded-full border border-[#f47929]/[0.08]" />

            <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#fff2eb] opacity-80 blur-[65px]" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
              <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[25px] bg-[#121f3b] text-[#ffc233] shadow-[0_12px_30px_rgba(18,31,59,0.16)] transition-transform duration-500 group-hover:rotate-[-5deg] group-hover:scale-105 sm:h-[94px] sm:w-[94px]">
                <Package size={39} strokeWidth={1.4} />

                <span className="absolute -bottom-2 -left-2 flex h-8 w-8 items-center justify-center rounded-xl border-[3px] border-white bg-[#f47929] text-white">
                  <ArrowUpLeft size={15} />
                </span>
              </div>

              <div className="max-w-xl">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold tracking-wide text-[#f47929]">
                    ORDERS & BOOKINGS
                  </span>

                  <span className="h-1 w-1 rounded-full bg-[#d6d0ca]" />

                  <span className="text-[11px] text-[#a0a5ae]">
                    تابع كل شيء من مكان واحد
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#121f3b] transition-colors group-hover:text-[#f47929] sm:text-3xl">
                  طلباتي وحجوزاتي
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#8b929f]">
                  لا تفوّت أي تفصيل. استعرض طلباتك السابقة والحالية، وتابع حالة
                  كل طلب وتفاصيله بسهولة.
                </p>
              </div>
            </div>

            <div className="relative mt-7 flex items-center justify-between gap-4 border-t border-[#f0ebe6] pt-5 sm:mt-8 lg:mt-0 lg:border-0 lg:pt-0">
              <span className="text-xs text-[#9ba1aa]">
                جميع طلباتك في مكان واحد
              </span>

              <span className="inline-flex h-12 items-center gap-3 rounded-xl bg-[#f47929] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(244,121,41,0.2)] transition-all duration-300 group-hover:bg-[#121f3b] group-hover:shadow-[0_10px_25px_rgba(18,31,59,0.18)]">
                استعرض طلباتي
                <ArrowLeft
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </span>
            </div>
          </Link>
        </MotionDiv>

        {/* Account Details */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-2 text-[11px] font-bold tracking-[0.12em] text-[#f47929]">
                ACCOUNT DETAILS
              </p>

              <h2 className="text-xl font-extrabold text-[#121f3b] sm:text-2xl">
                لمحة عن حسابك
              </h2>

              <p className="mt-2 text-xs leading-6 text-[#9299a5] sm:text-sm">
                المعلومات المسجلة في حسابك لدى دورك.
              </p>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-[#eee5de] bg-white text-[#f47929] sm:flex">
              <CircleUserRound size={23} strokeWidth={1.6} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {accountDetails.map((item, index) => (
              <MotionDiv
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.07 }}
              >
                <InfoCard {...item} />
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Footer Note */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#eee8e2] pt-6 sm:flex-row">
          <div className="flex items-center gap-2 text-xs text-[#a2a7b0]">
            <ShieldCheck size={15} className="text-[#f47929]" />
            بيانات حسابك محفوظة ضمن حسابك الشخصي
          </div>

          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#121f3b]">
            DORAK
            <span className="h-1 w-1 rounded-full bg-[#f47929]" />
            <span className="font-normal text-[#a2a7b0]">مساحتك الخاصة</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AccountPage;
