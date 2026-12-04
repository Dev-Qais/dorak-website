import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

import useLogin from "../../../hooks/useLogin";

function LoginForm() {
  const loginMutation = useLogin();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname
    ? location.state.from
    : "/account";

  const [formData, setFormData] = useState({
    identifier: "",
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

    loginMutation.mutate(formData, {
      onSuccess: () => {
        navigate(redirectTo, { replace: true });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      {/* Email or Phone */}
      <div className="flex flex-col gap-2">
        <label htmlFor="identifier" className="text-sm font-bold text-navy">
          البريد الإلكتروني أو رقم الهاتف
        </label>

        <div className="flex h-[48px] items-center gap-3 rounded-xl border border-navy/25 bg-white px-3 focus-within:border-orange">
          <Mail size={18} className="shrink-0 text-navy/60" />

          <input
            id="identifier"
            name="identifier"
            type="text"
            value={formData.identifier}
            onChange={handleChange}
            placeholder="sami@example.com"
            autoComplete="username"
            required
            className="h-full w-full bg-transparent text-sm text-navy outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Password */}
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-bold text-navy">
          كلمة المرور
        </label>

        <div className="flex h-[48px] items-center gap-3 rounded-xl border border-navy/25 bg-white px-3 focus-within:border-orange">
          <LockKeyhole size={18} className="shrink-0 text-navy/60" />

          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            placeholder="أدخل كلمة المرور"
            autoComplete="current-password"
            required
            className="h-full w-full bg-transparent text-sm text-navy outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="shrink-0 text-navy/60 transition hover:text-orange"
            aria-label={
              showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            }
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* API Error */}
      {loginMutation.isError && (
        <p role="alert" className="text-sm text-red-600">
          {loginMutation.error?.response?.data?.message ||
            "تعذّر تسجيل الدخول، تحقق من بياناتك وحاول مجدداً."}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loginMutation.isPending}
        className="flex h-[50px] items-center justify-center rounded-xl bg-orange px-4 text-sm font-bold text-white transition hover:bg-orange/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loginMutation.isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
      </button>
    </form>
  );
}

export default LoginForm;
