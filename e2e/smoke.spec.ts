import { test, expect } from '@playwright/test';

test('landing page loads with h1 and CTA', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('a[href="/app"]').first()).toBeVisible();
  await page.screenshot({ path: 'screenshots/landing-desktop.png', fullPage: true });
});

test('landing page renders on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://localhost:3000');
  await expect(page.locator('h1')).toBeVisible();
  await page.screenshot({ path: 'screenshots/landing-mobile.png', fullPage: true });
});

test('app page loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto('http://localhost:3000/app');
  await expect(page.locator('main')).toBeVisible();
  await page.waitForTimeout(2000);
  expect(errors.filter(e => !e.includes('favicon') && !e.includes('hydration'))).toHaveLength(0);
  await page.screenshot({ path: 'screenshots/app-desktop.png', fullPage: true });
});

test('CTA navigates to app page', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('a[href="/app"]');
  await expect(page).toHaveURL(/\/app/);
});

test('SEO files are accessible', async ({ page }) => {
  const robots = await page.goto('http://localhost:3000/robots.txt');
  expect(robots?.status()).toBe(200);
  const sitemap = await page.goto('http://localhost:3000/sitemap.xml');
  expect(sitemap?.status()).toBe(200);
});
