import Catalog from "../components/Catalog";
import { products } from "../data/products";
import { getCatalogSummary } from "../lib/catalog";

export default function HomePage() {
  const { productCount, categoryCount } = getCatalogSummary(products);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container header-content">
          <a className="brand" href="./">Smart<span>Catalog</span><i>.</i></a>
          <nav className="top-nav" aria-label="Основна навігація"><a href="/">Каталог</a><a href="/about">Про магазин</a></nav>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> ПРОСТІР РОЗУМНИХ ПОКУПОК</p>
            <h1>Smart Catalog<span>.</span></h1>
            <p className="hero-description">
              Знайди те, що шукаєш. Переглядай добірку товарів,
              шукай за назвою та фільтруй за категорією.
            </p>
            <div className="hero-details">
              <span>✦ {productCount}</span>
              <span>✦ {categoryCount}</span>
              <span>✦ Миттєвий пошук</span>
            </div>
          </div>
          <div className="hero-decoration" aria-hidden="true">
            <div className="deco-circle deco-outer"><div className="deco-circle deco-inner">✳</div></div>
          </div>
        </section>

        <Catalog />
        <footer className="site-footer">Smart Catalog · Навчальний проєкт на Next.js та TypeScript. Товари й ціни демонстраційні.</footer>
      </main>
    </div>
  );
}
