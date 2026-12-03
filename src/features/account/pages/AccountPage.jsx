import useAuthStore from "../../../store/authStore";

function AccountPage() {
  const user = useAuthStore((state) => state.user);

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  return (
    <main dir="rtl" className="min-h-screen bg-page px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-navy">حسابي</h1>

          <p className="mt-2 text-sm text-navy/60">
            أهلاً {fullName || "بك"}، يسعدنا وجودك في دورك.
          </p>
        </header>

        <section className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy">المعلومات الشخصية</h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-navy/50">الاسم الكامل</p>
              <p className="mt-1 font-bold text-navy">{fullName || "—"}</p>
            </div>

            <div>
              <p className="text-xs text-navy/50">البريد الإلكتروني</p>
              <p className="mt-1 font-bold text-navy">{user?.email || "—"}</p>
            </div>

            <div>
              <p className="text-xs text-navy/50">رقم الهاتف</p>
              <p className="mt-1 font-bold text-navy">{user?.phone || "—"}</p>
            </div>

            <div>
              <p className="text-xs text-navy/50">المحافظة</p>
              <p className="mt-1 font-bold text-navy">
                {user?.governorate || "—"}
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AccountPage;
