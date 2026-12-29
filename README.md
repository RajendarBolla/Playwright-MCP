# Playwright MCP Senior SDET Architecture

This project combines:

- an executable Playwright TypeScript test suite
- Playwright MCP configuration for AI-assisted browser exploration
- senior SDET architecture: fixtures, page objects, typed data, validators, environment configuration, reports, and CI

## Important Sauce Demo behavior

Sauce Demo does not provide a search input. The "Search Product" test therefore performs an exact inventory lookup by product name. A future application with a search widget can add a search method to `InventoryPage` without changing test architecture.

Sauce Demo does not generate an invoice number or a downloadable invoice. The order-details tests validate the visible checkout overview: item name, item price, subtotal, tax, total, and subtotal + tax calculation. They do not invent invoice fields that the application does not expose.

## Setup

```powershell
npm install
npx playwright install
Copy-Item .env.example .env
npm run typecheck
npm test
```

## MCP

The `.vscode/mcp.json` configuration starts `@playwright/mcp@latest` through `npx`. MCP is intentionally separate from the test runtime. Use MCP for exploratory browser sessions; use `npm test` for deterministic regression execution.

## Test areas

- login
- exact product lookup
- add to cart
- checkout information
- place order
- order-details/totals validation
- complete purchase E2E

## Commands

- `npm test` - all projects
- `npm run test:chromium` - Chromium
- `npm run test:smoke` - smoke-tagged tests
- `npm run test:e2e` - E2E-tagged tests
- `npm run test:headed` - headed execution
- `npm run test:debug` - debug mode
- `npm run typecheck` - strict TypeScript validation
- `npm run report` - open HTML report
