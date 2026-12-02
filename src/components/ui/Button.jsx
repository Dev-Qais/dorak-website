
function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-button font-bold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary: "bg-orange text-white hover:bg-orange-active",
    secondary: "bg-navy text-white hover:bg-navy-hover",
    outline:
      "border-2 border-navy bg-transparent text-navy hover:bg-cream",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
