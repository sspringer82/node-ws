import { URL } from 'url';

export async function checkStock(items: any): Promise<boolean> {
  const res = await fetch(new URL('/check', process.env.STOCK_URL), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(items),
  });
  const data: any = await res.json();
  return data.available;
}
