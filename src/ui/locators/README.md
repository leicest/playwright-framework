# Locator maps

Rule: **Tests and Flows never use raw selectors.**  
Only Page Objects + Locator Maps know selectors.

Pattern:
- `src/apps/<app>/ui/locators/<page>.locators.ts` exports a function that returns typed `Locator`s.
- Page Object keeps all interactions and uses that map.

Prefer in order:
1) `getByTestId()`
2) `getByRole()`
3) `getByLabel()/getByPlaceholder()`
4) CSS/XPath only as last resort
