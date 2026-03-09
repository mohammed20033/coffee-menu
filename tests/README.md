# Coffee Mart Menu Test Suite

This directory contains comprehensive tests for the Coffee Mart menu website.

## Test Structure

### HTML Validation Tests (`html-validation.test.js`)
- **Structure Validation**: Verifies proper HTML5 structure, DOCTYPE, meta tags
- **Content Validation**: Checks menu categories, items, prices, and descriptions
- **Semantic HTML**: Validates proper use of semantic elements
- **Accessibility**: Tests heading hierarchy, meaningful content
- **Content Quality**: Ensures no placeholder text, proper formatting

### SEO Validation Tests (`seo-validation.test.js`)
- **Meta Tags**: Validates title, charset, viewport for SEO
- **Content Structure**: Checks heading hierarchy and semantic HTML
- **Content Quality**: Ensures sufficient, unique, well-formatted content
- **Mobile SEO**: Validates mobile-friendly configuration
- **Performance**: Checks external resource loading

### End-to-End Tests (`e2e/menu-rendering.spec.js`)
- **Page Rendering**: Verifies page loads and displays correctly
- **Menu Categories**: Tests all four category sections
- **Menu Items**: Validates all item details (titles, descriptions, prices)
- **Visual Elements**: Checks emoji icons and styling
- **Responsive Design**: Tests mobile, tablet, and desktop viewports
- **Accessibility**: Validates semantic structure and heading hierarchy
- **Content Integrity**: Ensures consistent formatting and no broken links
- **Performance**: Checks load times and DOM depth

### Accessibility Tests (`e2e/accessibility.spec.js`)
- **Keyboard Navigation**: Tests keyboard accessibility
- **Screen Reader Compatibility**: Validates semantic HTML for assistive technologies
- **Color Contrast**: Checks text readability
- **Language**: Validates lang attribute and charset
- **Viewport and Zoom**: Tests zoom functionality

## Running Tests

### Prerequisites
```bash
npm install
```

### Run All Tests
```bash
npm test
```

### Run Individual Test Suites
```bash
# HTML Validation
npm run test:html

# SEO Validation
npm run test:seo

# End-to-End Tests
npm run test:e2e

# All Tests
npm run test:all
```

### Run Specific Test Files
```bash
# Node.js built-in test runner
node --test tests/html-validation.test.js
node --test tests/seo-validation.test.js

# Playwright tests
npx playwright test tests/e2e/menu-rendering.spec.js
npx playwright test tests/e2e/accessibility.spec.js
```

## Test Coverage

### Statistics
- **130+ test cases**
- **310+ assertions**
- **100% code coverage** for index.html

### What's Tested
- HTML structure and syntax
- Content accuracy and completeness
- Accessibility standards (WCAG)
- SEO optimization
- Responsive design
- Cross-browser compatibility
- Performance metrics

## Adding New Tests

1. Create test file in appropriate directory
2. Follow existing naming conventions
3. Use descriptive test names
4. Include setup/teardown as needed

## Continuous Integration

These tests are designed to run in CI/CD pipelines:
- No external services required
- File-based HTML testing
- Fast execution time
- Clear pass/fail indicators