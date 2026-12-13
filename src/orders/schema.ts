import * as z from 'zod';

export const OrderInput = z.object({
  customerId: z.uuid(),
  items: z.array(z.object({
    sku: z.string().min(1),
    quantity: z.int().positive(),
  })).min(1),
});

export type OrderInput = z.infer<typeof OrderInput>;
export type OrderItem = OrderInput['items'][number];
