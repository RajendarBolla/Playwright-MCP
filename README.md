# Playwright MCP Architecture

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

## Allure report

Playwright writes Allure result files through `allure-playwright`. Generate a static Allure report locally with:

```powershell
npx allure generate allure-results --clean --output allure-report
npx allure open allure-report
```

The generated `allure-results/` and `allure-report/` directories are ignored by Git.

The Allure report includes test status, suite/test details, retries, browser project information, failures, screenshots, videos, and traces where Playwright retains them.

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

## CI/CD and GitHub Pages

The GitHub Actions workflow at `.github/workflows/playwright.yml` runs on every push and pull request.

CI steps:

- checkout the repository
- set up Node.js 22 with npm caching
- install dependencies with `npm ci`
- install Playwright browsers and Linux dependencies
- run strict TypeScript validation
- run the complete Playwright suite across Chromium, Firefox, and WebKit
- generate a static Allure report from `allure-results`
- upload Playwright HTML/JSON reports, Allure results, and Allure report artifacts

CD behavior:

- a successful push to `main` runs the `deploy-report` job
- the generated `allure-report/` directory is uploaded as a GitHub Pages artifact
- GitHub Pages deploys the Allure report
- pull requests and non-`main` pushes run CI but do not deploy

Published Allure report:

https://rajendarbolla.github.io/Playwright-MCP/

GitHub Pages must use **GitHub Actions** as the build source. The `github-pages` environment deployment branch policy must allow `main`.

## Workflow artifacts

Each workflow run uploads:

- `playwright-report` - Playwright HTML/JSON reports and test-result files
- `allure-results` - raw Allure result files
- `allure-report` - generated static Allure report
- `github-pages` - Pages deployment artifact, created on successful `main` pushes

Artifacts are retained for 14 days.
