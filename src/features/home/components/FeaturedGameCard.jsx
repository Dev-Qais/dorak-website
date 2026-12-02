function FeaturedGameCard({ game, isActive, onOpenGame }) {
  const isStrategy = game.category === "استراتيجية";

  return (
    <article
      className={`
        flex h-full w-full flex-col overflow-hidden
        rounded-[20px] border-[2.5px] border-[#FFF2EB]
        bg-[#FFF2EB]
        shadow-[6px_6px_0_0_#F47929]
      `}
    >
      {/* Game Cover */}
      <div
        className={`
          relative min-h-0 overflow-hidden
          ${isActive ? "h-[303px] z-50 shrink-0" : "flex-1 z-0"}
        `}
      >
        <img
          src={game.image}
          alt={`${game.name} - ${game.englishName}`}
          draggable="false"
          loading="lazy"
          className="h-full w-full select-none object-cover"
        />

        <span
          className={`
            absolute right-3 top-3 rounded-md px-2 py-1
            text-[10px] font-black text-[#121F3B]
            shadow-sm
            ${isStrategy ? "bg-[#FFC233]" : "bg-[#FFF2EB]"}
          `}
        >
          {game.category}
        </span>
      </div>

      {/* Active Card Information */}
      {isActive ? (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 bg-[#FFF2EB] px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="space-y-1">
            <h3 className="text-base font-black leading-snug text-[#121F3B] sm:text-lg">
              {game.name} - {game.englishName}
            </h3>

            {game.description && (
              <p className="text-[11px] font-medium leading-relaxed text-[#475569]">
                {game.description}
              </p>
            )}
          </div>

          {/* Specs Strip: Active Only */}
          <div className="flex min-h-9 items-center justify-between gap-2 rounded-md bg-[#F4E9E1] px-2.5 py-2 text-[10px] font-bold text-[#121F3B] sm:text-xs">
            <span className="flex items-center gap-1">
              <span>✧</span>
              {game.age}
            </span>

            <span className="flex items-center gap-1">
              <span>◷</span>
              {game.duration}
            </span>

            <span className="flex items-center gap-1">
              <span>♧</span>
              {game.players}
            </span>
          </div>

          {/* Details + Price: Active Only */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onOpenGame}
              className="
              flex min-h-9 flex-1 items-center justify-center
              rounded-lg border border-[#121F3B]
              bg-[#F47929] px-2.5 py-2
              text-[11px] font-black text-white
              shadow-[2px_2px_0_#121F3B]
              transition hover:-translate-y-0.5
              hover:shadow-[2px_4px_0_#121F3B]
              active:translate-y-0
            "
            >
              ← التفاصيل والحجز
            </button>

            <div className="shrink-0 text-left">
              <strong className="block whitespace-nowrap text-xs font-black text-[#121F3B] sm:text-sm">
                {game.price} ل.س
              </strong>

              <small className="text-[9px] font-medium text-[#7A869A]">
                إيجار أسبوع كامل
              </small>
            </div>
          </div>
        </div>
      ) : (
        /* Side Card Information */
        <div className="flex shrink-0 flex-col justify-center gap-1.5 bg-[#FFF2EB] px-2.5 py-3 text-center sm:px-3">
          <h3 className="text-[11px] font-black leading-snug text-[#121F3B] sm:text-sm">
            {game.name} - {game.englishName}
          </h3>

          <strong className="text-[10px] font-extrabold text-[#121F3B] sm:text-xs">
            {game.price} ل.س / أسبوع
          </strong>

          {game.ownership && (
            <span className="text-[9px] font-medium text-[#7A869A]">
              {game.ownership}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

export default FeaturedGameCard;
