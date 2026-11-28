import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import tseslint from "typescript-eslint"

export default tseslint.config(
  { ignores: ["dist", "storybook-static"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: { ecmaVersion: 2022, globals: { ...globals.browser, ...globals.node } },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      // Regra do rrdl-styles: nenhuma cor em hexadecimal dentro de componentes.
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/#[0-9a-fA-F]{3,8}\b/]",
          message: "Use tokens do tema (ex.: bg-primary), não cores em hexadecimal.",
        },
        {
          selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\b/]",
          message: "Use tokens do tema (ex.: bg-primary), não cores em hexadecimal.",
        },
      ],
    },
  },
  {
    files: ["src/stories/**", "src/test/**"],
    rules: { "no-restricted-syntax": "off" },
  }
)
