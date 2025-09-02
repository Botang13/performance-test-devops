/* eslint-env node */
module.exports = {
  root: true,
  env: { 
    node: true, 
    es2022: true, 
    jest: true, 
    k6: true      
  },
  plugins: ["jest", "node"],
  extends: [
    "eslint:recommended",
    "plugin:node/recommended",
    "plugin:jest/recommended",
    "plugin:jest/style",
    "prettier"
  ],
  parserOptions: { ecmaVersion: "latest", sourceType: "script" },
  rules: {
    "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "node/no-unsupported-features/es-syntax": "off"
  },
  ignorePatterns: ["coverage/", "node_modules/"]
};
