import axiosInstance from "../axiosInstance";

/**
 * GET /box/{slug} — محتوى العلبة ودليل اللعب (عام، بلا توكن).
 * يعيد: { productType, name, slug, rulesVideoUrl, guideText, componentsChecklist }
 */
export const getProductBox = async (slug) => {
  const { data } = await axiosInstance.get(`/box/${encodeURIComponent(slug)}`);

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
  };
};
