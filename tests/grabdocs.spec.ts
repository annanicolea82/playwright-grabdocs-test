import { test, expect } from '@playwright/test';

test('Check that GrabDocs homepage loads', async ({ page }) => {
  await page.goto('https://grabdocs.com');
  await expect(page).toHaveTitle(/GrabDocs/i);
});
