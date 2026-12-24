// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

﻿import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "src/__tests__/**/*.test.ts"],
  },
});
