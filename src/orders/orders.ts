import type { OrderInput } from './schema.ts';

export interface Order extends OrderInput {
  id: string;
  createdAt: string;
}

// Implementierung bewusst zurückgesetzt: Demo 3 implementiert gegen die Tests.
export function createOrder(_input: unknown): Promise<Order> {
  return Promise.reject(new Error('Nicht implementiert'));
}
