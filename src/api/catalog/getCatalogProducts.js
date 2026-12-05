
import axiosInstance from "../axiosInstance";
import { mapCatalogProduct } from "./catalogMapper";

const PAGE_SIZE = 100;
const MAX_PAGES = 10;

const PRODUCT_TYPE_MAP = {
  bundle: "package",
  strategy: "strategy_game",
};

const SORT_MAP = {
  newest: "newest",
  price_asc: "price_asc",
  price_desc: "price_desc",
};

// جلب تفاصيل الألعاب وصورها لكل بوكس
const enrichPackageWithGames = async (item) => {
  if (item.productType !== "package" || !item.slug) {
    return item;
  }

  try {
    const { data } = await axiosInstance.get(
      `/box/${encodeURIComponent(item.slug)}`,
    );

    return {
      ...item,
      games: Array.isArray(data?.games)
        ? data.games
        : item.games || [],
    };
  } catch (error) {
    console.error(`Failed to load package games: ${item.slug}`, error);
    return item;
  }
};

export const getCatalogProducts = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: Math.min(params.limit || 50, 100),
  };

  const productType = PRODUCT_TYPE_MAP[params.productType];

  if (productType) {
    queryParams.type = productType;
  }

  const category = params.categorySlug || params.category;

  if (category) {
    queryParams.category = category;
  }

  if (
    params.players !== undefined &&
    params.players !== "" &&
    params.players !== null
  ) {
    const players = Number.parseInt(params.players, 10);

    if (Number.isInteger(players) && players >= 1 && players <= 50) {
      queryParams.players = players;
    }
  }

  if (
    params.age !== undefined &&
    params.age !== "" &&
    params.age !== null
  ) {
    const age = Number(params.age);

    if (Number.isInteger(age) && age >= 0 && age <= 21) {
      queryParams.age = age;
    }
  }

  if (params.availableOnly) {
    queryParams.available = true;
  }

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  const sort = SORT_MAP[params.sortBy] || SORT_MAP[params.sort];

  if (sort) {
    queryParams.sort = sort;
  }

  const { data } = await axiosInstance.get("/products", {
    params: queryParams,
  });

  const rawItems = Array.isArray(data) ? data : data?.items || [];

  // جلب تفاصيل البوكسات بالتوازي
  const enrichedItems = await Promise.all(
    rawItems.map(enrichPackageWithGames),
  );

  return {
    items: enrichedItems.map(mapCatalogProduct),
    total: data?.total ?? rawItems.length,
    page: data?.page ?? queryParams.page,
    limit: data?.limit ?? queryParams.limit,
    totalPages: data?.totalPages ?? 1,
  };
};

/**
 * يجلب صفحات الكتالوج مع إمكانية تمرير الفلاتر للباك.
 */
export const getAllCatalogProducts = async (params = {}) => {
  const firstPage = await getCatalogProducts({
    ...params,
    page: 1,
    limit: PAGE_SIZE,
  });

  const totalPages = Math.min(
    Math.max(Number(firstPage.totalPages) || 1, 1),
    MAX_PAGES,
  );

  let items = firstPage.items;

  if (totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, index) =>
        getCatalogProducts({
          ...params,
          page: index + 2,
          limit: PAGE_SIZE,
        }),
      ),
    );

    items = remainingPages.reduce(
      (all, page) => all.concat(page.items),
      items,
    );
  }

  const uniqueItems = [];
  const seenIds = new Set();

  items.forEach((item) => {
    if (seenIds.has(item.id)) return;

    seenIds.add(item.id);
    uniqueItems.push(item);
  });

  return uniqueItems;
};
