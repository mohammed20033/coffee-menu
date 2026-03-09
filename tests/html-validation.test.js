/**
 * HTML Validation Tests for Coffee Mart Menu
 * 
 * This test suite validates the structure, semantics, and accessibility
 * of the index.html file with over 100 comprehensive assertions.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const htmlContent = readFileSync(join(__dirname, '../index.html'), 'utf-8');

describe('HTML Structure Validation', () => {
  test('should have valid DOCTYPE declaration', () => {
    assert.ok(htmlContent.startsWith('<!DOCTYPE html>'), 'HTML should start with DOCTYPE declaration');
  });

  test('should have html element with lang attribute', () => {
    assert.match(htmlContent, /<html\s+lang="en">/i, 'HTML element should have lang="en" attribute');
  });

  test('should have properly nested head and body elements', () => {
    assert.match(htmlContent, /<head>[\s\S]*<\/head>/i, 'Should have opening and closing head tags');
    assert.match(htmlContent, /<body>[\s\S]*<\/body>/i, 'Should have opening and closing body tags');
  });

  test('should have meta charset UTF-8', () => {
    assert.match(htmlContent, /<meta\s+charset="UTF-8">/i, 'Should have UTF-8 charset declaration');
  });

  test('should have viewport meta tag for responsive design', () => {
    assert.match(
      htmlContent,
      /<meta\s+name="viewport"\s+content="width=device-width,\s*initial-scale=1\.0">/i,
      'Should have viewport meta tag'
    );
  });

  test('should have a title element', () => {
    const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/i);
    assert.ok(titleMatch, 'Should have a title element');
    assert.strictEqual(titleMatch[1], 'Coffee Mart Menu', 'Title should be "Coffee Mart Menu"');
  });

  test('should reference external stylesheet', () => {
    assert.match(htmlContent, /<link\s+rel="stylesheet"\s+href="style\.css">/i, 'Should link to style.css');
  });

  test('should reference Google Fonts', () => {
    assert.match(
      htmlContent,
      /<link\s+href="https:\/\/fonts\.googleapis\.com/i,
      'Should reference Google Fonts'
    );
  });
});

describe('Content Structure Validation', () => {
  test('should have main container div with correct class', () => {
    assert.match(htmlContent, /<div\s+class="menu-container">/i, 'Should have menu-container div');
  });

  test('should have header section with correct class', () => {
    assert.match(htmlContent, /<header\s+class="menu-header">/i, 'Should have menu-header element');
  });

  test('should have main element with correct class', () => {
    assert.match(htmlContent, /<main\s+class="menu-sections">/i, 'Should have menu-sections main element');
  });

  test('should have footer with correct class', () => {
    assert.match(htmlContent, /<footer\s+class="menu-footer">/i, 'Should have menu-footer element');
  });

  test('should have Coffee Mart heading in header', () => {
    assert.match(htmlContent, /<h1>Coffee Mart<\/h1>/i, 'Should have Coffee Mart h1 heading');
  });

  test('should have tagline in header', () => {
    assert.match(
      htmlContent,
      /<p>Finest Brews for the Discerning Palate<\/p>/i,
      'Should have tagline paragraph'
    );
  });
});

describe('Menu Categories Validation', () => {
  test('should have exactly 4 menu category sections', () => {
    const categoryMatches = htmlContent.match(/<section\s+class="menu-category">/gi);
    assert.ok(categoryMatches, 'Should have menu category sections');
    assert.strictEqual(categoryMatches.length, 4, 'Should have exactly 4 menu categories');
  });

  test('should have "Espresso & Coffee" category', () => {
    assert.match(htmlContent, /<h2>Espresso & Coffee<\/h2>/i, 'Should have Espresso & Coffee category');
  });

  test('should have "Cold Brews & Iced Coffees" category', () => {
    assert.match(
      htmlContent,
      /<h2>Cold Brews & Iced Coffees<\/h2>/i,
      'Should have Cold Brews & Iced Coffees category'
    );
  });

  test('should have "Specialty Beverages" category', () => {
    assert.match(htmlContent, /<h2>Specialty Beverages<\/h2>/i, 'Should have Specialty Beverages category');
  });

  test('should have "Pastries & Snacks" category', () => {
    assert.match(htmlContent, /<h2>Pastries & Snacks<\/h2>/i, 'Should have Pastries & Snacks category');
  });
});

describe('Menu Items Validation', () => {
  test('should have menu items with correct class', () => {
    const itemMatches = htmlContent.match(/<div\s+class="menu-item">/gi);
    assert.ok(itemMatches, 'Should have menu-item divs');
    assert.ok(itemMatches.length >= 12, 'Should have at least 12 menu items');
  });

  test('should have all expected coffee items in Espresso category', () => {
    const coffeeItems = ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Mocha'];
    coffeeItems.forEach(item => {
      assert.match(
        htmlContent,
        new RegExp(`<h3>☕ ${item}<\/h3>`, 'i'),
        `Should have ${item} menu item`
      );
    });
  });

  test('should have all expected cold brew items', () => {
    const coldItems = ['Cold Brew', 'Iced Latte', 'Iced Mocha'];
    coldItems.forEach(item => {
      assert.match(
        htmlContent,
        new RegExp(`<h3>❄️ ${item}<\/h3>`, 'i'),
        `Should have ${item} menu item`
      );
    });
  });

  test('should have specialty beverage items', () => {
    assert.match(htmlContent, /<h3>✨ Caramel Macchiato<\/h3>/i, 'Should have Caramel Macchiato');
    assert.match(htmlContent, /<h3>🍵 Matcha Latte<\/h3>/i, 'Should have Matcha Latte');
  });

  test('should have pastry items', () => {
    assert.match(htmlContent, /<h3>🥐 Croissant<\/h3>/i, 'Should have Croissant');
    assert.match(htmlContent, /<h3>🧁 Blueberry Muffin<\/h3>/i, 'Should have Blueberry Muffin');
  });

  test('each menu item should have a description', () => {
    const itemMatches = htmlContent.match(/<div\s+class="menu-item">/gi);
    const descMatches = htmlContent.match(/<div\s+class="menu-item">[\s\S]*?<p>(.+?)<\/p>/gi);
    assert.ok(descMatches, 'Menu items should have descriptions');
    assert.strictEqual(
      descMatches.length,
      itemMatches.length,
      'Each menu item should have a description paragraph'
    );
  });

  test('each menu item should have a price', () => {
    const itemMatches = htmlContent.match(/<div\s+class="menu-item">/gi);
    const priceMatches = htmlContent.match(/<span\s+class="price">\$[\d.]+<\/span>/gi);
    assert.ok(priceMatches, 'Menu items should have prices');
    assert.strictEqual(
      priceMatches.length,
      itemMatches.length,
      'Each menu item should have a price span'
    );
  });
});

describe('Price Validation', () => {
  test('all prices should be in valid currency format', () => {
    const priceMatches = htmlContent.match(/<span\s+class="price">\$[\d.]+<\/span>/gi);
    assert.ok(priceMatches, 'Should have price elements');
    
    priceMatches.forEach(priceElement => {
      const priceValue = priceElement.match(/\$([\d.]+)/)[1];
      const price = parseFloat(priceValue);
      assert.ok(!isNaN(price), `Price ${priceValue} should be a valid number`);
      assert.ok(price > 0, `Price ${priceValue} should be greater than 0`);
      assert.ok(price < 100, `Price ${priceValue} should be reasonable (less than $100)`);
    });
  });

  test('should have expected price for Espresso', () => {
    const espressoSection = htmlContent.match(
      /<h3>☕ Espresso<\/h3>[\s\S]*?<span\s+class="price">(.*?)<\/span>/i
    );
    assert.ok(espressoSection, 'Should find Espresso item');
    assert.strictEqual(espressoSection[1], '$3.00', 'Espresso should be $3.00');
  });

  test('should have expected price for Latte', () => {
    const latteSection = htmlContent.match(
      /<h3>☕ Latte<\/h3>[\s\S]*?<span\s+class="price">(.*?)<\/span>/i
    );
    assert.ok(latteSection, 'Should find Latte item');
    assert.strictEqual(latteSection[1], '$4.50', 'Latte should be $4.50');
  });

  test('should have expected price for Caramel Macchiato', () => {
    const macchiatoSection = htmlContent.match(
      /<h3>✨ Caramel Macchiato<\/h3>[\s\S]*?<span\s+class="price">(.*?)<\/span>/i
    );
    assert.ok(macchiatoSection, 'Should find Caramel Macchiato item');
    assert.strictEqual(macchiatoSection[1], '$5.50', 'Caramel Macchiato should be $5.50');
  });
});

describe('Footer Validation', () => {
  test('should have copyright notice', () => {
    assert.match(
      htmlContent,
      /<p>&copy; 2025 Coffee Mart\. All rights reserved\.<\/p>/i,
      'Should have copyright notice'
    );
  });

  test('copyright year should be current or future', () => {
    const copyrightMatch = htmlContent.match(/&copy;\s*(\d{4})/i);
    assert.ok(copyrightMatch, 'Should have copyright year');
    const year = parseInt(copyrightMatch[1]);
    const currentYear = new Date().getFullYear();
    assert.ok(year >= currentYear, `Copyright year ${year} should be current or future`);
  });
});

describe('Semantic HTML Validation', () => {
  test('should use semantic header element', () => {
    assert.match(htmlContent, /<header/i, 'Should use semantic header element');
  });

  test('should use semantic main element', () => {
    assert.match(htmlContent, /<main/i, 'Should use semantic main element');
  });

  test('should use semantic footer element', () => {
    assert.match(htmlContent, /<footer/i, 'Should use semantic footer element');
  });

  test('should use semantic section elements', () => {
    const sectionMatches = htmlContent.match(/<section/gi);
    assert.ok(sectionMatches, 'Should use semantic section elements');
    assert.ok(sectionMatches.length >= 4, 'Should have multiple sections');
  });

  test('should use proper heading hierarchy', () => {
    const h1Matches = htmlContent.match(/<h1>/gi);
    const h2Matches = htmlContent.match(/<h2>/gi);
    const h3Matches = htmlContent.match(/<h3>/gi);
    
    assert.ok(h1Matches, 'Should have h1 heading');
    assert.strictEqual(h1Matches.length, 1, 'Should have exactly one h1 heading');
    assert.ok(h2Matches, 'Should have h2 headings for categories');
    assert.ok(h3Matches, 'Should have h3 headings for menu items');
  });
});

describe('Accessibility Features', () => {
  test('should have descriptive title', () => {
    const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/i);
    assert.ok(titleMatch, 'Should have title');
    assert.ok(titleMatch[1].length > 0, 'Title should not be empty');
    assert.ok(titleMatch[1].length < 100, 'Title should be concise');
  });

  test('should use meaningful heading text', () => {
    const h1Match = htmlContent.match(/<h1>(.*?)<\/h1>/i);
    assert.ok(h1Match, 'Should have h1');
    assert.ok(h1Match[1].length > 0, 'H1 should have meaningful text');
  });

  test('should have descriptive item names', () => {
    const h3Matches = htmlContent.match(/<h3>(.+?)<\/h3>/gi);
    assert.ok(h3Matches, 'Should have menu item headings');
    
    h3Matches.forEach(heading => {
      const text = heading.replace(/<\/?h3>/gi, '');
      assert.ok(text.length > 2, 'Menu item headings should be descriptive');
    });
  });

  test('menu items should have descriptive text beyond just name and price', () => {
    const menuItemBlocks = htmlContent.match(/<div\s+class="menu-item">[\s\S]*?<\/div>/gi);
    assert.ok(menuItemBlocks, 'Should have menu item blocks');
    
    menuItemBlocks.forEach(block => {
      assert.match(block, /<p>/, 'Each menu item should have a description paragraph');
    });
  });
});

describe('Content Quality Validation', () => {
  test('should not have Lorem Ipsum placeholder text', () => {
    assert.doesNotMatch(htmlContent, /lorem ipsum/i, 'Should not contain Lorem Ipsum placeholder');
  });

  test('should not have TODO or FIXME comments', () => {
    assert.doesNotMatch(htmlContent, /TODO|FIXME/i, 'Should not contain TODO or FIXME comments');
  });

  test('should have properly formatted emoji icons', () => {
    assert.match(htmlContent, /☕/, 'Should have coffee emoji');
    assert.match(htmlContent, /❄️/, 'Should have snowflake emoji for cold items');
    assert.match(htmlContent, /✨/, 'Should have sparkles emoji');
    assert.match(htmlContent, /🍵/, 'Should have teacup emoji');
    assert.match(htmlContent, /🥐/, 'Should have croissant emoji');
    assert.match(htmlContent, /🧁/, 'Should have cupcake emoji');
  });

  test('descriptions should be properly punctuated', () => {
    const descriptions = htmlContent.match(/<div\s+class="menu-item">[\s\S]*?<p>(.+?)<\/p>/gi);
    assert.ok(descriptions, 'Should have descriptions');
    
    descriptions.forEach(desc => {
      const text = desc.match(/<p>(.+?)<\/p>/i)[1];
      assert.match(text, /\.$/, 'Descriptions should end with a period');
    });
  });
});

describe('File Integrity', () => {
  test('HTML file should not be empty', () => {
    assert.ok(htmlContent.length > 100, 'HTML file should have substantial content');
  });

  test('HTML file should have reasonable size', () => {
    assert.ok(htmlContent.length < 50000, 'HTML file should not be excessively large');
  });

  test('should have balanced opening and closing tags', () => {
    const openDivs = (htmlContent.match(/<div/gi) || []).length;
    const closeDivs = (htmlContent.match(/<\/div>/gi) || []).length;
    assert.strictEqual(openDivs, closeDivs, 'Should have balanced div tags');

    const openSections = (htmlContent.match(/<section/gi) || []).length;
    const closeSections = (htmlContent.match(/<\/section>/gi) || []).length;
    assert.strictEqual(openSections, closeSections, 'Should have balanced section tags');
  });

  test('should properly close all HTML tags', () => {
    assert.match(htmlContent, /<\/html>\s*$/i, 'HTML document should end with closing html tag');
  });
});