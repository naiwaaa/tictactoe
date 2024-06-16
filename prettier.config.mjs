/** @type {import("prettier").Config} */
const config = {
  printWidth: 90,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  jsxSingleQuote: false,
  trailingComma: "es5",
  bracketSpacing: true,
  bracketSameLine: true,
  arrowParens: "always",
  proseWrap: "always",
  htmlWhitespaceSensitivity: "css",
  vueIndentScriptAndStyle: true,
  endOfLine: "lf",
  singleAttributePerLine: true,
  plugins: ["prettier-plugin-packagejson", "prettier-plugin-css-order"],
};

export default config;
