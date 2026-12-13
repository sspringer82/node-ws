// Minimaler Lager-Service für die Demo. Kein Teil der Bestell-API.
// Start: node tools/stock-mock.ts  →  POST http://localhost:4000/check
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { json } from 'node:stream/consumers';

const port = Number(process.env.STOCK_PORT ?? 4000);
const SOLD_OUT = 'SKU-SOLD-OUT';

function isSoldOut(item: unknown): boolean {
  return typeof item === 'object' && item !== null && 'sku' in item && item.sku === SOLD_OUT;
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST' || req.url !== '/check') {
    res.writeHead(404).end();
    return;
  }

  try {
    const payload = await json(req);
    const available = Array.isArray(payload) && !payload.some(isSoldOut);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ available }));
  } catch {
    res.writeHead(400).end();
  }
}

createServer((req, res) => {
  void handle(req, res);
}).listen(port, () => {
  console.log(`Stock-Mock läuft auf http://localhost:${String(port)}`);
});
