export const mapCatalogProduct = (item) => {
  const isPackage = item.productType === "package";

  return {
    id: item.id,
    slug: item.slug,
    type: isPackage ? "bundle" : "strategy",
    name: item.name,
    description: item.description || "",
    categoryId: item.categoryId || item.category?.id || "",
    categoryName: item.category?.name || "",
    cover: item.cover || item.images?.[0] || null,
    images: item.images || (item.cover ? [item.cover] : []),
    playTime: Number(item.playTime ?? 0),
    playersMin: Number(item.playersMin ?? 1),
    playersMax: Number(item.playersMax ?? 1),
    ageMin: Number(item.ageMin ?? 0),
    rentalPrice: Number(item.rentalPrice ?? 0),
    purchasePrice: Number(item.purchasePrice ?? 0),
    totalQuantity: Number(item.totalQuantity ?? 0),
    availableQuantity: Number(item.availableQuantity ?? 0),
    available: Boolean(item.available),
    games: item.games || [],
  };
};