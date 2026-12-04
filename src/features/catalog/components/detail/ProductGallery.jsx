import { useState } from "react";
import {
  CaretLeft,
  CaretRight,
  Package,
  Stack,
  Strategy,
} from "@phosphor-icons/react";

function ProductGallery({
  images = [],
  name = "",
  isAvailable = true,
  isBundle = false,
  games = [],
  activeGameIndex = 0,
  onGameSelect,
  fallbackImage = null,
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const galleryImages =
    isBundle && games.length > 0
      ? games.map((game) => game.image || fallbackImage)
      : images;
  const activeIndex = isBundle ? activeGameIndex : activeImageIndex;
  const activeGame = isBundle ? games[activeGameIndex] : null;
  const activeImage = galleryImages[activeIndex] || fallbackImage;
  const total = galleryImages.length;

  const thumbnails = isBundle
    ? games
        .map((game, index) => ({
          image: game.image || fallbackImage,
          index,
          name: game.name,
        }))
        .filter((thumbnail) => thumbnail.image)
    : images.map((image, index) => ({ image, index, name }));

  function goTo(nextIndex) {
    if (total === 0) return;

    const index = (nextIndex + total) % total;

    if (isBundle) {
      onGameSelect?.(index);
    } else {
      setActiveImageIndex(index);
    }
  }

  return (
    <section dir="rtl" className="space-y-3">
      {isBundle && games.length > 0 && (
        <div
          role="tablist"
          aria-label="ألعاب الباقة"
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${games.length}, minmax(0, 1fr))`,
          }}
        >
          {games.map((game, index) => (
            <button
              key={`${game.slot ?? index}-${game.name}`}
              type="button"
              role="tab"
              aria-selected={index === activeGameIndex}
              onClick={() => onGameSelect?.(index)}
              className={`min-w-0 truncate rounded-xl border-[1.5px] px-3 py-2 text-sm font-bold transition-colors ${
                index === activeGameIndex
                  ? "border-[#121F3B] bg-[#121F3B] text-white shadow-[-2px_2px_0_#FBBF24]"
                  : "border-[#121F3B]/25 bg-white text-[#47546A] hover:border-[#121F3B] hover:bg-[#FFF8F4]"
              }`}
            >
              {game.name || `اللعبة ${index + 1}`}
            </button>
          ))}
        </div>
      )}

      <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-[#FFF8F4] shadow-[3px_3px_0_#121F3B] sm:h-[400px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-repeat opacity-45"
          style={{
            backgroundImage: "url('/assets/catalog/catalog-pattern.svg')",
            backgroundSize: "340px",
          }}
        />

        {activeImage ? (
          <img
            src={activeImage}
            alt={activeGame?.name || name}
            className={`relative z-10 max-h-[290px] max-w-[86%] rounded-xl border-[1.5px] border-[#121F3B] bg-white object-contain shadow-[3px_3px_0_#121F3B] sm:max-h-[340px] ${
              isAvailable ? "" : "opacity-60 grayscale-[35%]"
            }`}
          />
        ) : (
          <div className="relative z-10 flex size-[160px] items-center justify-center rounded-xl border-[1.5px] border-[#121F3B] bg-white text-[#94A3B8]">
            <Package size={48} weight="bold" />
          </div>
        )}

        <span
          className={`absolute left-4 top-4 z-20 inline-flex -rotate-2 items-center gap-1.5 rounded-full border-[1.5px] border-[#121F3B] px-3 py-1.5 text-xs font-extrabold shadow-[2px_2px_0_#121F3B] ${
            isBundle
              ? "bg-[#FBBF24] text-[#121F3B]"
              : "bg-[#6D4092] text-white"
          }`}
        >
          {isBundle ? (
            <>
              <Stack size={15} weight="bold" />
              <span>3 ألعاب</span>
            </>
          ) : (
            <>
              <Strategy size={15} weight="bold" />
              <span>استراتيجية</span>
            </>
          )}
        </span>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="الصورة التالية"
              className="absolute start-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-white text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
            >
              <CaretRight size={16} weight="bold" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="الصورة السابقة"
              className="absolute end-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-white text-[#121F3B] shadow-[-2px_2px_0_#121F3B] transition-colors hover:bg-[#FFF2EB]"
            >
              <CaretLeft size={16} weight="bold" />
            </button>
          </>
        )}
      </div>

      {thumbnails.length > 0 && (
        <div className="flex flex-wrap items-center justify-start gap-3">
          {thumbnails.map((thumbnail) => (
            <button
              key={`${thumbnail.image}-${thumbnail.index}`}
              type="button"
              onClick={() => goTo(thumbnail.index)}
              aria-label={`عرض ${thumbnail.name || `الصورة ${thumbnail.index + 1}`}`}
              aria-current={thumbnail.index === activeIndex}
              className={`size-[62px] overflow-hidden rounded-xl border-2 bg-white transition-all ${
                thumbnail.index === activeIndex
                  ? "border-[#121F3B] shadow-[-2px_2px_0_#121F3B]"
                  : "border-[#121F3B]/30 hover:border-[#121F3B]"
              }`}
            >
              <img
                src={thumbnail.image}
                alt=""
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductGallery;
