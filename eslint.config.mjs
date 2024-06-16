import pluginJs from "@eslint/js";
import pluginImport from "eslint-plugin-import";
import pluginReactConfig from "eslint-plugin-react/configs/recommended.js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  pluginJs.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    files: ["**/*.jsx"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  pluginReactConfig,
  {
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/explicit-function-return-type": "error",
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "@typescript-eslint/member-ordering": "error",
      "@typescript-eslint/method-signature-style": "error",
      "react/react-in-jsx-scope": "off",
    },
  },
  {
    plugins: {
      import: pluginImport,
    },
    rules: {
      // analysis/correctness
      "import/no-unresolved": "error",
      "import/namespace": "error",
      "import/default": "error",
      "import/export": "error",

      // red flags (thus, warnings)
      "import/no-named-as-default": "warn",
      "import/no-named-as-default-member": "warn",
      "import/no-duplicates": "warn",

      // typescript
      "import/named": "off",
    },
    settings: {
      "import/core-modules": ["electron"],

      "import/extensions": [".ts", ".cts", ".mts", ".tsx", ".js", ".jsx"],
      "import/external-module-folders": ["node_modules", "node_modules/@types"],
      "import/parsers": {
        "@typescript-eslint/parser": [".ts", ".cts", ".mts", ".tsx"],
      },
      "import/resolver": {
        node: {
          extensions: [".ts", ".cts", ".mts", ".tsx", ".js", ".jsx"],
        },
      },
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
  {
    ignores: ["forge.config.ts", "webpack.*.ts", "*.config.mjs"],
  },
];
