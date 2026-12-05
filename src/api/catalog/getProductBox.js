
import axiosInstance from "../axiosInstance";
import { resolveMediaUrl } from "./catalogMapper";
import { parseGuideSteps, toChecklist } from "../../utils/guideText";

/**
 * GET /box/{slug} — المصدر الرسمي لدليل اللعب (وسم Box في السواغر).
 *
 * شكل الرد:
 *  - لعبة فردية (strategy_game): rulesVideoUrl + guideText + componentsChecklist.
 *  - باقة (package): games[] وكل لعبة تحمل
 *    name/description/imageUrl/rulesVideoUrl/guideText/componentsChecklist.
 *
 * ملاحظة: GET /products/{slug} لا يُرسل guideText ولا componentsChecklist،
 * لذلك صفحة الدليل تعتمد على هذا المسار.
 */
const mapBoxGame = (game = {}) => {
  const guideText = game.guideText || "";

  return {
    slot: game.slot ?? null,
    name: game.name || "",
    description: game.description || "",
    image: resolveMediaUrl(game.imageUrl || game.cover),
    rulesVideoUrl: game.rulesVideoUrl || null,
    guideText,
    guideSteps: parseGuideSteps(guideText),
    components: toChecklist(game.componentsChecklist),
  };
};

export const getProductBox = async (slug) => {
  const { data } = await axiosInstance.get(
    `/box/${encodeURIComponent(slug)}`,
  );

  const guideText = data?.guideText || "";

  return {
    productType: data?.productType || null,
    isBundle: data?.productType === "package",
    name: data?.name || "",
    slug: data?.slug || slug || "",
    rulesVideoUrl: data?.rulesVideoUrl || null,
    guideText,
    guideSteps: parseGuideSteps(guideText),
    components: toChecklist(data?.componentsChecklist),
    games: Array.isArray(data?.games) ? data.games.map(mapBoxGame) : [],
  };
};
