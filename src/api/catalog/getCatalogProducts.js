import axiosInstance from "../axiosInstance";
import { mapCatalogProduct } from "./catalogMapper";

const PAGE_SIZE = 100;
const MAX_PAGES = 10;

export const getCatalogProducts = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 50,
  };

  if (params.productType && params.productType !== "all") {
    queryParams.type =
      params.productType === "bundle" ? "package" : "strategy_game";
  }

  if (params.categoryId) {
    queryParams.categoryId = params.categoryId;
  }

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  const { data } = await axiosInstance.get("/products", {
    params: queryParams,
  });

  const rawItems = Array.isArray(data) ? data : data?.items || [];

  return {
    items: rawItems.map(mapCatalogProduct),
    total: data?.total ?? rawItems.length,
    page: data?.page ?? queryParams.page,
    totalPages: data?.totalPages ?? 1,
  };
};

/**
 * يجلب الكتالوج كاملاً (كل الصفحات) ليكون مصدراً واحداً
 * للفلترة والترتيب وأعداد الفلاتر الجانبية.
 */
export const getAllCatalogProducts = async () => {
  const firstPage = await getCatalogProducts({ page: 1, limit: PAGE_SIZE });

  const totalPages = Math.min(
    Math.max(Number(firstPage.totalPages) || 1, 1),
    MAX_PAGES,
  );

  let items = firstPage.items;

  if (totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, index) =>
        getCatalogProducts({ page: index + 2, limit: PAGE_SIZE }),
      ),
    );

    items = remainingPages.reduce(
      (all, page) => all.concat(page.items),
      items,
    );
  }

  // حماية من تكرار العناصر بين الصفحات.
  const uniqueItems = [];
  const seenIds = new Set();

  items.forEach((item) => {
    if (seenIds.has(item.id)) return;

    seenIds.add(item.id);
    uniqueItems.push(item);
  });

  return uniqueItems;
};
