import * as z from 'zod';

const Env = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  STOCK_URL: z.url(),
});

export interface Config {
  port: number;
  stockUrl: string;
}

let cached: Config | undefined;

export function getConfig(): Config {
  if (cached === undefined) {
    const env = Env.parse(process.env);
    cached = { port: env.PORT, stockUrl: env.STOCK_URL };
  }
  return cached;
}
