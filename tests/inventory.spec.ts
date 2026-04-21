import { test, expect } from '../fixtures/base.fixture';

test('User sees inventory page after login', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/inventory/);

});