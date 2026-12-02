function Input({ label, error, id, className = "", ...props }) {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label htmlFor={id} className="block font-bold text-navy">
          {label}
        </label>
      )}

      <input
        id={id}
        className={`
          w-full rounded-xl border-2 bg-white px-4 py-3
          text-navy outline-none transition-colors
          placeholder:text-gray-600
          focus:border-orange
          ${error ? "border-red-500" : "border-border-warm"}
          ${className}
        `}
        {...props}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default Input;
