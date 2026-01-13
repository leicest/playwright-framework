# Playwright Framework Template (TypeScript) — Jenkins Ready

This repository is a **template** for building a Playwright automation framework using **TypeScript**, with:
- **Locator maps** (selectors live in one place)
- Optional authenticated runs using Playwright **storageState**
- **Jenkins** pipeline support (JUnit + HTML report artifacts)

It includes a **sample app module** under `src/apps/toolshop` using:
- Sample site: `https://practicesoftwaretesting.com`
- Sample API base: `https://api.practicesoftwaretesting.com`

When you move to your real application, you will **replace the `toolshop` module** with your own module.

---

## Quick start

### 1) Install
```bash
npm ci
npm run install:browsers
```

### 2) Configure environment
Create `.env` from `.env.example`.

Minimum for public UI tests:
- `BASE_URL`

For authenticated storageState (optional):
- `LOGIN_PATH`
- `E2E_EMAIL`
- `E2E_PASSWORD`
- plus at least one post-login validation:
  - `POST_LOGIN_URL_REGEX` **or**
  - `POST_LOGIN_VISIBLE_SELECTOR`

### 3) Run tests
UI:
```bash
npm run test:ui -- --project=chromium
```

API:
```bash
npm run test:api -- --project=chromium
```

All:
```bash
npm test -- --project=chromium
```

Report:
```bash
npm run report
```

---

## Locator map approach (recommended)

Rule: **Tests and Flows never use raw selectors.**

- Locator maps live in: `src/apps/<app>/ui/locators/*.locators.ts`
- Page Objects use those maps and expose business actions

Benefits:
- UI changes only require updates in one file
- New testers don’t “invent” selectors
- Faster maintenance

---

## storageState authentication (fast + stable)

We use Playwright `globalSetup` to optionally create an authenticated session file:
- `test-results/storage/auth.json` (default)
- override with `AUTH_STORAGE_STATE=/path/to/file.json`

How it works:
1) `globalSetup` logs in once (if env vars are provided)
2) it saves cookies/localStorage to `auth.json`
3) authenticated tests use `authTest` fixture, which loads `storageState`

Authenticated fixture:
- `src/fixtures/authenticated.ts`

Example test (sample):
- `tests/ui/toolshop/authenticated-example.spec.ts`

> For your real app, update the login locators inside `src/global-setup.ts` and set the post-login check env vars.

---

## “App module” template approach

You can support multiple applications by creating modules:

```
src/apps/<appName>/
  ui/
    locators/
    pages/
    flows/
  api/
  fixtures/
tests/
  ui/<appName>/
  api/<appName>/
```

To start a new app:
1) Copy `src/apps/toolshop` → `src/apps/<yourApp>`
2) Update locators/pages/flows
3) Create new tests under `tests/ui/<yourApp>` and `tests/api/<yourApp>`

---

## Jenkins

A starter `Jenkinsfile` is included.
- Publishes JUnit: `test-results/junit.xml`
- Archives HTML report: `playwright-report/**`

Inject environment variables via Jenkins credentials/env:
- `BASE_URL`
- `LOGIN_PATH`
- `E2E_EMAIL`
- `E2E_PASSWORD`
- `API_BASE_URL`
