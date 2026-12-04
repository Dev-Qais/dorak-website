import SectionHeading from "./SectionHeading";

/** قسم "عن لعبة ..." — بدون بوردر أو ظل، ويتبع اللعبة المختارة. */
function ProductAbout({ product, title = `عن لعبة ${product.name}` }) {
  return (
    <section dir="rtl">
      <SectionHeading>{title}</SectionHeading>

      {product.description ? (
        <p className="mt-2 text-sm leading-[1.9] text-[#475569]">
          {product.description}
        </p>
      ) : (
        <p className="mt-2 text-sm leading-[1.9] text-[#94A3B8]">
          لا يوجد وصف لهذه اللعبة في قاعدة البيانات بعد.
        </p>
      )}
    </section>
  );
}

export default ProductAbout;
