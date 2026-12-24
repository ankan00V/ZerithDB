// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import type { AstroIntegration } from "astro";

export default function zerithdb(): AstroIntegration {
  return {
    name: "zerithdb",
    hooks: {
      "astro:config:setup"() {
        console.log("ZerithDB Astro integration loaded");
      },
    },
  };
}
