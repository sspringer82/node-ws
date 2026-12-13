import { test } from 'node:test';
import assert from 'node:assert';
import { createOrder } from './orders.ts';

test('createOrder', async () => {
  await assert.rejects(createOrder({ customerId: '1', items: [] }));
});
