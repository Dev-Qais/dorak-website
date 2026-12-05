
import axiosInstance from "../axiosInstance";
import { resolveMediaUrl } from "../catalog/catalogMapper";

/**
 * GET /box/{slug}
 * يجلب تفاصيل البوكس والألعاب وصورها.
 */
export const getProductBox = async (slug) => {
  const { data } = await axiosInstance.get(
    `/box/${encodeURIComponent(slug)}`,
  );

  const checklist = data?.componentsChecklist;

  return {
    name: data?.name || "",
    rulesVideoUrl: data?.rulesVideoUrl || null,
    guideText: data?.guideText || "",
    components: Array.isArray(checklist)
      ? checklist.filter(Boolean)
      : typeof checklist === "string" && checklist.trim()
        ? checklist
            .split(/\r?\n|،/)
            .map((line) => line.trim())
            .filter(Boolean)
        : [],
    games: Array.isArray(data?.games)
      ? data.games.map((game) => ({
          slot: game.slot,
          name: game.name || "",
          image: resolveMediaUrl(game.imageUrl),
        }))
      : [],
  };
};
