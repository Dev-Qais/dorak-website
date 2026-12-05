/**
 * Single source of truth for product availability across the whole catalog.
 *
 * The admin dashboard marks a product as "out of stock" when its available
 * quantity reaches 0, so the storefront must treat a zero quantity exactly like
 * an explicit `available: false`. When the API omits the quantity entirely we
 * fall back to the boolean flags instead of hiding the product.
 */
export const resolveAvailability = (source = {}) => {
  const rawQuantity = source.availableQuantity;

  const availableQuantity =
    rawQuantity === null || rawQuantity === undefined || rawQuantity === ""
      ? null
      : Number(rawQuantity);

  const hasStock =
    availableQuantity === null || Number.isNaN(availableQuantity)
      ? true
      : availableQuantity > 0;

  const isAvailable =
    source.available !== false && source.isActive !== false && hasStock;

  return { availableQuantity, hasStock, isAvailable };
};

/** Same check, but for an already mapped catalog product. */
export const isProductAvailable = (product = {}) =>
  Boolean(product.available) &&
  (product.availableQuantity === null ||
    product.availableQuantity === undefined ||
    Number(product.availableQuantity) > 0);
