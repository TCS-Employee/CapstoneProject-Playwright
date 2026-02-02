import { test, expect } from '@playwright/test';

test.describe('AutomationExercise Flow', () => {

  test('Login should be successful', async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    await page.click('a[href="/login"]');

    await page.fill('input[data-qa="login-email"]', 'testing@tcs.com');
    await page.fill('input[data-qa="login-password"]', 'TestingTCS');
    await page.click('button[data-qa="login-button"]');

    await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();
  });

  test('Search product and add to cart', async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    await page.click('a[href="/products"]');

    await page.fill('#search_product', 'Tshirt');
    await page.click('#submit_search');

    const product = page.locator('.product-image-wrapper').first();
    await product.hover();
    await product.locator('text=Add to cart').click();

    await page.click('a:has-text("View Cart")');
    await expect(page.locator('.cart_description')).toBeVisible();
  });

  // ❗ INTENTIONAL FAILURE TEST
  test('Intentional failure: verify wrong page title (demo purpose)', async ({ page }) => {
    await page.goto('https://automationexercise.com/');

    // This assertion is intentionally incorrect
    // Used to demonstrate failure screenshots & reports
    await expect(page).toHaveTitle('This Title Is Intentionally Wrong');
  });

});
