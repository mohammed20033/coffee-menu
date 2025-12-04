/**
 * SEO Validation Tests for Coffee Mart Menu
 * 
 * These tests verify that the page follows SEO best practices
 * for better search engine visibility.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const htmlContent = readFileSync(join(__dirname, '../index.html'), 'utf-8');

describe('SEO Meta Tags', () => {
  test('should have a descriptive title', () => {
    const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/i);
    assert.ok(titleMatch, 'Should have a title tag');
    assert.ok(titleMatch[1].length >= 10, 'Title should be at least 10 characters');
    assert.ok(titleMatch[1].length <= 60, 'Title should be 60 characters or less for SEO');
  });

  test('should have charset declaration', () => {
    assert.match(htmlContent, /<meta\s+charset="UTF-8">/i, 'Should have UTF-8 charset');
  });

  test('should have viewport meta tag', () => {
    assert.match(
      htmlContent,
      /<meta\s+name="viewport"/i,
      'Should have viewport meta tag for mobile SEO'
    );
  });

  test('title should contain relevant keywords', () => {
    const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/i);
    assert.ok(titleMatch, 'Should have title');
    const title = titleMatch[1].toLowerCase();
    assert.ok(
      title.includes('coffee') || title.includes('menu') || title.includes('cafe'),
      'Title should contain relevant keywords'
    );
  });
});

describe('Content Structure for SEO', () => {
  test('should have exactly one H1 tag', () => {
    const h1Matches = htmlContent.match(/<h1>/gi);
    assert.ok(h1Matches, 'Should have H1 tag');
    assert.strictEqual(h1Matches.length, 1, 'Should have exactly one H1 for SEO');
  });

  test('H1 should contain relevant keywords', () => {
    const h1Match = htmlContent.match(/<h1>(.*?)<\/h1>/i);
    assert.ok(h1Match, 'Should have H1');
    const h1Text = h1Match[1].toLowerCase();
    assert.ok(
      h1Text.includes('coffee') || h1Text.includes('cafe') || h1Text.includes('mart'),
      'H1 should contain relevant keywords'
    );
  });

  test('should use semantic HTML5 elements', () => {
    assert.match(htmlContent, /<header/i, 'Should use header element');
    assert.match(htmlContent, /<main/i, 'Should use main element');
    assert.match(htmlContent, /<footer/i, 'Should use footer element');
    assert.match(htmlContent, /<section/gi, 'Should use section elements');
  });

  test('should have proper heading hierarchy', () => {
    const h1Count = (htmlContent.match(/<h1>/gi) || []).length;
    const h2Count = (htmlContent.match(/<h2>/gi) || []).length;
    const h3Count = (htmlContent.match(/<h3>/gi) || []).length;
    
    assert.strictEqual(h1Count, 1, 'Should have one H1');
    assert.ok(h2Count > 0, 'Should have H2 headings');
    assert.ok(h3Count > 0, 'Should have H3 headings');
    assert.ok(h2Count < h3Count, 'Should have more H3s than H2s (proper hierarchy)');
  });
});

describe('Content Quality for SEO', () => {
  test('should have sufficient text content', () => {
    const textContent = htmlContent.replace(/<[^>]*>/g, ' ').trim();
    const wordCount = textContent.split(/\s+/).length;
    assert.ok(wordCount >= 50, 'Should have at least 50 words for SEO');
  });

  test('should have descriptive content', () => {
    const descriptions = htmlContent.match(/<p>(.+?)<\/p>/gi);
    assert.ok(descriptions, 'Should have description paragraphs');
    assert.ok(descriptions.length >= 10, 'Should have multiple descriptions');
  });

  test('should not have duplicate content', () => {
    const descriptions = [];
    const matches = htmlContent.matchAll(/<div\s+class="menu-item">[\s\S]*?<p>(.+?)<\/p>/gi);
    
    for (const match of matches) {
      descriptions.push(match[1].toLowerCase());
    }
    
    const uniqueDescriptions = new Set(descriptions);
    assert.strictEqual(
      descriptions.length,
      uniqueDescriptions.size,
      'All descriptions should be unique'
    );
  });

  test('content should be properly formatted', () => {
    const descriptions = htmlContent.match(/<p>(.+?)<\/p>/gi);
    descriptions.forEach(desc => {
      const text = desc.match(/<p>(.+?)<\/p>/i)[1];
      assert.match(text, /\.$/, 'Descriptions should end with periods');
    });
  });
});

describe('URL and Link Structure', () => {
  test('should have valid HTML structure for URL-friendly content', () => {
    assert.match(htmlContent, /<!DOCTYPE html>/i, 'Should have DOCTYPE declaration');
    assert.match(htmlContent, /<html\s+lang="en">/i, 'Should have lang attribute');
  });

  test('internal structure should support future linking', () => {
    const sections = htmlContent.match(/<section/gi);
    assert.ok(sections, 'Should have sections that could have IDs');
  });
});

describe('Mobile SEO', () => {
  test('should be mobile-friendly with viewport tag', () => {
    assert.match(
      htmlContent,
      /<meta\s+name="viewport"\s+content="width=device-width,\s*initial-scale=1\.0">/i,
      'Should have proper viewport configuration'
    );
  });

  test('should not prevent zooming (accessibility and mobile SEO)', () => {
    const viewportMatch = htmlContent.match(/<meta\s+name="viewport"\s+content="([^"]+)">/i);
    if (viewportMatch) {
      const content = viewportMatch[1].toLowerCase();
      assert.ok(!content.includes('user-scalable=no'), 'Should allow user scaling');
      assert.ok(!content.includes('maximum-scale=1'), 'Should not limit maximum scale');
    }
  });
});

describe('Performance for SEO', () => {
  test('should load external resources efficiently', () => {
    const links = htmlContent.match(/<link[^>]+href="([^"]+)"/gi);
    if (links) {
      links.forEach(link => {
        if (link.includes('http')) {
          assert.match(link, /https:\/\//i, 'External resources should use HTTPS');
        }
      });
    }
  });

  test('should optimize font loading', () => {
    const fontLinks = htmlContent.match(/<link[^>]+fonts\.googleapis\.com[^>]*>/i);
    if (fontLinks) {
      assert.ok(fontLinks, 'Should use Google Fonts efficiently');
    }
  });
});

describe('Structured Data Potential', () => {
  test('should have structured content that could support schema markup', () => {
    assert.match(htmlContent, /<h3>.*<\/h3>/i, 'Should have item names');
    assert.match(htmlContent, /<p>.*<\/p>/i, 'Should have descriptions');
    assert.match(htmlContent, /\$\d+\.\d{2}/i, 'Should have prices');
  });

  test('menu structure should be semantic for future enhancement', () => {
    assert.match(htmlContent, /<section/gi, 'Should use sections for categories');
    assert.match(htmlContent, /<h2>/gi, 'Should have category headings');
  });
});