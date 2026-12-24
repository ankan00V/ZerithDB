// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

/**
 * Compares two Uint8Array buffers in constant time to protect against timing attacks.
 * Highly critical for secure verification in authentication and network components.
 */
export function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a[i] ^ b[i];
  }
  return result === 0;
}
