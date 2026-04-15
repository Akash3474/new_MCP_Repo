import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CategoryPage extends BasePage {
  private readonly PRODUCT_LINK_SELECTOR = 'h4 a[href*="prod.html"]';

  constructor(page: Page) {
    super(page);
  }

  async waitForProductsToLoad(): Promise<void> {
    // Wait for at least one product link to be visible
    await this.page.locator(this.PRODUCT_LINK_SELECTOR).first().waitFor({ timeout: 10000 });
  }

  async getProductNames(): Promise<string[]> {
    const productElements = await this.evaluate(() => {
      const products: string[] = [];
      document.querySelectorAll('h4 a[href*="prod.html"]').forEach((link) => {
        const text = (link as HTMLElement).innerText?.trim();
        if (text && !text.match(/CATEGORIES|PRODUCT STORE|About Us|Get in Touch/)) {
          products.push(text);
        }
      });
      return products;
    });
    return productElements;
  }

  async getProductCount(): Promise<number> {
    const products = await this.getProductNames();
    return products.length;
  }

  async clickProductByName(productName: string): Promise<void> {
    await this.click(`a:has-text("${productName}")`);
  }
}
