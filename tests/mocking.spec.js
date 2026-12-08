
const { test, expect } = require('@playwright/test');

test('Network Mocking - Fruits API', async ({ page }) => {
  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { name: 'mockApple', id: 101 },
        { name: 'mockMango', id: 102 }
      ])
    });
  });

  await page.goto('https://demo.playwright.dev/api-mocking/');

  await expect(page.getByText('mockApple')).toBeVisible();
  await expect(page.getByText('mockMango')).toBeVisible();
});
