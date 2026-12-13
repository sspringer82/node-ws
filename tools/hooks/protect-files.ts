// PreToolUse-Hook: schützt Tests und Leitplanken-Konfiguration vor Agenten-Edits.
// Exit-Code 2 blockiert den Edit und gibt stderr an den Agenten zurück.
import { text } from 'node:stream/consumers';
import * as z from 'zod';

const HookInput = z.object({
  tool_input: z.object({ file_path: z.string() }).partial(),
});

const PROTECTED = [
  /\.test\.ts$/,
  /(^|\/)tsconfig\.json$/,
  /(^|\/)eslint\.config\.js$/,
  /(^|\/)\.claude\/settings\.json$/,
];

const parsed = HookInput.safeParse(JSON.parse(await text(process.stdin)));
const filePath = parsed.success ? parsed.data.tool_input.file_path?.replaceAll('\\', '/') : undefined;

if (filePath !== undefined && PROTECTED.some((pattern) => pattern.test(filePath))) {
  console.error(
    `Geschützte Datei: ${filePath}\n` +
      'Tests und Leitplanken (tsconfig, ESLint, Hooks) nur nach Rückfrage ändern. ' +
      'Behebe die Ursache im Code.',
  );
  process.exitCode = 2;
}
