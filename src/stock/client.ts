import * as z from 'zod';
import { getConfig } from '../config.ts';
import { OutOfStockError, StockError } from '../errors.ts';
import type { OrderItem } from '../orders/schema.ts';

const StockResponse = z.object({ available: z.boolean() });

async function postToStock(items: readonly OrderItem[]): Promise<Response> {
  try {
    return await fetch(new URL('/check', getConfig().stockUrl), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(items),
      signal: AbortSignal.timeout(2_000),
    });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'TimeoutError';
    throw new StockError(timedOut ? 'Timeout' : 'nicht erreichbar');
  }
}

export async function checkStock(items: readonly OrderItem[]): Promise<void> {
  const res = await postToStock(items);

  if (!res.ok) {
    throw new StockError(`HTTP ${String(res.status)}`);
  }

  const answer = StockResponse.safeParse(await res.json());
  if (!answer.success) {
    throw new StockError('unerwartete Antwort');
  }
  if (!answer.data.available) {
    throw new OutOfStockError();
  }
}
