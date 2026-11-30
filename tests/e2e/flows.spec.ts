import { test, expect } from '@playwright/test';

test('signup -> pre-test -> module -> inspect flow', async ({ page }) => {
  await page.goto('/inspect');
  await page.getByLabel('Link to check').fill('https://lasu.edu.ng.account-check.com/login');
  await page.getByRole('button', { name: 'Check link' }).click();
  await expect(page.getByText('Red flags found', { exact: false })).toBeVisible();

  await page.goto('/modules');
  await expect(page.getByRole('heading', { name: 'Modules' })).toBeVisible();
  await page.getByRole('link', { name: 'Open' }).first().click();
  await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();

  await page.goto('/practice');
  await expect(page.getByRole('heading', { name: 'Practice scenarios' })).toBeVisible();
});
