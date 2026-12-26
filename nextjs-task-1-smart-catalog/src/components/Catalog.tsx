"use client";

import { useState } from "react";
import { products } from "../data/products";
import {
  filterProductsByCategory,
  searchProducts,
  sortProductsByPrice,
  type CategoryFilter,
  type SortOrder,
} from "../lib/catalog";
import CatalogFilters from "./CatalogFilters";
import ProductList from "./ProductList";

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Усі");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  function resetFilters() {
    setSearch("");
    setCategory("Усі");
    setSortOrder("default");
  }

  const matches = searchProducts(products, search);
  const filtered = filterProductsByCategory(matches, category);
  const sorted = sortProductsByPrice(filtered, sortOrder);

  return (
    <>
      <CatalogFilters
        search={search}
        category={category}
        sortOrder={sortOrder}
        onSearch={setSearch}
        onCategory={setCategory}
        onSort={setSortOrder}
        onReset={resetFilters}
      />
      <ProductList products={sorted} total={products.length} onReset={resetFilters} />
    </>
  );
}
