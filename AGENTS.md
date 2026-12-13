# AGENTS.md

## Stack
- Node.js 24+ (siehe `engines` in package.json), ESM only
- TypeScript, direkt ausgeführt (Type Stripping)
- Tests: `node:test` + `node:assert`

## Regeln
- Plattform first: `fetch`, `node:test`, `--env-file`, `--watch`
- Keine neuen Dependencies ohne Rückfrage
- `async`/`await`, keine Callbacks
- Node-Module immer mit `node:`-Präfix importieren
- TypeScript strict, kein `any`, kein `@ts-ignore` / `@ts-expect-error`
- Externe Daten sind `unknown` → mit Schema validieren (zod)
- Lint-Fehler beheben, nie per `eslint-disable` umgehen
- Test-first: erst Tests, dann Implementierung
- Bestehende Tests nur nach Rückfrage ändern
- Einzelner Test: `node --test src/orders/orders.test.ts`
- Vor jeder neuen Dependency: gibt es das in Node?
- Erlaubte Ausnahmen: zod (Validierung), express

## Workflow
- Vor jedem „fertig“: `npm run check` muss grün sein
- Tests, `tsconfig.json`, `eslint.config.js` und `.claude/settings.json` sind geschützt
