# Playwright E2E Demo — UI + API test automation

[![Playwright tests](https://github.com/Kjpride/playwright-e2e-demo/actions/workflows/playwright.yml/badge.svg)](https://github.com/Kjpride/playwright-e2e-demo/actions/workflows/playwright.yml)

A test automation suite written with **Playwright + TypeScript**, showing how I structure real-world E2E projects.
It tests two public practice apps:

- **UI:** [SauceDemo](https://www.saucedemo.com), an e-commerce demo store (login, catalog, cart, checkout)
- **API:** [Restful-Booker](https://restful-booker.herokuapp.com), a booking REST API (auth + full CRUD)

📊 **Latest HTML report:** https://kjpride.github.io/playwright-e2e-demo/

## What it covers

| Area | Tests |
|---|---|
| Login | valid login, locked-out user, data-driven validation errors, protected-route redirect |
| Inventory | sorting by price and name, product card integrity (name, price format, image) |
| Cart | badge count on add/remove, cart contents, persistence after reload |
| Checkout | full purchase flow, order-total math (items + tax = total), required-field validation |
| API | create → read → update → delete a booking, token auth, 403/404 negative cases |

**60 tests** across Chrome, Firefox, a mobile viewport (Pixel 7) and the API project.

## How it is built

- **Page Object Model** in `pages/`: selectors and actions live in one place, tests read like user stories
- **Custom fixtures** in `fixtures/test.ts`: page objects are injected, and `loggedIn` gives a ready, authenticated session
- **Data-driven tests** for validation rules, so a new case is a single line
- **Stable locators** with `data-test` attributes (`testIdAttribute`) and web-first assertions, no hard waits
- **Cross-browser + mobile** projects in `playwright.config.ts`
- **CI/CD** with GitHub Actions: type check, run all tests, publish the HTML report to GitHub Pages; also runs weekly
- On failure: screenshot, video and trace are kept for debugging

```
pages/          Page Objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
fixtures/       Custom Playwright fixtures
data/           Test data
tests/ui/       UI specs
tests/api/      API specs
```

## Run it locally

```bash
npm install
npx playwright install
npm test              # everything
npm run test:smoke    # @smoke tests only
npm run test:api      # API only
npm run report        # open the HTML report
```

## Author

**Kevin Morales**, Senior QA Automation Engineer · Playwright · Cypress · Selenium
[Portfolio](https://kjpride.github.io/en/) · [LinkedIn](https://www.linkedin.com/in/kmorales29-sp/) · kjmoralesx@gmail.com
