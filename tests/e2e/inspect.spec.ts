import { test, expect } from '@playwright/test';

test('inspect page checks Item 15 URL without sign-in', async ({ page }) => {
  await page.goto('/inspect');
  await expect(page.getByRole('heading', { name: 'Is this link what it claims?' })).toBeVisible();
  await expect(page.getByText('never visit or store this link', { exact: false })).toBeVisible();
  await page.getByLabel('Link to check').fill('https://lasu.edu.ng.account-check.com/login');
  await page.getByRole('button', { name: 'Check link' }).click();
  await expect(page.getByText('account-check.com').first()).toBeVisible();
  await expect(page.getByText('Red flags found', { exact: false })).toBeVisible();
});
