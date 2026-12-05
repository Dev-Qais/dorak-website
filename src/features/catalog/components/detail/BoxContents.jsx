// import { CheckCircle } from "@phosphor-icons/react";

// import SectionHeading from "./SectionHeading";
// import { useProductBox } from "../../../../hooks/catalog/useProductBox";

// /**
//  * قسم "ماذا داخل الباقة/اللعبة؟" — جرد القطع.
//  * المصدر: GET /box/{slug} (حقل componentsChecklist).
//  * للباقة: إذا لم يرجع الجرد، نعرض أسماء ألعابها الآتية من GET /products/{slug}.
//  */
// function BoxContents({ product }) {
//   const isBundle = product.type === "bundle";
//   const { data: box, isLoading } = useProductBox(product.slug);

//   const gameNames = (product.games || [])
//     .map((game) => game.name)
//     .filter(Boolean);

//   const items =
//     box?.components?.length > 0
//       ? box.components
//       : isBundle
//         ? gameNames
//         : [];

//   return (
//     <section dir="rtl">
//       <SectionHeading>
//         {isBundle ? "ماذا داخل الباقة؟" : "ماذا داخل اللعبة؟"}
//       </SectionHeading>

//       {items.length > 0 ? (
//         <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
//           {items.map((item) => (
//             <li
//               key={item}
//               className="flex items-center gap-2 rounded-xl border-[1.5px] border-[#EAD7C9] bg-[#FFF9F5] px-3 py-2.5 text-[13px] font-bold text-black"
//             >
//               <CheckCircle
//                 size={16}
//                 weight="bold"
//                 className="shrink-0 text-[#F47929]"
//               />
//               <span className="min-w-0 truncate">{item}</span>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="mt-2 text-sm leading-[1.9] text-[#94A3B8]">
//           {isLoading
//             ? "جارٍ تحميل قائمة القطع..."
//             : "لم يُدخَل جرد القطع لهذا المنتج في لوحة التحكم بعد."}
//         </p>
//       )}
//     </section>
//   );
// }

// export default BoxContents;
