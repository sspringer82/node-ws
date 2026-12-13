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
