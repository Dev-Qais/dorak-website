import { Link } from "react-router-dom";
import { Compass, House, LayoutGrid } from "lucide-react";

function NotFoundPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[70vh] w-full items-center justify-center px-4 py-16"
    >
      <section className="w-full max-w-[520px] rounded-[22px] border-2 border-navy bg-[#fff9f5] px-6 py-10 text-center shadow-[4px_4px_0_#121f3b]">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border-[1.5px] border-navy bg-cream text-orange">
          <Compass size={30} />
        </div>

        <p className="mt-5 font-english text-4xl font-black text-orange">404</p>

        <h1 className="mt-2 text-xl font-extrabold text-navy">
          الصفحة غير موجودة
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          يبدو أن الرابط الذي فتحته غير صحيح أو أن الصفحة لم تعد متاحة. جرّب
          العودة للرئيسية أو تصفّح كتالوج الألعاب.
        </p>

        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-navy bg-orange px-5 py-2.5 text-sm font-bold text-white shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-orange-active"
          >
            <House size={16} />
            <span>الصفحة الرئيسية</span>
          </Link>

          <Link
            to="/catalog"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-navy bg-white px-5 py-2.5 text-sm font-bold text-navy shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-cream"
          >
            <LayoutGrid size={16} />
            <span>تصفّح الكتالوج</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;
