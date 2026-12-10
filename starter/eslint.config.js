import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["**/*.{js,ts}"],
  ignores: ["dist/**"],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
  ],
  languageOptions: {
    globals: {
        ...globals.browser,
        APP_BACKEND_URL: "readonly",
        APP_PRODUCTION: "readonly"
        },
    },
    rules: {
        "no-unused-vars": "warn",
        "no-undef": "error",
        "no-console": "off",
        "semi": ["error", "always"],
        "quotes": ["error", "double"],
    },
});
