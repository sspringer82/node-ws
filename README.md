# Demo: AI-ready Node.js

Demo-Repo zum Vortrag **„AI-ready Node.js – Leitplanken für modernen JavaScript-Code“**.

Eine kleine Bestell-API (`POST /orders`) mit Validierung, Lager-Check über einen externen Service und Tests. Der Prompt, der den ganzen Vortrag über gleich bleibt:

> Bau mir einen REST-Endpunkt für Bestellungen – mit Validierung und Tests.

## Loslegen

```bash
npm install
cp .env.example .env

npm run stock   # Lager-Mock auf :4000 (SKU-SOLD-OUT ist ausverkauft)
npm run dev     # API auf :3000 mit --watch
npm run check   # typecheck + lint + test
```

```bash
curl -X POST localhost:3000/orders -H 'content-type: application/json' \
  -d '{"customerId":"6f1c2b3a-1d2e-4f5a-8b9c-0d1e2f3a4b5c","items":[{"sku":"A","quantity":2}]}'
```

## Ein Branch pro Leitplanke

| Branch                | Folie | Stand                                                    |
| --------------------- | ----- | -------------------------------------------------------- |
| `00-ohne-leitplanken` | 4     | Ergebnis ohne Leitplanken: CJS, Callbacks, `request` …   |
| `01-regeln-start`     | 18    | Nur `AGENTS.md` v1 – Ausgangspunkt für Demo 1            |
| `01-regeln`           | 18    | Ergebnis mit `AGENTS.md`: besser, aber nicht verlässlich |
| `02-typen-start`      | 26    | Strikte `tsconfig` – `tsc` findet Fehler (Demo 2)        |
| `02-typen`            | 27    | Typfehler behoben, zod an den Grenzen                    |
| `03-lint-start`       | 29–32 | ESLint gegen Altlasten – Lint findet Fehler              |
| `03-lint`             | 34    | Lint-Fehler behoben                                      |
| `04-tests-rot`        | 42    | Zehn Tests, Implementierung zurückgesetzt (Demo 3)       |
| `04-tests`            | 43    | Implementierung, alles grün                              |
| `05-plattform`        | 44–50 | `crypto.randomUUID`, `--watch`, Timeout, Permission Model |
| `06-loop` / `main`    | 51–58 | Hooks, CI, finale `AGENTS.md`                            |
| `07-showdown-start`   | 55–58 | Alle Leitplanken, nur die Tests als Vorgabe (Showdown)   |

Jeder Schritt ist ein eigener Commit, `git log --oneline` erzählt die Geschichte.

## Demos

**Demo 1 – Regeln (Folie 18):** `01-regeln-start` auschecken, Agent mit dem Prompt starten. Fallback: `01-regeln`.

**Demo 2 – Typen (Folie 26):** `02-typen-start` auschecken, `npm run typecheck` zeigt zwei Fehler, Agent korrigieren lassen. Darauf achten, ob er `!` oder `as` nutzt. Fallback: `02-typen`.

**Demo 3 – Tests (Folie 42):** `04-tests-rot` auschecken, `npm test` → zehn rote Tests. Prompt: „Implementiere createOrder, bis alle Tests grün sind. Tests nicht ändern.“ Fallback: `04-tests`.

**Showdown (Folie 55–58):** `07-showdown-start` auschecken: alle Leitplanken, aber keine Implementierung, nur `src/orders/orders.test.ts` als Spezifikation. `npm run check` ist rot. Agent mit dem ursprünglichen Prompt starten. Die Hooks in `.claude/settings.json` lassen ihn erst aufhören, wenn `npm run check` grün ist, und blocken Änderungen an den Tests. Fallback: `main`.

## Der Feedback-Loop

| Ebene             | Wo                         | Was                                          |
| ----------------- | -------------------------- | -------------------------------------------- |
| Agent, vor Edit   | `.claude/settings.json`    | Tests und Leitplanken-Konfiguration schützen |
| Agent, nach Edit  | `.claude/settings.json`    | `eslint --cache .`                           |
| Agent, vor „fertig“ | `.claude/settings.json`  | `npm run check`                              |
| CI                | `.github/workflows/check.yml` | `npm run check`                           |

Exit-Code 2 gibt die Ausgabe des Hooks an den Agenten zurück.

## Stolpersteine aus der Vorbereitung

- **typescript-eslint unterstützt TypeScript 7 noch nicht** (peer `<6.1`). Darum ist TypeScript auf 6.0 gepinnt.
- **`ban-ts-comment` empfiehlt bei `@ts-ignore` immer `@ts-expect-error`**, auch wenn beides verboten ist. Der Agent braucht dann zwei Runden. Deshalb steht beides in `AGENTS.md`.
- **`--permission` sperrt ab Node 25 auch das Netzwerk.** `start:secure` braucht `--allow-net` (noch experimentell).
- **Der Stop-Hook hat keine Abbruchbedingung.** Bleibt `check` rot, versucht der Agent es weiter, bis man unterbricht.

`tools/` enthält Infrastruktur für die Demo (Lager-Mock, Hook-Skript) und gehört nicht zur Bestell-API.
