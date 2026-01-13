import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    ignores: ["dist/**", "playwright-report/**", "test-results/**", "**/*.d.ts"],
    languageOptions: { ecmaVersion: 2022, sourceType: "commonjs" },
    rules: { "no-console": "off" }
  }
];
