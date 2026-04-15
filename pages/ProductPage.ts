import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  private readonly ADD_TO_CART_BUTTON = 'a.btn.btn-success.btn-lg';

  constructor(page: Page) {
    super(page);
  }

  async addToCart(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', (dialog) => {
        const message = dialog.message();
        dialog.accept();
        resolve(message);
      });

      this.click(this.ADD_TO_CART_BUTTON);
    });
  }

  verifyProductUrl(productId: string): boolean {
    return this.getCurrentUrl().includes(`idp_=${productId}`);
  }

  async waitForProductPage(): Promise<void> {
    await this.waitForTimeout(1500);
  }
}
