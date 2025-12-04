#!/bin/bash

# Coffee Mart Menu - Complete Test Runner
# This script runs all tests and generates a summary report

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║       Coffee Mart Menu - Comprehensive Test Suite         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

passed=0
failed=0

# Function to run test and track results
run_test() {
    local test_name="$1"
    local test_command="$2"
    
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "Running: $test_name"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    if eval "$test_command"; then
        echo -e "${GREEN}✓ $test_name PASSED${NC}"
        ((passed++))
    else
        echo -e "${RED}✗ $test_name FAILED${NC}"
        ((failed++))
    fi
    echo
}

# Run HTML Validation Tests
run_test "HTML Structure & Content Validation" "node --test tests/html-validation.test.js"

# Run SEO Validation Tests
run_test "SEO Validation" "node --test tests/seo-validation.test.js"

# Run Playwright E2E Tests (if Playwright is installed)
if command -v playwright &> /dev/null; then
    run_test "End-to-End Rendering Tests" "npx playwright test tests/e2e/menu-rendering.spec.js"
    run_test "Accessibility Tests" "npx playwright test tests/e2e/accessibility.spec.js"
else
    echo -e "${YELLOW}⚠ Playwright not found. Skipping E2E tests.${NC}"
    echo "Install with: npm install"
    echo
fi

# Print Summary
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                       Test Summary                         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo
echo -e "Total Test Suites: $((passed + failed))"
echo -e "${GREEN}Passed: $passed${NC}"
echo -e "${RED}Failed: $failed${NC}"
echo

if [ $failed -eq 0 ]; then
    echo -e "${GREEN}╔════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║              All Tests Passed Successfully! 🎉             ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════════╝${NC}"
    exit 0
else
    echo -e "${RED}╔════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${RED}║              Some Tests Failed. Please Review.             ║${NC}"
    echo -e "${RED}╚════════════════════════════════════════════════════════════╝${NC}"
    exit 1
fi