import js from "@eslint/js"
import prettier from "eslint-config-prettier"
import globals from "globals"

export default [
  {
    ignores: ["lib/**", "node_modules/**", ".pnpm-store/**", "apm_modules/**"],
  },
  js.configs.recommended,
  prettier,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.es2015,
        ...globals.amd,
        ...globals.node,
      },
    },
    rules: {
      "no-console": "off",
      "no-control-regex": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
]
