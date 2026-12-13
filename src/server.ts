import 'dotenv/config';
import { app } from './app.ts';
import { getConfig } from './config.ts';

const { port } = getConfig();

app.listen(port, () => {
  console.log(`Server läuft auf Port ${String(port)}`);
});
