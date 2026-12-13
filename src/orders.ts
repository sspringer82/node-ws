import { v4 as uuid } from 'uuid';
import { checkStock } from './stock.ts';

export interface OrderItem {
  sku: string;
  quantity: number;
}

export interface OrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface Order extends OrderInput {
  id: string;
  createdAt: string;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export async function createOrder(input: OrderInput): Promise<Order> {
  if (!input.customerId) {
    throw new ValidationError('customerId fehlt');
  }
  if (!input.items || input.items.length === 0) {
    throw new ValidationError('items fehlen');
  }

  const first = input.items[0];
  if (first.quantity <= 0) {
    throw new ValidationError('Menge ungültig');
  }

  const available = await checkStock(input.items);
  if (!available) {
    throw new Error('Nicht auf Lager');
  }

  return { id: uuid(), ...input, createdAt: new Date().toISOString() };
}
