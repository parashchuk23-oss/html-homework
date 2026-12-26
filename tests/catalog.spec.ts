import { expect, test, type Page } from "@playwright/test";

const products = [
  "Бездротові навушники", "Розумна лампа", "Фітнес-браслет", "Рюкзак City",
  "Bluetooth-колонка", "Термочашка", "Килимок для йоги", "Сонцезахисні окуляри",
];

async function expectProducts(page: Page, names: string[]) {
  await expect(page.locator("article h3")).toHaveText(names);
  await expect(page.getByText(`Знайдено ${names.length} із 8 товарів`, { exact: true })).toBeVisible();
}

async function expectReset(page: Page) {
  await expect(page.getByRole("searchbox")).toHaveValue("");
  await expect(page.getByLabel("Категорія", { exact: true })).toHaveValue("Усі");
  await expect(page.getByLabel("Сортувати за ціною")).toHaveValue("default");
  await expect(page.getByRole("button", { name: "Скинути фільтри" })).toBeDisabled();
  await expectProducts(page, products);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Головна сторінка та початковий порядок восьми товарів", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Smart Catalog." })).toBeVisible();
  await expectReset(page);
});

test("Пошук за частиною назви без урахування регістру та крайніх пробілів", async ({ page }) => {
  await page.getByRole("searchbox").fill("  НаВуШ  ");
  await expectProducts(page, ["Бездротові навушники"]);
});

for (const [category, names] of Object.entries({
  Електроніка: [products[0], products[4]],
  Дім: [products[1], products[5]],
  Спорт: [products[2], products[6]],
  Аксесуари: [products[3], products[7]],
})) {
  test(`Категорія «${category}» та повернення до всіх товарів`, async ({ page }) => {
    const select = page.getByLabel("Категорія", { exact: true });
    await select.selectOption(category);
    await expectProducts(page, names);
    await select.selectOption("Усі");
    await expectReset(page);
  });
}

test("Сортування за поточною ціною в обох напрямках та початковий порядок", async ({ page }) => {
  const order = page.getByLabel("Сортувати за ціною");
  const ascending = [5, 6, 1, 7, 3, 0, 4, 2].map(index => products[index]);
  await order.selectOption("price-asc");
  await expectProducts(page, ascending);
  await order.selectOption("price-desc");
  await expectProducts(page, [...ascending].reverse());
  await order.selectOption("default");
  await expectReset(page);
});

test("Спільна дія пошуку, категорії, сортування та основної кнопки скидання", async ({ page }) => {
  await page.getByRole("searchbox").fill("а");
  await page.getByLabel("Категорія", { exact: true }).selectOption("Дім");
  await page.getByLabel("Сортувати за ціною").selectOption("price-asc");
  await expectProducts(page, ["Термочашка", "Розумна лампа"]);
  await page.getByRole("searchbox").fill("лам");
  await expectProducts(page, ["Розумна лампа"]);
  await page.getByRole("button", { name: "Скинути фільтри" }).click();
  await expectReset(page);
});

test("Порожній результат та скидання з повідомлення", async ({ page }) => {
  await page.getByLabel("Категорія", { exact: true }).selectOption("Спорт");
  await page.getByLabel("Сортувати за ціною").selectOption("price-desc");
  await page.getByRole("searchbox").fill("лампа");
  await expectProducts(page, []);
  const empty = page.getByRole("status").filter({ hasText: "Товарів не знайдено" });
  await expect(empty).toBeVisible();
  await empty.getByRole("button", { name: "Скинути фільтри" }).click();
  await expectReset(page);
});

test("Позначка «Акція» є лише на трьох товарах зі знижкою", async ({ page }) => {
  const sale = page.getByRole("article").filter({ hasText: "Акція" });
  await expect(sale.locator("h3")).toHaveText([products[0], products[3], products[6]]);
  await expect(sale.locator("del")).toHaveCount(3);
});

test("Перехід на сторінку магазину", async ({ page }) => {
  await page.getByRole("navigation").getByRole("link", { name: "Про магазин" }).click();
  await expect(page).toHaveURL("/about");
  await expect(page.getByRole("heading", { name: "Про магазин." })).toBeVisible();
});
