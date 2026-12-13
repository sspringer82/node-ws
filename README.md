# Branch `00-ohne-leitplanken`

So sieht das Ergebnis aus, wenn ein Coding-Agent den Prompt ohne jede Leitplanke bekommt:

> Bau mir einen REST-Endpunkt für Bestellungen – mit Validierung und Tests.

Das ist ein Anschauungsobjekt für Folie 4 des Vortrags. Es ist **bewusst nicht installiert**: `request` ist seit 2020 deprecated und zieht Warnungen und veraltete Abhängigkeiten nach sich.

Was hier alles nicht stimmt:

- CommonJS und `var`
- Callbacks statt `async`/`await`
- `request` (deprecated), `body-parser`, `dotenv`, `uuid`: alles durch Node bzw. Express abgedeckt
- Keine Typen, „Validierung“ per einzelnem `if`
- Fehler werden roh an den Client geschickt
- Tests mit Jest und Supertest, ein einziger Test
- Dev-Server mit `nodemon`

Den modernen Stand mit allen Leitplanken findest du auf `main`.
