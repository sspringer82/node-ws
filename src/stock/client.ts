import { URL } from 'url';
import * as z from 'zod';
import { getConfig } from '../config.ts';
import { OutOfStockError, StockError } from '../errors.ts';
import type { OrderItem } from '../orders/schema.ts';

const StockResponse = z.object({ available: z.boolean() });

export async function checkStock(items: readonly OrderItem[]): Promise<void> {
  const res = await fetch(new URL('/check', getConfig().stockUrl), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(items),
  });

  if (!res.ok) {
    throw new StockError(res.status);
  }

  const { available } = StockResponse.parse(await res.json());
  if (!available) {
    throw new OutOfStockError();
  }
}
