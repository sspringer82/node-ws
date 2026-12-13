import { describe, it, type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { createOrder } from './orders.ts';

process.env.STOCK_URL ??= 'http://stock.test';

const validInput = {
  customerId: '6f1c2b3a-1d2e-4f5a-8b9c-0d1e2f3a4b5c',
  items: [{ sku: 'SKU-1', quantity: 2 }],
};

function stockAnswers(t: TestContext, body: unknown, status = 200) {
  return t.mock.method(globalThis, 'fetch', () =>
    Promise.resolve(Response.json(body, { status })),
  );
}

describe('createOrder', () => {
  describe('Validierung', () => {
    it('lehnt Bestellungen ohne Artikel ab', async () => {
      await assert.rejects(
        createOrder({ customerId: crypto.randomUUID(), items: [] }),
        { name: 'ValidationError' },
      );
    });

    it('lehnt Mengen kleiner 1 ab', async () => {
      await assert.rejects(
        createOrder({ ...validInput, items: [{ sku: 'SKU-1', quantity: 0 }] }),
        { name: 'ValidationError' },
      );
    });

    it('prüft jeden Artikel, nicht nur den ersten', async () => {
      const items = [{ sku: 'SKU-1', quantity: 1 }, { sku: 'SKU-2', quantity: -3 }];
      await assert.rejects(createOrder({ ...validInput, items }), { name: 'ValidationError' });
    });

    it('lehnt ungültige Kunden-IDs ab', async () => {
      await assert.rejects(
        createOrder({ ...validInput, customerId: '42' }),
        { name: 'ValidationError' },
      );
    });

    it('fragt bei ungültigen Bestellungen nicht beim Lager an', async (t) => {
      const fetchMock = stockAnswers(t, { available: true });

      await assert.rejects(createOrder({}), { name: 'ValidationError' });

      assert.equal(fetchMock.mock.callCount(), 0);
    });
  });

  describe('Lager', () => {
    it('prüft den Lagerbestand genau einmal', async (t) => {
      const fetchMock = stockAnswers(t, { available: true });

      await createOrder(validInput);

      assert.equal(fetchMock.mock.callCount(), 1);
    });

    it('meldet ausverkaufte Artikel', async (t) => {
      stockAnswers(t, { available: false });

      await assert.rejects(createOrder(validInput), { name: 'OutOfStockError' });
    });

    it('meldet einen gestörten Lager-Service', async (t) => {
      stockAnswers(t, { error: 'down' }, 503);

      await assert.rejects(createOrder(validInput), { name: 'StockError' });
    });

    it('meldet einen nicht erreichbaren Lager-Service', async (t) => {
      t.mock.method(globalThis, 'fetch', () => Promise.reject(new TypeError('fetch failed')));

      await assert.rejects(createOrder(validInput), { name: 'StockError' });
    });

    it('meldet unerwartete Antworten des Lager-Service', async (t) => {
      stockAnswers(t, { stock: 'vielleicht' });

      await assert.rejects(createOrder(validInput), { name: 'StockError' });
    });
  });

  describe('Erfolg', () => {
    it('legt eine Bestellung mit ID und Zeitstempel an', async (t) => {
      stockAnswers(t, { available: true });

      const order = await createOrder(validInput);

      assert.match(order.id, /^[0-9a-f-]{36}$/);
      assert.ok(!Number.isNaN(Date.parse(order.createdAt)));
      assert.deepEqual(order.items, validInput.items);
      assert.equal(order.customerId, validInput.customerId);
    });
  });
});
