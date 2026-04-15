import { test, expect } from '@playwright/test';
import { HomePage, CategoryPage, ProductPage } from '../pages';

test('E-commerce Flow: Add Sony vaio i5 to cart', async ({ page }) => {
  // Initialize page objects
  const homePage = new HomePage(page);
  const laptopCategoryPage = new CategoryPage(page); // Using generic category page
  const productPage = new ProductPage(page);

  // Step 1: Navigate to https://www.demoblaze.com
  await homePage.navigateToHome();
  
  // Step 2: Click Laptops category
  await homePage.clickLaptopsCategory();
  
  // Step 3: Wait for products and count laptops displayed
  await laptopCategoryPage.waitForProductsToLoad();
  const laptopNames = await laptopCategoryPage.getProductNames(); // Using generic method
  const laptopCount = await laptopCategoryPage.getProductCount();
  
  expect(laptopCount).toBeGreaterThan(0);
  
  console.log(`Total number of laptops displayed: ${laptopCount}`);
  console.log('Laptop names:');
  laptopNames.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });

  // Step 4: Click on Sony vaio i5 laptop
  await laptopCategoryPage.clickProductByName('Sony vaio i5'); // Using generic method
  await productPage.waitForProductPage();

  // Step 5: Verify we are on the Sony vaio i5 product page
  console.log(`Current URL: ${productPage.getCurrentUrl()}`);
  expect(productPage.verifyProductUrl('8')).toBe(true); // Corrected ID

  // Step 6: Click Add to Cart and verify success popup
  const popupMessage = await productPage.addToCart();
  
  expect(popupMessage).toContain('Product added');
  console.log(`Success popup message: ${popupMessage}`);
  console.log('Test completed successfully!');
});