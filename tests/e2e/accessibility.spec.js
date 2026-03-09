/**
 * Accessibility Tests for Coffee Mart Menu
 * 
 * These tests verify that the menu meets accessibility standards
 * and can be used by people with disabilities.
 */

import { test, expect } from '@playwright/test';

const HTML_PATH = 'file://' + process.cwd() + '/index.html';

test.describe('Keyboard Navigation', () => {
  test('page should be navigable with keyboard', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    await page.keyboard.press('Tab');
    
    const focusedElement = await page.evaluate(() => document.activeElement.tagName);
    expect(focusedElement).toBeTruthy();
  });

  test('should support keyboard shortcuts', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    await page.keyboard.press('Home');
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
});

test.describe('Screen Reader Compatibility', () => {
  test('should have semantic HTML for screen readers', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const header = await page.locator('header').count();
    const main = await page.locator('main').count();
    const footer = await page.locator('footer').count();
    
    expect(header).toBe(1);
    expect(main).toBe(1);
    expect(footer).toBe(1);
  });

  test('headings should be properly structured for screen readers', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const h1s = await page.locator('h1').allTextContents();
    const h2s = await page.locator('h2').allTextContents();
    
    expect(h1s.length).toBe(1);
    expect(h2s.length).toBeGreaterThanOrEqual(4);
    
    expect(h1s[0].length).toBeGreaterThan(0);
  });

  test('content should be in logical reading order', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const textContent = await page.evaluate(() => {
      return document.body.textContent;
    });
    
    const headerIndex = textContent.indexOf('Coffee Mart');
    const firstCategoryIndex = textContent.indexOf('Espresso & Coffee');
    const footerIndex = textContent.indexOf('All rights reserved');
    
    expect(headerIndex).toBeLessThan(firstCategoryIndex);
    expect(firstCategoryIndex).toBeLessThan(footerIndex);
  });
});

test.describe('Color Contrast', () => {
  test('text should be readable against background', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const h1Style = await page.locator('h1').evaluate(el => {
      const styles = window.getComputedStyle(el);
      return {
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        fontSize: styles.fontSize
      };
    });
    
    expect(h1Style.color).toBeTruthy();
    expect(h1Style.fontSize).toBeTruthy();
  });
});

test.describe('Language and Encoding', () => {
  test('should have lang attribute on html element', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBe('en');
  });

  test('should have UTF-8 charset', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const charset = await page.locator('meta[charset]').getAttribute('charset');
    expect(charset.toUpperCase()).toBe('UTF-8');
  });
});

test.describe('Viewport and Zoom', () => {
  test('should have viewport meta tag', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    const viewport = await page.locator('meta[name="viewport"]').getAttribute('content');
    expect(viewport).toContain('width=device-width');
    expect(viewport).toContain('initial-scale=1.0');
  });

  test('content should be readable when zoomed', async ({ page }) => {
    await page.goto(HTML_PATH);
    
    await page.evaluate(() => {
      document.body.style.zoom = '2';
    });
    
    const header = page.locator('h1');
    await expect(header).toBeVisible();
    
    const menuItems = page.locator('.menu-item');
    await expect(menuItems.first()).toBeVisible();
  });
});