import {
  ArrowLeft,
  Clock3,
  Users,
  Sparkles,
  ShoppingCart,
} from "lucide-react";

function FeaturedGameCard({
  game,
  active,
  onDetails,
  onAddToCart,
}) {
  return (
    <article
      className={`
        flex h-[100%] w-full flex-col overflow-hidden
        rounded-[20px] border-[2.5px] border-[#FFF2EB]
        bg-white
        block transition-all duration-300
        ${active ? "shadow-[6px_6px_0_#F47929]" : "shadow-none"}
      `}
    >
      {/* Game Cover */}
      <div className="relative min-h-0 flex-1 overflow-hidden bg-[#EAD7C9]">
        <img
          src={game.image}
          alt={game.englishName}
          draggable="false"
          loading="lazy"
          className="h-full w-full select-none object-cover transition-all duration-300 hover:scale-105"
          onError={(event) => {
            event.currentTarget.style.opacity = "0";
          }}
        />

        <span className="absolute right-3 top-3 rounded-lg border border-[#121F3B] bg-[#FFC233] px-3 py-1 text-[10px] font-black text-[#121F3B] shadow-[2px_2px_0_#121F3B] sm:text-xs">
          {game.category}
        </span>
      </div>

      {/* Card Information */}
      <div className="shrink-0 bg-white p-2.5 text-[#121F3B] sm:p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-black sm:text-base">
            {game.name} - {game.englishName}
          </h3>

          <Sparkles
            size={14}
            className="shrink-0 text-[#F47929]"
          />
        </div>

        {active ? (
          <>
            <p className="mb-2 line-clamp-1 text-right text-[10px] leading-relaxed text-[#7A869A] sm:mb-3 sm:line-clamp-none sm:text-xs">
              {game.description}
            </p>

            {/* Specs Strip: Active Only */}
            <div className="mb-2 flex items-center justify-between gap-1 rounded-lg bg-[#FFF2EB] px-2 py-1.5 sm:mb-3 sm:py-2 text-[10px] font-bold text-[#121F3B] sm:text-xs">
              <span className="flex items-center gap-1">
                <Users size={13} />
                {game.players}
              </span>

              <span className="flex items-center gap-1">
                <Clock3 size={13} />
                {game.duration}
              </span>

              <span className="rounded-md bg-[#FFC233] px-2 py-1">
                {game.age}
              </span>
            </div>

            {/* Details + Price: Active Only */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onDetails}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-2 py-2.5 text-xs font-bold !text-white shadow-[2px_2px_0_#121F3B] transition hover:-translate-y-0.5 md:min-h-9 md:flex-1 md:w-auto md:gap-1 md:rounded-lg md:border md:py-2 md:font-black"
              >
                التفاصيل والحجز
                <ArrowLeft size={13} />
              </button>

              {/* السعر محذوف في الموبايل */}
              <div className="hidden shrink-0 text-left md:block">
                <strong className="block whitespace-nowrap text-xs font-black sm:text-sm">
                  {game.price} ل.س
                </strong>

                <span className="text-[9px] text-[#7A869A]">
                  سعر الأسبوع
                </span>
              </div>
            </div>

            {/* «أضف إلى السلة» محذوف في الموبايل حسب C-01_Landing_Mobile */}
            {onAddToCart && (
              <button
                type="button"
                onClick={onAddToCart}
                className="mt-2 hidden w-full md:flex items-center justify-center gap-2 rounded-lg border border-[#121F3B] bg-[#FFF2EB] py-2 text-[11px] font-bold text-[#121F3B] transition hover:bg-[#FFC233]"
              >
                <ShoppingCart size={14} />
                أضف إلى السلة
              </button>
            )}
          </>
        ) : (
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-[#7A869A]">
              {game.category}
            </span>

            <strong className="hidden whitespace-nowrap text-[10px] font-black md:inline">
              {game.price} ل.س
            </strong>
          </div>
        )}
      </div>
    </article>
  );
}

export default FeaturedGameCard;