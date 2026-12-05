
import { MEDIA_BASE_URL } from "../axiosInstance";
import { resolveAvailability } from "./availability";
import { parseGuideSteps, toChecklist } from "../../utils/guideText";

export const resolveMediaUrl = (path) => {
  if (!path) return null;

  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
    return path;
  }

  return `${MEDIA_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

const mapPackageGame = (game = {}) => {
  const image = resolveMediaUrl(game.cover || game.imageUrl);

  // حقول الدليل تأتي من GET /box/{slug}؛ تفاصيل المنتج لا تُرسلها،
  // فنُطبّعها هنا لتكون متاحة بالشكل نفسه من أي مصدر.
  const guideText = game.guideText || "";

  return {
    id: game.id ?? null,
    slug: game.slug || "",
    slot: game.slot ?? null,
    name: game.name || "",
    description: game.description || "",
    image,
    cover: image,
    rulesVideoUrl: game.rulesVideoUrl || null,
    guideText,
    guideSteps: parseGuideSteps(guideText),
    components: toChecklist(game.componentsChecklist),
    singlePurchasePrice: Number(game.singlePurchasePrice ?? 0),
  };
};

export const mapCatalogProduct = (item) => {
  const isPackage = item.productType === "package";

  const games = Array.isArray(item.games)
    ? item.games.map(mapPackageGame)
    : [];

  const images = Array.isArray(item.images)
    ? item.images.map(resolveMediaUrl).filter(Boolean)
    : [];

  const cover = resolveMediaUrl(item.cover) || images[0] || null;

  const gameImages = games
    .map((game) => game.image)
    .filter(Boolean);

  const bundleImages = gameImages.slice(0, 3);

  // التوفر يُحسب مرة واحدة هنا، فيستخدمه الكتالوج وصفحة التفاصيل بالنتيجة نفسها.
  const { availableQuantity, isAvailable } = resolveAvailability(item);

  return {
    id: item.id,
    slug: item.slug,
    type: isPackage ? "bundle" : "strategy",
    name: item.name,
    description: item.description || "",
    categoryId:
      item.category?.id ||
      item.categoryId ||
      item.category?.slug ||
      "",
    categorySlug: item.category?.slug || "",
    categoryName: item.category?.name || "",
    cover,
    images: images.length > 0 ? images : cover ? [cover] : [],
    bundleImages,
    rulesVideoUrl: item.rulesVideoUrl || null,
    guideText: item.guideText || "",
    guideSteps: parseGuideSteps(item.guideText || ""),
    components: toChecklist(item.componentsChecklist),
    playTime: Number(item.playTime ?? 0),
    playersMin: Number(item.playersMin ?? 1),
    playersMax: Number(item.playersMax ?? 1),
    ageMin: Number(item.ageMin ?? 0),
    rentalPrice: Number(item.rentalPrice ?? 0),
    purchasePrice: Number(item.purchasePrice ?? 0),
    totalQuantity:
      item.totalQuantity === null || item.totalQuantity === undefined
        ? null
        : Number(item.totalQuantity),
    // null = الـ API لم يُرسل الكمية (لا نعتبرها نفاد مخزون)
    availableQuantity,
    available: isAvailable,
    games,
  };
};
