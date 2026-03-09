/**
 * End-to-End Rendering Tests for Coffee Mart Menu
 * 
 * These tests verify that the menu renders correctly across different
 * browsers and devices, and that all interactive elements work as expected.
 */

import { test, expect } from '@playwright/test';

const HTML_PATH = 'file://' + process.cwd() + '/index.html';

test.describe('Menu Page Rendering', () => {
  test('should load the page successfully', async ({ page }) => {
    await page.goto(HTML_PATH);
    await expect(page).toHaveTitle('Coffee Mart Menu');
  });

  test('should display the main heading', async ({ page }) => {
    await page.goto(HTML_PATH);
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Coffee Mart');
  });

  test('should display the tagline', async ({ page }) => {
    await page.goto(HTML_PATH);
    const tagline = page.locator('.menu-header p');
    await expect(tagline).toBeVisible();
    await expect(tagline).toHaveText('Finest Brews for the Discerning Palate');
  });

  test('should have no console errors', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto(HTML_PATH);
    expect(consoleErrors).toHaveLength(0);
  });
});

test.describe('Menu Categories', () => {
  test('should display all four menu categories', async ({ page }) => {
    await page.goto(HTML_PATH);
    const categories = page.locator('.menu-category');
    await expect(categories).toHaveCount(4);
  });

  test('should display "Espresso & Coffee" category', async ({ page }) => {
    await page.goto(HTML_PATH);
    const category = page.locator('.menu-category h2', { hasText: 'Espresso & Coffee' });
    await expect(category).toBeVisible();
  });

  test('should display "Cold Brews & Iced Coffees" category', async ({ page }) => {
    await page.goto(HTML_PATH);
    const category = page.locator('.menu-category h2', { hasText: 'Cold Brews & Iced Coffees' });
    await expect(category).toBeVisible();
  });

  test('should display "Specialty Beverages" category', async ({ page }) => {
    await page.goto(HTML_PATH);
    const category = page.locator('.menu-category h2', { hasText: 'Specialty Beverages' });
    await expect(category).toBeVisible();
  });

  test('should display "Pastries & Snacks" category', async ({ page }) => {
    await page.goto(HTML_PATH);
    const category = page.locator('.menu-category h2', { hasText: 'Pastries & Snacks' });
    await expect(category).toBeVisible();
  });

  test('categories should be in correct order', async ({ page }) => {
    await page.goto(HTML_PATH);
    const categoryHeadings = page.locator('.menu-category h2');
    
    const expectedOrder = [
      'Espresso & Coffee',
      'Cold Brews & Iced Coffees',
      'Specialty Beverages',
      'Pastries & Snacks'
    ];

    for (let i = 0; i < expectedOrder.length; i++) {
      await expect(categoryHeadings.nth(i)).toHaveText(expectedOrder[i]);
    }
  });
});

test.describe('Menu Items', () => {
  test('should display all menu items', async ({ page }) => {
    await page.goto(HTML_PATH);
    const items = page.locator('.menu-item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(12);
  });

  test('each menu item should have a title', async ({ page }) => {
    await page.goto(HTML_PATH);
    const items = page.locator('.menu-item');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const title = items.nth(i).locator('h3');
      await expect(title).toBeVisible();
      const text = await title.textContent();
      expect(text.length).toBeGreaterThan(0);
    }
  });

  test('each menu item should have a description', async ({ page }) => {
    await page.goto(HTML_PATH);
    const items = page.locator('.menu-item');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const description = items.nth(i).locator('p');
      await expect(description).toBeVisible();
      const text = await description.textContent();
      expect(text.length).toBeGreaterThan(0);
    }
  });

  test('each menu item should have a price', async ({ page }) => {
    await page.goto(HTML_PATH);
    const items = page.locator('.menu-item');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const price = items.nth(i).locator('.price');
      await expect(price).toBeVisible();
      const text = await price.textContent();
      expect(text).toMatch(/^\$\d+\.\d{2}$/);
    }
  });

  test('Espresso item should have correct details', async ({ page }) => {
    await page.goto(HTML_PATH);
    const espresso = page.locator('.menu-item', { has: page.locator('h3', { hasText: '☕ Espresso' }) });
    
    await expect(espresso).toBeVisible();
    await expect(espresso.locator('h3')).toHaveText('☕ Espresso');
    await expect(espresso.locator('p')).toHaveText('A concentrated shot of rich, dark coffee.');
    await expect(espresso.locator('.price')).toHaveText('$3.00');
  });

  test('Latte item should have correct details', async ({ page }) => {
    await page.goto(HTML_PATH);
    const latte = page.locator('.menu-item', { has: page.locator('h3', { hasText: '☕ Latte' }) });
    
    await expect(latte).toBeVisible();
    await expect(latte.locator('p')).toHaveText('Espresso with steamed milk and a thin layer of foam.');
    await expect(latte.locator('.price')).toHaveText('$4.50');
  });

  test('Caramel Macchiato should have correct details', async ({ page }) => {
    await page.goto(HTML_PATH);
    const macchiato = page.locator('.menu-item', { has: page.locator('h3', { hasText: '✨ Caramel Macchiato' }) });
    
    await expect(macchiato).toBeVisible();
    await expect(macchiato.locator('p')).toHaveText('Vanilla syrup, steamed milk, espresso, and caramel drizzle.');
    await expect(macchiato.locator('.price')).toHaveText('$5.50');
  });
});

test.describe('Visual Elements', () => {
  test('should display emoji icons for coffee items', async ({ page }) => {
    await page.goto(HTML_PATH);
    const coffeeEmoji = page.locator('h3', { hasText: '☕' });
    const count = await coffeeEmoji.count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  test('should display emoji icons for cold items', async ({ page }) => {
    await page.goto(HTML_PATH);
    const coldEmoji = page.locator('h3', { hasText: '❄️' });
    const count = await coldEmoji.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('should display emoji icons for specialty items', async ({ page }) => {
    await page.goto(HTML_PATH);
    const specialtyEmoji = page.locator('h3', { hasText: /✨|🍵/ });
    const count = await specialtyEmoji.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('should display emoji icons for pastries', async ({ page }) => {
    await page.goto(HTML_PATH);
    const pastryEmoji = page.locator('h3', { hasText: /🥐|🧁/ });
    const count = await pastryEmoji.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });
});

test.describe('Footer', () => {
  test('should display footer', async ({ page }) => {
    await page.goto(HTML_PATH);
    const footer = page.locator('.menu-footer');
    await expect(footer).toBeVisible();
  });

  test('should display copyright notice', async ({ page }) => {
    await page.goto(HTML_PATH);
    const copyright = page.locator('.menu-footer p');
    await expect(copyright).toBeVisible();
    await expect(copyright).toContainText('© 2025 Coffee Mart');
    await expect(copyright).toContainText('All rights reserved');
  });
});

test.describe('Responsive Design', () => {
  test('should be visible on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(HTML_PATH);
    
    const header = page.locator('.menu-header');
    await expect(header).toBeVisible();
    
    const menuItems = page.locator('.menu-item');
    const count = await menuItems.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should be visible on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(HTML_PATH);
    
    const categories = page.locator('.menu-category');
    await expect(categories.first()).toBeVisible();
  });

  test('should be visible on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(HTML_PATH);
    
    const container = page.locator('.menu-container');
    await expect(container).toBeVisible();
  });

  test('all menu items should be visible without horizontal scroll', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
    
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1);
  });
});

test.describe('Accessibility', () => {
  test('page should have proper heading hierarchy', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);
    
    const h2Count = await page.locator('h2').count();
    expect(h2Count).toBeGreaterThanOrEqual(4);
    
    const h3Count = await page.locator('h3').count();
    expect(h3Count).toBeGreaterThanOrEqual(12);
  });

  test('should have proper semantic HTML structure', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('all text should be readable', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const menuItems = page.locator('.menu-item');
    const count = await menuItems.count();
    
    for (let i = 0; i < count; i++) {
      const item = menuItems.nth(i);
      const boundingBox = await item.boundingBox();
      expect(boundingBox).not.toBeNull();
      expect(boundingBox.width).toBeGreaterThan(0);
      expect(boundingBox.height).toBeGreaterThan(0);
    }
  });
});

test.describe('External Resources', () => {
  test('should reference stylesheet', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const stylesheets = await page.locator('link[rel="stylesheet"]').count();
    expect(stylesheets).toBeGreaterThanOrEqual(1);
  });

  test('should reference Google Fonts', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const googleFonts = page.locator('link[href*="fonts.googleapis.com"]');
    await expect(googleFonts).toHaveCount(1);
  });
});

test.describe('Content Integrity', () => {
  test('prices should be formatted consistently', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const prices = page.locator('.price');
    const count = await prices.count();
    
    for (let i = 0; i < count; i++) {
      const priceText = await prices.nth(i).textContent();
      expect(priceText).toMatch(/^\$\d+\.\d{2}$/);
    }
  });

  test('all menu items in Espresso category should have coffee emoji', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const espressoCategory = page.locator('.menu-category', { has: page.locator('h2', { hasText: 'Espresso & Coffee' }) });
    const coffeeItems = espressoCategory.locator('.menu-item h3');
    const count = await coffeeItems.count();
    
    for (let i = 0; i < count; i++) {
      const itemText = await coffeeItems.nth(i).textContent();
      expect(itemText).toContain('☕');
    }
  });

  test('all menu items in Cold Brews category should have cold emoji', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const coldCategory = page.locator('.menu-category', { has: page.locator('h2', { hasText: 'Cold Brews & Iced Coffees' }) });
    const coldItems = coldCategory.locator('.menu-item h3');
    const count = await coldItems.count();
    
    for (let i = 0; i < count; i++) {
      const itemText = await coldItems.nth(i).textContent();
      expect(itemText).toContain('❄️');
    }
  });
});

test.describe('Performance', () => {
  test('page should load quickly', async ({ page }) => {
    const startTime = Date.now();
    await page.goto(HTML_PATH);
    const loadTime = Date.now() - startTime;
    
    expect(loadTime).toBeLessThan(3000);
  });
});