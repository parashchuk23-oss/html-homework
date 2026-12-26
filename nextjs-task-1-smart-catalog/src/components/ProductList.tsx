import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: readonly Product[];
  total: number;
  onReset: () => void;
}

export default function ProductList({ products, total, onReset }: ProductListProps) {
  return (
    <section className="catalog-section" aria-labelledby="catalog-heading">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">НАША ДОБІРКА</p>
          <h2 id="catalog-heading">Каталог товарів</h2>
        </div>
        <span className="items-count" aria-live="polite" role="status">Знайдено {products.length} із {total} товарів</span>
      </div>

      {products.length > 0 ? (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <span aria-hidden="true">🔎</span>
          <h3>Товарів не знайдено</h3>
          <p>Спробуй змінити назву в пошуку або вибрати іншу категорію.</p>
          <button type="button" onClick={onReset}>
            Скинути фільтри
          </button>
        </div>
      )}
    </section>
  );
}
