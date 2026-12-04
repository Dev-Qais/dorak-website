/** عنوان قسم مع أيقونة المثلث hero-triangle (بدون بوردر أو ظل). */
function SectionHeading({ children, className = "" }) {
  return (
    <h2
      className={`flex items-center gap-2 text-[17px] font-extrabold text-[#121F3B] ${className}`}
    >
      <img
        src="/assets/catalog/hero-triangle.svg"
        alt=""
        aria-hidden="true"
        className="h-[18px] w-[15px] shrink-0"
      />
      <span>{children}</span>
    </h2>
  );
}

export default SectionHeading;
