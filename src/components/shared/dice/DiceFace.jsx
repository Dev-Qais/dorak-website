// وجه نرد ثنائي الأبعاد مرسوم بشبكة 3×3.
// يُستخدم في زر «ارمِ النرد!» وفي مؤشر التحميل.

// مواقع النقاط داخل الشبكة (0 = أعلى اليسار، 8 = أسفل اليمين)
const PIP_LAYOUTS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function DiceFace({
  value = 1,
  size = 40,
  // نقطة الوجه 1 بالبرتقالي (هوية دورك) — يمكن إيقافها
  accentCenter = true,
  className = "",
}) {
  const pips = PIP_LAYOUTS[value] || PIP_LAYOUTS[1];
  const pipSize = Math.max(3, Math.round(size * 0.18));
  const isAccent = accentCenter && value === 1;

  return (
    <span
      aria-hidden="true"
      className={`grid grid-cols-3 grid-rows-3 place-items-center rounded-xl border-[2.5px] border-b-[4px] border-navy bg-white ${className}`}
      style={{
        width: size,
        height: size,
        padding: Math.round(size * 0.12),
      }}
    >
      {Array.from({ length: 9 }, (_, index) => (
        <span
          key={index}
          className={`rounded-full ${
            pips.includes(index)
              ? isAccent
                ? "bg-orange"
                : "bg-navy"
              : "bg-transparent"
          }`}
          style={{
            width: isAccent ? pipSize * 1.35 : pipSize,
            height: isAccent ? pipSize * 1.35 : pipSize,
          }}
        />
      ))}
    </span>
  );
}

export default DiceFace;
