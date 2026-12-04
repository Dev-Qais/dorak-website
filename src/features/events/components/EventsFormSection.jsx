
import { useState } from "react";
import { CalendarDays, Building2, Sparkles } from "lucide-react";

import useCreateEventRequest from "../../../hooks/useCreateEventRequest";
import useGovernorates from "../../../hooks/useGovernorates";

import B2BEventForm from "../../home/components/B2BEventForm";
import B2BSubscriptionForm from "../../home/components/B2BSubscriptionForm";

const initialForm = {
  name: "",
  organization: "",
  phone: "",
  requestedDate: "",
  estimatedPeople: "",
  governorate: "",
  details: "",
};

function EventsFormSection() {
  const [requestType, setRequestType] = useState("event");
  const [form, setForm] = useState(initialForm);

  const {
    data: governorates = [],
    isLoading: isGovernoratesLoading,
    isError: isGovernoratesError,
  } = useGovernorates();

  const {
    mutate: submitEventRequest,
    isPending,
    isSuccess,
    isError,
    error,
    reset,
  } = useCreateEventRequest();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      requestType,
      governorate: form.governorate,
      estimatedPeople: Number(form.estimatedPeople),
      details: form.details.trim(),
      phone: form.phone.trim(),
      website: "",
    };

    if (requestType === "b2b") {
      payload.organization = form.organization.trim();
    }

    if (form.requestedDate) {
      payload.requestedDate = form.requestedDate;
    }

    submitEventRequest(payload);
  };

  const handleRequestTypeChange = (type) => {
    if (type === requestType || isPending) return;

    setRequestType(type);
    reset();
  };

  const formProps = {
    form,
    onChange: handleChange,
    onSubmit: handleSubmit,
    governorates,
    isGovernoratesLoading,
    isGovernoratesError,
    isPending,
    isError,
    error,
  };

  return (
    <section
      id="events-form"
      dir="rtl"
      className="scroll-mt-24 bg-[#fff2eb] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#6d4092]/10 px-4 py-2 text-sm font-bold text-[#6d4092]">
            <Sparkles size={16} />
            خلينا نبدأ التجربة
          </span>

          <h2 className="mt-6 text-3xl leading-relaxed font-black text-[#121f3b] sm:text-4xl md:text-5xl">
            احكيلنا شو <span className="text-[#f47929]">ببالك!</span>
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#7a869a] sm:text-base">
            عبّي التفاصيل التالية، وفريق دورك رح يتواصل معك
            لنرتب كل شيء ونجهزلك التجربة المناسبة.
          </p>
        </div>

        <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] border-2 border-[#121f3b] bg-[#fffbf8] shadow-[8px_8px_0_#121f3b]">
          <div className="bg-[#121f3b] px-6 py-7 text-white sm:px-9">
            <h3 className="text-xl font-extrabold sm:text-2xl">
              نوع الطلب
            </h3>
            <p className="mt-2 text-sm text-white/55">
              اختر نوع التجربة التي تريد تجهيزها
            </p>
          </div>

          <div className="p-5 sm:p-9">
            <div className="mb-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRequestTypeChange("event")}
                disabled={isPending}
                className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border-2 p-3 font-bold transition ${
                  requestType === "event"
                    ? "border-[#f47929] bg-[#fff2eb] text-[#f47929]"
                    : "border-[#121f3b]/10 bg-white text-[#121f3b] hover:border-[#f47929]/50"
                }`}
              >
                <CalendarDays size={25} />
                <span className="text-sm">تجهيز فعالية</span>
              </button>

              <button
                type="button"
                onClick={() => handleRequestTypeChange("b2b")}
                disabled={isPending}
                className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border-2 p-3 font-bold transition ${
                  requestType === "b2b"
                    ? "border-[#6d4092] bg-[#6d4092]/5 text-[#6d4092]"
                    : "border-[#121f3b]/10 bg-white text-[#121f3b] hover:border-[#6d4092]/50"
                }`}
              >
                <Building2 size={25} />
                <span className="text-sm">اشتراك مقهى / مدرسة</span>
              </button>
            </div>

            {isSuccess ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
                  ✓
                </div>

                <h3 className="text-xl font-extrabold text-[#121f3b]">
                  تم إرسال طلبك بنجاح!
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#7a869a]">
                  وصلنا طلبك، ورح يتواصل معك فريق دورك لمتابعة التفاصيل.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setRequestType("event");
                    reset();
                  }}
                  className="mt-6 rounded-xl bg-[#6d4092] px-8 py-3 font-bold text-white transition hover:bg-[#593477]"
                >
                  إرسال طلب جديد
                </button>
              </div>
            ) : requestType === "event" ? (
              <B2BEventForm {...formProps} />
            ) : (
              <B2BSubscriptionForm {...formProps} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventsFormSection;
