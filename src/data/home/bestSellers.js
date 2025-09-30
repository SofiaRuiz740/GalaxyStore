// src/data/home/bestSellers.js
export function getBestSellers(products = [], limit = 5) {
  return [...products]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, limit);
}
