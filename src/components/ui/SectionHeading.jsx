function SectionHeading({
  title,
  description,
  align = "right",
  className = "",
}) {
  const alignment = {
    right: "text-right",
    center: "text-center",
    left: "text-left",
  };

  return (
    <div className={`space-y-3 ${alignment[align]} ${className}`}>
      <h2 className="text-2xl font-bold text-navy md:text-3xl">{title}</h2>

      {description && (
        <p className="text-base leading-relaxed text-gray-600">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;
