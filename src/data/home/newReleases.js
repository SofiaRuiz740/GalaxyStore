// src/data/home/newReleases.js
export function getNewReleases(products = []) {
  return products.filter((p) => p.isNew);
}
