import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('.features_items .product-image-wrapper');
  }

  async open() {
    await this.page.goto('/products');
  }

  async getProductName(index: number) {
    return (await this.productCards.nth(index).locator('.productinfo p').innerText()).trim();
  }

  async addToCart(index: number) {
    await this.productCards.nth(index).hover();
    await this.productCards.nth(index).locator('.overlay-content .add-to-cart').click();
  }

  async search(keyword: string) {
    await this.page.locator('#search_product').fill(keyword);
    await this.page.locator('#submit_search').click();
  }
  
  async getAllProductNames() {
    return (await this.productCards.locator('.productinfo p').allInnerTexts()).map(n => n.trim());
  }
}