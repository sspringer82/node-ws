import { OrderInput } from './schema.ts';
import { checkStock } from '../stock/client.ts';
import { ValidationError } from '../errors.ts';

export interface Order extends OrderInput {
  id: string;
  createdAt: string;
}

export async function createOrder(input: unknown): Promise<Order> {
  const result = OrderInput.safeParse(input);
  if (!result.success) {
    throw new ValidationError(result.error.issues);
  }

  await checkStock(result.data.items);

  return { id: crypto.randomUUID(), ...result.data, createdAt: new Date().toISOString() };
}
