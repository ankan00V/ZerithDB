// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
