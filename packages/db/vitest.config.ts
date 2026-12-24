// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "happy-dom",
    include: ["src/**/*.test.ts"],
    exclude: ["node_modules", "dist"],
  },
});
