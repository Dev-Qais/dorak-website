import { useState } from "react";
import {
  UserRound,
  CalendarDays,
  Phone,
  Mail,
  MapPin,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import useRegister from "../../../hooks/useRegister";
import useGovernorates from "../../../hooks/useGovernorates";

function RegisterForm() {
  const registerMutation = useRegister();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname
    ? location.state.from
    : "/account";

  const {
    data: governorates = [],
    isLoading: isLoadingGovernorates,
    isError: isGovernoratesError,
  } = useGovernorates();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    phone: "",
    email: "",
    governorate: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    registerMutation.mutate(formData, {
      onSuccess: () => {
        navigate(redirectTo, { replace: true });
      },
    });
  };

  const inputClass =
    "h-[46px] w-full rounded-xl border border-navy/25 bg-white px-3 text-sm text-navy outline-none transition placeholder:text-gray-400 focus:border-orange";

  const labelClass = "text-xs font-bold text-navy";

  const errorMessage =
    registerMutation.error?.response?.data?.message ||
    "تعذّر إنشاء الحساب، يرجى التحقق من البيانات والمحاولة مجدداً.";

  const validationErrors =
    registerMutation.error?.response?.data?.details || [];

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      {/* First name and last name */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className={labelClass}>
            الاسم الأول
          </label>

          <div className="relative">
            <UserRound
              size={17}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
            />

            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="الاسم"
              autoComplete="given-name"
              required
              className={`${inputClass} pr-9`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className={labelClass}>
            الكنية
          </label>

          <input
            id="lastName"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="الكنية"
            autoComplete="family-name"
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* Date of birth */}
      <div className="flex flex-col gap-2">
        <label htmlFor="dateOfBirth" className={labelClass}>
          تاريخ الميلاد
        </label>

        <div className="relative">
          <CalendarDays
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
          />

          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
            className={`${inputClass} pr-9`}
          />
        </div>
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-2">
        <label htmlFor="phone" className={labelClass}>
          رقم الهاتف
        </label>

        <div className="relative">
          <Phone
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
          />

          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="09XXXXXXXX"
            autoComplete="tel"
            required
            className={`${inputClass} pr-9`}
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label htmlFor="registerEmail" className={labelClass}>
          البريد الإلكتروني
        </label>

        <div className="relative">
          <Mail
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
          />

          <input
            id="registerEmail"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="sami@example.com"
            autoComplete="email"
            required
            className={`${inputClass} pr-9`}
          />
        </div>
      </div>

      {/* Governorate */}
      <div className="flex flex-col gap-2">
        <label htmlFor="governorate" className={labelClass}>
          المحافظة
        </label>

        <div className="relative">
          <MapPin
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
          />

          <select
            id="governorate"
            name="governorate"
            value={formData.governorate}
            onChange={handleChange}
            required
            disabled={isLoadingGovernorates || isGovernoratesError}
            className={`${inputClass} appearance-none pr-9`}
          >
            <option value="">
              {isLoadingGovernorates
                ? "جاري تحميل المحافظات..."
                : "اختر المحافظة"}
            </option>

            {governorates.map((governorate) => (
              <option key={governorate.key} value={governorate.key}>
                {governorate.nameAr}
              </option>
            ))}
          </select>
        </div>

        {isGovernoratesError && (
          <p className="text-xs text-red-600">
            تعذّر تحميل المحافظات، يرجى تحديث الصفحة.
          </p>
        )}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-2">
        <label htmlFor="registerPassword" className={labelClass}>
          كلمة المرور
        </label>

        <div className="relative">
          <LockKeyhole
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/50"
          />

          <input
            id="registerPassword"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            placeholder="8 أحرف على الأقل مع حرف ورقم"
            autoComplete="new-password"
            minLength={8}
            pattern="(?=.*[A-Za-z\u0600-\u06FF])(?=.*[0-9]).{8,}"
            title="يجب أن تحتوي كلمة المرور على 8 محارف على الأقل، وحرف ورقم."
            required
            className={`${inputClass} pr-9 pl-10`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={
              showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/50 hover:text-orange"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        <p className="text-[11px] text-gray-500">
          يجب أن تحتوي على 8 محارف على الأقل، وحرف ورقم.
        </p>
      </div>

      {/* API errors */}
      {registerMutation.isError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
        >
          <p className="font-bold">{errorMessage}</p>

          {validationErrors.map((item, index) => (
            <p key={`${item.field}-${index}`} className="mt-1">
              {item.messages?.join("، ")}
            </p>
          ))}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={registerMutation.isPending || isLoadingGovernorates}
        className="flex h-[50px] items-center justify-center rounded-xl bg-orange px-4 text-sm font-bold text-white transition hover:bg-orange/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {registerMutation.isPending
          ? "جاري إنشاء الحساب..."
          : "إنشاء حساب جديد"}
      </button>
    </form>
  );
}

export default RegisterForm;
