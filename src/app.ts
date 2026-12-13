import express, { type ErrorRequestHandler } from 'express';
import { createOrder } from './orders/orders.ts';
import { HttpError, ValidationError } from './errors.ts';

export const app = express();
app.use(express.json());

app.post('/orders', async (req, res) => {
  const order = await createOrder(req.body);
  res.status(201).json(order);
});

const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  if (err instanceof ValidationError) {
    const issues = err.issues.map(({ path, message }) => ({ path, message }));
    res.status(err.status).json({ error: err.message, issues });
    return;
  }
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'Ungültiges JSON' });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Interner Fehler' });
};

app.use(errorHandler);
