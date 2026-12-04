import { Package } from "@phosphor-icons/react";

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-US");
}

function PackageContents({ games = [] }) {
  if (games.length === 0) return null;

  return (
    <section
      dir="rtl"
      className="rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-4 shadow-[3px_3px_0_#121F3B] sm:p-5"
    >
      <h2 className="text-[17px] font-extrabold text-[#121F3B]">
        ماذا داخل الباقة؟
      </h2>

      <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {games.map((game, index) => (
          <li
            key={`${game.name}-${game.slot ?? index}`}
            className="flex flex-col gap-2 rounded-xl border border-[#EFE6E0] bg-[#FFF8F4] p-3"
          >
            {game.image ? (
              <img
                src={game.image}
                alt={game.name}
                className="h-[108px] w-full rounded-lg border border-[#121F3B] bg-white object-cover"
              />
            ) : (
              <div className="flex h-[108px] w-full items-center justify-center rounded-lg border border-[#121F3B] bg-white text-[#94A3B8]">
                <Package size={26} weight="bold" />
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#121F3B]">
                {game.name}
              </p>

              {game.description && (
                <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold leading-relaxed text-[#64748B]">
                  {game.description}
                </p>
              )}

              {game.singlePurchasePrice > 0 && (
                <p className="mt-1.5 text-[11px] font-bold text-[#6D28D9]">
                  شراء منفرد: {formatPrice(game.singlePurchasePrice)} ل.س
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PackageContents;
