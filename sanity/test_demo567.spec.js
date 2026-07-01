import testData from '../test-data.json';
import { test, expect } from '@playwright/test';

test('test_demo567 @sanity', async ({ page }) => {
  await page.goto(testData.url);
  await page.waitForLoadState('domcontentloaded');

  const usernameInput = page.locator('[data-test="username"]');
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toBeEditable();
  await usernameInput.fill(testData.username);

  const passwordInput = page.locator('[data-test="password"]');
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toBeEditable();
  await passwordInput.fill(testData.password);

  const loginButton = page.locator('[data-test="login-button"]');
  await expect(loginButton).toBeEnabled();
  await loginButton.click();
});