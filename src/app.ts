import express from 'express';
import { createOrder, ValidationError, OrderInput } from './orders.ts';

export const app = express();
app.use(express.json());

app.post('/orders', async (req, res) => {
  try {
    const order = await createOrder(req.body as OrderInput);
    res.status(201).json(order);
  } catch (err: any) {
    if (err instanceof ValidationError) {
      res.status(400).json({ error: err.message });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});
