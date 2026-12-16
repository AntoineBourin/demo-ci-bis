import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import "eslint-config-prettier";

export default defineConfig([
  globalIgnores(["dist/"]),
  {
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      eqeqeq: "error",
      "prefer-const": "error",
      "array-callback-return": "error",
      "no-unused-expressions": "error",
    },
  },
]);
