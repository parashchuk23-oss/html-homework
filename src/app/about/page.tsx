import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Про магазин — Smart Catalog",
  description: "Інформація про навчальний демонстраційний магазин Smart Catalog.",
};

export default function AboutPage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <Link href="/" className="brand">Smart<span>Catalog</span><i>.</i></Link>
          <nav className="top-nav" aria-label="Основна навігація">
            <Link href="/">Каталог</Link>
            <Link href="/about" aria-current="page">Про магазин</Link>
          </nav>
        </div>
      </header>
      <main className="container about-page">
        <p className="eyebrow">ЗНАЙОМСТВО З ПРОЄКТОМ</p>
        <h1>Про магазин<span>.</span></h1>
        <p>Smart Catalog — навчальний демонстраційний магазин, створений на Next.js і TypeScript. Тут можна шукати товари за назвою, фільтрувати їх за категоріями, сортувати за ціною та бачити акційні пропозиції.</p>
        <h2>Наш каталог</h2>
        <p>У добірці представлені електроніка, товари для дому, спорту й аксесуари. Усі назви, ціни та позначки наявності наведені для навчальної демонстрації.</p>
        <p><strong>Важливо:</strong> магазин не здійснює реальних продажів, оплати чи доставки.</p>
        <Link className="about-back" href="/">Повернутися до каталогу</Link>
      </main>
    </>
  );
}
