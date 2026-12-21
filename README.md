# Playwright Automation Framework (TypeScript)

[![Playwright tests](https://github.com/QAwilliamsca/playwright-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/QAwilliamsca/playwright-automation-framework/actions/workflows/playwright.yml)

**[View the latest test report](https://qawilliamsca.github.io/playwright-automation-framework/)** (published automatically from the pipeline after every push to `main`).

A small, working Playwright + TypeScript framework with UI and API tests, a Page Object Model, environment-based configuration, and a GitHub Actions pipeline.

It runs against two public practice targets built for test automation, so anyone can clone it and run it:

- **UI:** [saucedemo.com](https://www.saucedemo.com), a demo shop (login, product list, cart, checkout)
- **API:** [Restful-Booker](https://restful-booker.herokuapp.com), a demo booking API (auth, create, read, update, delete)

Nothing here comes from a real employer. The demo credentials are the ones those sites publish.

## What is covered

| Area | Tests | What they check |
|---|---|---|
| Login (UI) | 6 | valid sign-in, locked-out user, wrong password, empty fields, protected page without sign-in |
| Inventory (UI) | 4 | six products shown, sort by name and price, cart badge count |
| Cart and checkout (UI) | 4 | items reach the cart, buy one item end to end with the correct total, required-field errors |
| Auth (API) | 2 | token for valid admin, no token for bad credentials |
| Booking lifecycle (API) | 6 | create and read back, response shape, search by last name, authorised update, update without a token is refused, delete then 404 |
| Negative cases (API) | 2 | missing booking returns 404, incomplete booking is rejected |
| Booking API, written from memory (API) | 3 | create returns 200 and an id, read back a created booking, unknown id returns 404 |

27 tests in total. Each one is independent: API tests create their own booking and delete it afterwards, and UI tests sign in through a fixture.

## Structure

```
pages/        Page Objects: one class per screen (login, inventory, cart, checkout)
fixtures/     Playwright fixtures that hand the tests ready-made page objects and a signed-in session
tests/ui/     UI specs
tests/api/    API specs
utils/        environment loader and API helpers
config/       environment settings, selected with TEST_ENV (default: test)
.github/      GitHub Actions workflow
```

## Design choices

- **Page Object Model.** Selectors live in `pages/`, so a UI change is fixed in one place, and the specs read as user actions.
- **Auto-retrying assertions.** Checks that read the page use `expect(locator)` or `expect.poll`, not one-off reads, so tests wait for the page instead of using fixed sleeps. (An early version of the cart test read the product list before the cart page had rendered; it now waits.)
- **Selectors by test id.** saucedemo marks elements with `data-test`, which the config maps to `getByTestId`.
- **Environment config.** `TEST_ENV=<name>` loads `config/<name>.json`. Only `test` exists here because there is only one target; adding another is one file.
- **Practice-site quirks are documented in the tests.** For example, Restful-Booker answers a failed login with HTTP 200 and a `reason` field, and the test says so.

## Running it

Requires Node 20 or newer.

```bash
npm install
npx playwright install chromium
npm test              # UI and API
npm run test:ui       # UI only
npm run test:api      # API only
npm run test:headed   # watch the browser
npm run report        # open the HTML report
npm run typecheck
```

## CI

`.github/workflows/playwright.yml` runs on every push to `main`, every pull request, and on demand. It type-checks, installs Chromium, runs the full suite, and uploads the HTML report as a build artifact.

## Limits

- Chromium only. Firefox and WebKit projects are one config entry each, but they are not set up here.
- The practice sites are shared public services. They can be slow or briefly down, which can fail a run through no fault of the tests.
- No visual regression or performance tests.

## How it was made

Written with an AI coding assistant (Claude Code) under my direction. Every test was run against the live sites, repeated 5 times to check for flakiness, and one assertion was deliberately broken to confirm the suite fails when the app misbehaves.
