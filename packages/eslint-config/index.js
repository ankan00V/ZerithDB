// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

module.exports = {
  extends: ["eslint:recommended", "plugin:@typescript-eslint/recommended"],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  env: {
    browser: true,
    node: true,
    es2022: true,
  },
  rules: {},
};
