export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export interface Issue {
  path: PropertyKey[];
  message: string;
}

export class ValidationError extends HttpError {
  override name = 'ValidationError';
  readonly issues: readonly Issue[];

  constructor(issues: readonly Issue[]) {
    super(400, 'Ungültige Bestellung');
    this.issues = issues;
  }
}

export class OutOfStockError extends HttpError {
  override name = 'OutOfStockError';

  constructor() {
    super(409, 'Nicht auf Lager');
  }
}

export class StockError extends HttpError {
  override name = 'StockError';

  constructor(upstreamStatus: number) {
    super(502, `Lager-Service antwortet mit ${String(upstreamStatus)}`);
  }
}
