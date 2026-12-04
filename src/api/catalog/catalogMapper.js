import { MEDIA_BASE_URL } from "../axiosInstance";

// صور الـ API تأتي كمسارات نسبية مثل /uploads/x.webp
export const resolveMediaUrl = (path) => {
  if (!path) return null;

  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
    return path;
  }

  return `${MEDIA_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

const mapPackageGame = (game = {}) => ({
  slot: game.slot ?? null,
  name: game.name || "",
  description: game.description || "",
  image: resolveMediaUrl(game.imageUrl),
  rulesVideoUrl: game.rulesVideoUrl || null,
  singlePurchasePrice: Number(game.singlePurchasePrice ?? 0),
});

export const mapCatalogProduct = (item) => {
  const isPackage = item.productType === "package";

  const games = Array.isArray(item.games)
    ? item.games.map(mapPackageGame)
    : [];

  const images = Array.isArray(item.images)
    ? item.images.map(resolveMediaUrl).filter(Boolean)
    : [];

  const cover = resolveMediaUrl(item.cover) || images[0] || null;

  const gameImages = games.map((game) => game.image).filter(Boolean);

  const bundleImages =
    gameImages.length > 0 ? gameImages.slice(0, 3) : images.slice(0, 3);

  return {
    id: item.id,
    slug: item.slug,
    type: isPackage ? "bundle" : "strategy",
    name: item.name,
    description: item.description || "",
    // قائمة المنتجات لا ترجع معرّف التصنيف، لذلك الـ slug هو المفتاح الموحّد.
    categoryId: item.category?.id || item.categoryId || item.category?.slug || "",
    categorySlug: item.category?.slug || "",
    categoryName: item.category?.name || "",
    cover,
    images: images.length > 0 ? images : cover ? [cover] : [],
    bundleImages,
    rulesVideoUrl: item.rulesVideoUrl || null,
    playTime: Number(item.playTime ?? 0),
    playersMin: Number(item.playersMin ?? 1),
    playersMax: Number(item.playersMax ?? 1),
    ageMin: Number(item.ageMin ?? 0),
    rentalPrice: Number(item.rentalPrice ?? 0),
    purchasePrice: Number(item.purchasePrice ?? 0),
    totalQuantity: Number(item.totalQuantity ?? 0),
    availableQuantity: Number(item.availableQuantity ?? 0),
    available: Boolean(item.available),
    games,
  };
};
