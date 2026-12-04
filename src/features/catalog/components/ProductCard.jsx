import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Hourglass,
  Package,
  Sparkle,
  Stack,
  User,
  Users,
} from "@phosphor-icons/react";

function ProductCard({ product }) {
  const [failedImages, setFailedImages] = useState({});

  const isBundle = product.type === "bundle";
  const isAvailable = product.available;
  const productUrl = `/catalog/${encodeURIComponent(
    product.slug || product.id,
  )}`;

  const bundleImages = Array.from({ length: 3 }, (_, index) =>
    product.bundleImages?.[index] || product.cover || null,
  );
  const bundleImageClasses = [
    "relative z-10 h-[126px] w-[86px] rotate-3 group-hover:-translate-y-2.5",
    "relative z-20 h-[142px] w-[98px] group-hover:-translate-y-3",
    "relative z-10 h-[126px] w-[86px] -rotate-3 group-hover:-translate-y-2.5",
  ];

  const gamesSummary =
    isBundle && Array.isArray(product.games) && product.games.length > 0
      ? product.games.map((game) => game.name).join(" · ")
      : product.description;

  function renderProductImage(src, className, alt) {
    const imageStyle = !isAvailable ? "opacity-55 grayscale-[35%]" : "";

    if (!src || failedImages[src]) {
      return (
        <div
          key={`${alt}-${className}`}
          className={`flex shrink-0 items-center justify-center rounded-lg border border-[#121F3B] bg-white text-[#94A3B8] ${imageStyle} ${className}`}
        >
          <Package size={28} weight="bold" />
        </div>
      );
    }

    return (
      <img
        key={`${alt}-${className}`}
        src={src}
        alt={alt}
        onError={() =>
          setFailedImages((previous) => ({ ...previous, [src]: true }))
        }
        className={`shrink-0 rounded-lg border border-[#121F3B] bg-white object-cover shadow-[2px_2px_0_#121F3B] transition-transform duration-300 ease-out ${imageStyle} ${className}`}
      />
    );
  }

  return (
    <article
      dir="rtl"
      className="group flex flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-white shadow-[3px_3px_0_#121F3B] transition-transform duration-200 hover:-translate-y-1"
    >
      <Link
        to={productUrl}
        aria-label={`تفاصيل ${product.name}`}
        className="relative flex h-[195px] w-full items-center justify-center overflow-hidden border-b-[1.5px] border-[#121F3B] bg-[#FFF8F4]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-repeat opacity-20"
          style={{
            backgroundImage: "url('/assets/catalog/catalog-pattern.svg')",
            backgroundSize: "320px",
          }}
        />

        {isBundle ? (
          <div className="relative z-10 flex items-center justify-center">
            {bundleImages.map((src, index) =>
              renderProductImage(
                src,
                `${bundleImageClasses[index]} ${
                  index === 1 ? "" : "-mx-1"
                }`,
                product.games?.[index]?.name || product.name,
              ),
            )}
          </div>
        ) : (
          renderProductImage(
            product.cover,
            "relative z-10 h-[145px] w-[132px] group-hover:-translate-y-2.5",
            product.name,
          )
        )}

        <span
          className={`absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-[#121F3B] px-2.5 py-1 text-[11px] font-bold shadow-[-2px_2px_0_#121F3B] ${
            !isAvailable
              ? "bg-[#47546A] text-white"
              : isBundle
                ? "-rotate-2 bg-[#FBBF24] text-[#121F3B]"
                : "-rotate-2 bg-[#6D28D9] text-white"
          }`}
        >
          {!isAvailable ? (
            <>
              <Hourglass size={13} weight="bold" />
              <span>مؤجرة حالياً</span>
            </>
          ) : isBundle ? (
            <>
              <Stack size={14} weight="bold" />
              <span>3 ألعاب</span>
            </>
          ) : (
            <>
              <Sparkle size={13} weight="bold" />
              <span>استراتيجية</span>
            </>
          )}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-[16px] font-bold text-[#121F3B]">
            <Link to={productUrl} className="hover:text-[#F47929]">
              {product.name}
            </Link>
          </h3>

          <div className="shrink-0 text-left">
            {isAvailable ? (
              <>
                <span className="text-[15px] font-extrabold text-[#F47929]">
                  {product.rentalPrice.toLocaleString("en-US")}
                </span>
                <span className="mr-1 text-[11px] font-semibold text-[#64748B]">
                  ل.س/أسبوع
                </span>
              </>
            ) : (
              <span className="text-[13px] font-bold text-[#64748B]">
                تتوفر قريباً
              </span>
            )}
          </div>
        </div>

        <p className="mt-1.5 line-clamp-1 min-h-[18px] text-xs font-medium text-[#64748B]">
          {gamesSummary}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#47546A]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <Clock size={13} weight="bold" className="text-[#F47929]" />
            <span>{product.playTime} د</span>
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <Users size={13} weight="bold" className="text-[#F47929]" />
            <span>
              {product.playersMin === product.playersMax
                ? `${product.playersMin} لاعبين`
                : `${product.playersMin}-${product.playersMax}`}
            </span>
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2 py-1">
            <User size={13} weight="bold" className="text-[#F47929]" />
            <span>+{product.ageMin}</span>
          </span>
        </div>

        <div className="mt-3">
          {!isAvailable ? (
            <div className="flex items-center justify-center rounded-xl bg-[#F1F5F9] px-3 py-1.5 text-xs font-bold text-[#47546A]">
              بدائل بنفس الجو
            </div>
          ) : isBundle ? (
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FFF2EB] px-3 py-1.5 text-xs font-bold text-[#C2410C]">
              <Sparkle size={13} weight="bold" />
              <span>تملكها بعد التجربة</span>
            </div>
          ) : (
            <div className="flex items-center justify-center rounded-xl bg-[#F5F3FF] px-3 py-1.5 text-xs font-bold text-[#6D28D9]">
              <span>
                شراء: {product.purchasePrice.toLocaleString("en-US")} ل.س
              </span>
            </div>
          )}
        </div>

        <Link
          to={productUrl}
          className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#121F3B] py-2.5 text-sm font-bold shadow-[-2px_2px_0_#121F3B] transition-all active:translate-y-0.5 ${
            isAvailable
              ? "bg-[#F47929] text-white hover:bg-[#e06819]"
              : "bg-white text-[#121F3B] hover:bg-[#F8FAFC]"
          }`}
        >
          <span>
            {isAvailable ? "التفاصيل والحجز" : "استعرض بدائل مشابهة"}
          </span>
          <ArrowLeft size={16} weight="bold" />
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
