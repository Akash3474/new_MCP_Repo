import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly BASE_URL = 'https://www.demoblaze.com';
  private readonly PHONES_LINK = 'a:has-text("Phones")';
  private readonly LAPTOPS_LINK = 'a:has-text("Laptops")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToHome(): Promise<void> {
    await this.goto(this.BASE_URL);
  }

  async clickPhonesCategory(): Promise<void> {
    await this.click(this.PHONES_LINK);
  }

  async clickLaptopsCategory(): Promise<void> {
    await this.click(this.LAPTOPS_LINK);
  }
}
