
import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");

  const isLogin = activeTab === "login";

  return (
    <main
      dir="rtl"
      className="flex min-h-[766px] flex-col items-center bg-page px-4 py-10"
    >
      <section className="w-full max-w-[480px] rounded-[22px] border-2 border-navy bg-[#fff9f5] px-6 py-[26px] shadow-[4px_4px_0px_#121f3b]">

        {/* Tabs */}
        <div className="flex w-full items-center gap-1 rounded-xl border-[1.5px] border-navy bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("register")}
            className={`flex h-[42px] flex-1 items-center justify-center rounded-[9px] text-[13px] font-bold transition-colors ${
              !isLogin
                ? "bg-navy text-white"
                : "text-navy hover:bg-cream"
            }`}
          >
            إنشاء حساب جديد
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("login")}
            className={`flex h-[42px] flex-1 items-center justify-center rounded-[9px] text-[13px] font-bold transition-colors ${
              isLogin
                ? "bg-navy text-white"
                : "text-navy hover:bg-cream"
            }`}
          >
            تسجيل الدخول
          </button>
        </div>

        {/* Intro */}
        <div className="mt-[18px] flex flex-col items-start gap-[6px]">
          <span className="rounded-full border-[1.5px] border-navy bg-yellow px-3 py-1 text-[12px] leading-[18px] text-navy">
            {isLogin ? "أهلاً بعودتك" : "أهلاً بك في دورك"}
          </span>

          <h1 className="text-right text-[18px] font-bold leading-[26px] text-navy">
            {isLogin
              ? "سجّل دخولك لمتابعة الحجز"
              : "أنشئ حسابك وابدأ اللعب"}
          </h1>

          <p className="text-right text-[12px] leading-[18px] text-[#475569]">
            {isLogin
              ? "تابع طلباتك وعناوين التوصيل المحفوظة بسهولة داخل حلب."
              : "أنشئ حسابك لتتمكن من متابعة طلباتك وتجربة دورك."}
          </p>
        </div>

        {/* Forms */}
        {isLogin ? <LoginForm /> : <RegisterForm />}

      </section>

      {/* Trust Line */}
      <div className="mt-5 flex items-center justify-center gap-2 text-center text-[12px] text-[#64748b]">
        <span>
          بياناتك محمية ومخصّصة لتأكيد وتوصيل طلباتك فقط
        </span>
        <ShieldCheck size={16} />
      </div>
    </main>
  );
}

export default AuthPage;
