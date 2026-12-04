function PageLoader({ label = "جارٍ التحميل..." }) {
  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4"
    >
      <span
        aria-hidden="true"
        className="size-10 animate-spin rounded-full border-[3px] border-cream border-t-orange"
      />

      <p className="text-sm font-bold text-navy/70">{label}</p>
    </div>
  );
}

export default PageLoader;
