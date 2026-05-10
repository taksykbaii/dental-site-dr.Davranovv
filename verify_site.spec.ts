import { test, expect } from '@playwright/test';

test('screenshot website', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  
  // Wait for some elements to ensure it's loaded
  await page.waitForSelector('text=Dr. Davranov');
  
  await page.screenshot({ path: 'full_page.png', fullPage: true });
  await page.screenshot({ path: 'hero.png', clip: { x: 0, y: 0, width: 1280, height: 800 } });
  
  // Scroll to services
  const services = page.locator('#services');
  await services.scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'services.png' });

  // Scroll to prices
  const prices = page.locator('#prices');
  await prices.scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'prices.png' });
});
