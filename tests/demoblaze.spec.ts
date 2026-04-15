import { test, expect } from '@playwright/test';
import { HomePage, CategoryPage, ProductPage } from '../pages';

test('E-commerce Flow: Add HTC One M9 to cart', async ({ page }) => {
  // Initialize page objects
  const homePage = new HomePage(page);
  const phoneCategoryPage = new CategoryPage(page);
  const productPage = new ProductPage(page);

  // Step 1: Navigate to https://www.demoblaze.com
  await homePage.navigateToHome();
  
  // Step 2: Click Phones category
  await homePage.clickPhonesCategory();
  
  // Step 3: Wait for products and count mobiles displayed
  await phoneCategoryPage.waitForProductsToLoad();
  const phoneNames = await phoneCategoryPage.getProductNames();
  const phoneCount = await phoneCategoryPage.getProductCount();
  
  expect(phoneCount).toBeGreaterThan(0);
  
  console.log(`Total number of mobiles displayed: ${phoneCount}`);
  console.log('Phone names:');
  phoneNames.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });

  // Step 4: Click on HTC One M9 mobile
  await phoneCategoryPage.clickProductByName('HTC One M9');
  await productPage.waitForProductPage();

  // Step 5: Verify we are on the HTC One M9 product page
  expect(productPage.verifyProductUrl('7')).toBe(true);

  // Step 6: Click Add to Cart and verify success popup
  const popupMessage = await productPage.addToCart();
  
  expect(popupMessage).toContain('Product added');
  console.log(`Success popup message: ${popupMessage}`);
  console.log('Test completed successfully!');
});
