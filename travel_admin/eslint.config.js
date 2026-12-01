// @ts-check
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");

module.exports = defineConfig([
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "@angular-eslint/no-input-rename": "warn",
      "@angular-eslint/prefer-inject": "warn",
      "@angular-eslint/no-output-native": "warn",
      "@angular-eslint/directive-selector": "warn",
      "@angular-eslint/component-selector": "warn",
      "prefer-const": "warn",
      "no-useless-escape": "warn",
      "no-empty": ["error", { "allowEmptyCatch": true }]
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      angular.configs.templateRecommended,
    ],
    rules: {},
  }
]);
