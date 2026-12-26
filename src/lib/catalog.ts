import type { Product, ProductCategory } from "../types/product";

export type CategoryFilter = ProductCategory | "Усі";
export type SortOrder = "default" | "price-asc" | "price-desc";

export function searchProducts(products: readonly Product[], search: string) {
  const query = search.trim().toLocaleLowerCase("uk-UA");
  return products.filter(product => product.name.toLocaleLowerCase("uk-UA").includes(query));
}

export function filterProductsByCategory(products: readonly Product[], category: CategoryFilter) {
  return products.filter(product => category === "Усі" || product.category === category);
}

export function sortProductsByPrice(products: readonly Product[], order: SortOrder) {
  const sorted = [...products];
  if (order === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (order === "price-desc") sorted.sort((a, b) => b.price - a.price);
  return sorted;
}

const amountFormatter = new Intl.NumberFormat("uk-UA", {
  maximumFractionDigits: 0,
  useGrouping: true,
});

// Позначення валюти в різних версіях ICU може відрізнятися.
export function formatPrice(price: number) {
  return `${amountFormatter.format(price)}\u00a0грн`;
}

export function getSaleOriginalPrice({ originalPrice, price }: Product) {
  return originalPrice !== undefined && originalPrice > price ? originalPrice : undefined;
}
