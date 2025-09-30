// src/data/home/offers.js
export function getFeaturedOffers(products = [], discounts = {}, limit = 8) {
  return products
    .filter((p) => discounts[p.id])
    .map((p) => ({ ...p, discount: discounts[p.id] }))
    .sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0))
    .slice(0, limit);
}
