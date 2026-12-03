
import { useState } from "react";
import { X } from "lucide-react";

import useCreateEventRequest from "../../../hooks/useCreateEventRequest";
import useGovernorates from "../../../hooks/useGovernorates";

import B2BEventForm from "./B2BEventForm";
import B2BSubscriptionForm from "./B2BSubscriptionForm";

const initialForm = {
  name: "",
  organization: "",
  phone: "",
  requestedDate: "",
  estimatedPeople: "",
  governorate: "",
  details: "",
};

function B2BModal({ isOpen, onClose }) {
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

  const handleClose = () => {
    if (isPending) return;

    onClose();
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
    if (type === requestType) return;

    setRequestType(type);
    reset();
  };

  const handleReset = () => {
    setForm(initialForm);
    setRequestType("event");
    reset();
  };

  if (!isOpen) return null;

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
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#121f3b]/65 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="b2b-modal-title"
        className="relative max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-3xl border-[2.5px] border-[#121f3b] bg-[#fff2eb] p-5 shadow-[8px_8px_0_#121f3b] sm:p-8"
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-3">
          <div>
            <span className="mb-2 inline-flex rounded-full bg-[#6d4092] px-3 py-1 text-xs font-bold text-white">
              B2B
            </span>

            <h2
              id="b2b-modal-title"
              className="text-xl font-extrabold text-[#121f3b] sm:text-2xl"
            >
              طلب تجهيز فعالية أو اشتراك
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            aria-label="إغلاق النافذة"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#121f3b] bg-white text-[#121f3b] shadow-[3px_3px_0_#121f3b] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-6 grid grid-cols-2 rounded-xl border-2 border-[#121f3b]/15 bg-white p-1">
          <button
            type="button"
            onClick={() => handleRequestTypeChange("b2b")}
            disabled={isPending}
            className={`rounded-lg px-2 py-3 text-sm font-bold transition ${
              requestType === "b2b"
                ? "bg-[#6d4092] text-white shadow-sm"
                : "text-[#121f3b] hover:bg-[#fff2eb]"
            }`}
          >
            اشتراك مقهى / مدرسة
          </button>

          <button
            type="button"
            onClick={() => handleRequestTypeChange("event")}
            disabled={isPending}
            className={`rounded-lg px-2 py-3 text-sm font-bold transition ${
              requestType === "event"
                ? "bg-[#6d4092] text-white shadow-sm"
                : "text-[#121f3b] hover:bg-[#fff2eb]"
            }`}
          >
            تجهيز فعالية
          </button>
        </div>

        {/* Success */}
        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
              ✓
            </div>

            <h3 className="mb-2 text-xl font-extrabold text-[#121f3b]">
              تم إرسال طلبك بنجاح!
            </h3>

            <p className="mb-6 text-sm leading-7 text-[#7a869a]">
              وصلنا طلبك، ورح يتواصل معك فريق دورك لمتابعة التفاصيل.
            </p>

            <button
              type="button"
              onClick={() => {
                handleReset();
                onClose();
              }}
              className="rounded-xl bg-[#6d4092] px-8 py-3 font-bold text-white transition hover:bg-[#593477]"
            >
              إغلاق
            </button>
          </div>
        ) : requestType === "event" ? (
          <B2BEventForm {...formProps} />
        ) : (
          <B2BSubscriptionForm {...formProps} />
        )}
      </div>
    </div>
  );
}

export default B2BModal;
