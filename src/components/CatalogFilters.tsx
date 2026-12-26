import type { CategoryFilter, SortOrder } from "../lib/catalog";
import type { ProductCategory } from "../types/product";

const categories: ProductCategory[] = ["Електроніка", "Дім", "Спорт", "Аксесуари"];

interface CatalogFiltersProps {
  search: string;
  category: CategoryFilter;
  sortOrder: SortOrder;
  onSearch: (value: string) => void;
  onCategory: (value: CategoryFilter) => void;
  onSort: (value: SortOrder) => void;
  onReset: () => void;
}

export default function CatalogFilters({
  search, category, sortOrder, onSearch, onCategory, onSort, onReset,
}: CatalogFiltersProps) {
  return (
    <>
      <section className="toolbar" aria-label="Пошук та фільтрування товарів">
        <div className="search-group">
          <label htmlFor="product-search">Пошук за назвою</label>
          <div className="search-field">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              id="product-search"
              type="search"
              placeholder="Наприклад, навушники"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
            />
          </div>
        </div>
        <div className="category-group">
          <label htmlFor="category-select">Категорія</label>
          <select
            id="category-select"
            value={category}
            onChange={(event) => onCategory(event.target.value as CategoryFilter)}
          >
            <option value="Усі">Усі категорії</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div className="category-group">
          <label htmlFor="sort-order">Сортувати за ціною</label>
          <select
            id="sort-order"
            value={sortOrder}
            onChange={(event) => onSort(event.target.value as SortOrder)}
          >
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Від дешевих до дорогих</option>
            <option value="price-desc">Від дорогих до дешевих</option>
          </select>
        </div>
      </section>

      <div className="filter-actions">
        <button
          type="button"
          className="reset-filters"
          disabled={search === "" && category === "Усі" && sortOrder === "default"}
          onClick={onReset}
        >
          Скинути фільтри
        </button>
      </div>
    </>
  );
}
