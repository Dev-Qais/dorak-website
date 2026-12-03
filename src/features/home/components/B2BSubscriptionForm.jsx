
const inputClass =
  "w-full rounded-xl border-2 border-[#121f3b]/15 bg-white px-4 py-3 text-sm text-[#121f3b] outline-none transition placeholder:text-[#7a869a]/70 focus:border-[#f47929]";

const labelClass = "mb-2 block text-sm font-bold text-[#121f3b]";

function B2BSubscriptionForm({
  form,
  onChange,
  onSubmit,
  governorates,
  isGovernoratesLoading,
  isGovernoratesError,
  isPending,
  isError,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="request-name" className={labelClass}>
            اسم المسؤول
          </label>

          <input
            id="request-name"
            name="name"
            value={form.name}
            onChange={onChange}
            className={inputClass}
            placeholder="أدخل اسمك"
            minLength={2}
            maxLength={160}
            required
          />
        </div>

        <div>
          <label htmlFor="request-organization" className={labelClass}>
            اسم الجهة
          </label>

          <input
            id="request-organization"
            name="organization"
            value={form.organization}
            onChange={onChange}
            className={inputClass}
            placeholder="اسم المقهى أو المدرسة"
            maxLength={180}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="request-phone" className={labelClass}>
            رقم الواتساب
          </label>

          <input
            id="request-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={onChange}
            className={inputClass}
            placeholder="09xxxxxxxx"
            required
          />
        </div>

        <div>
          <label htmlFor="request-governorate" className={labelClass}>
            المحافظة
          </label>

          <select
            id="request-governorate"
            name="governorate"
            value={form.governorate}
            onChange={onChange}
            className={inputClass}
            disabled={isGovernoratesLoading || isGovernoratesError}
            required
          >
            <option value="" disabled>
              {isGovernoratesLoading
                ? "جاري تحميل المحافظات..."
                : isGovernoratesError
                  ? "تعذر تحميل المحافظات"
                  : "اختر المحافظة"}
            </option>

            {governorates.map((governorate) => (
              <option
                key={governorate.key}
                value={governorate.key}
              >
                {governorate.nameAr}
              </option>
            ))}
          </select>

          {isGovernoratesError && (
            <p className="mt-2 text-xs text-red-600">
              تعذر تحميل المحافظات. حاول تحديث الصفحة.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="request-date" className={labelClass}>
            تاريخ الفعالية (اختياري)
          </label>

          <input
            id="request-date"
            name="requestedDate"
            type="date"
            value={form.requestedDate}
            onChange={onChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="request-people" className={labelClass}>
            عدد المشاركين / الطاولات
          </label>

          <input
            id="request-people"
            name="estimatedPeople"
            type="number"
            min="1"
            max="5000"
            value={form.estimatedPeople}
            onChange={onChange}
            className={inputClass}
            placeholder="مثلاً 40"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="request-details" className={labelClass}>
          ملاحظات سريعة
        </label>

        <textarea
          id="request-details"
          name="details"
          value={form.details}
          onChange={onChange}
          className={`${inputClass} min-h-28 resize-y`}
          placeholder="احكيلنا عن طلبك والتفاصيل اللي بتهمك..."
          minLength={5}
          maxLength={2000}
          required
        />
      </div>

      <input
        type="text"
        name="website"
        value=""
        readOnly
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {isError && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
        >
          {error?.response?.data?.message ||
            "صار خطأ أثناء إرسال الطلب. حاول مرة ثانية."}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending || isGovernoratesLoading || isGovernoratesError}
        className="w-full rounded-xl bg-[#6d4092] px-5 py-4 font-extrabold text-white shadow-[0_4px_0_#492b65] transition hover:bg-[#593477] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "جاري إرسال الطلب..." : "إرسال الطلب"}
      </button>

      <p className="text-center text-xs leading-6 text-[#7a869a]">
        سيتواصل معك منسّق الفعاليات عبر واتساب خلال ساعتين · بحد أقصى
      </p>
    </form>
  );
}

export default B2BSubscriptionForm;
