// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

export class ZerithValidationError<T> extends Error {
  constructor(
    message: string,
    public zodError?: T
  ) {
    super(message);
    this.name = "ZerithValidationError";
  }
}