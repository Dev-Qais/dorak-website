import { Clock, Sparkle, User, Users } from "@phosphor-icons/react";

function Spec({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#EFE6E0] bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-bold text-[#47546A]">
      <Icon size={14} weight="bold" className="text-[#F47929]" />
      <span>{children}</span>
    </span>
  );
}

function ProductAbout({ product, title = `عن لعبة ${product.name}` }) {
  const playersLabel =
    product.playersMin === product.playersMax
      ? `${product.playersMin} لاعبين`
      : `${product.playersMin}-${product.playersMax} لاعبين`;

  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5"
    >
      <h2 className="text-right text-[17px] font-extrabold text-[#121F3B]">
        {title}
      </h2>

      {product.description && (
        <p className="mt-2 text-sm leading-[1.9] text-[#47546A]">
          {product.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-start gap-2 text-right">
        <Spec icon={Users}>{playersLabel}</Spec>

        {product.playTime > 0 && <Spec icon={Clock}>{product.playTime} دقيقة</Spec>}

        <Spec icon={User}>+{product.ageMin} سنة</Spec>

        {product.categoryName && (
          <Spec icon={Sparkle}>{product.categoryName}</Spec>
        )}
      </div>
    </section>
  );
}

export default ProductAbout;
