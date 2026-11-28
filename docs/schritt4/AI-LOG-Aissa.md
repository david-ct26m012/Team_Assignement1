# AI-LOG - Aissa (Schritt 4)

Dieses Log dokumentiert meinen Anteil als Person 2: die Einrichtung des Lint-Qualitaets-Gates und dessen Nachweis.

---

## Eintraege

### Eintrag 1 - 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Copilot SDK in VS Code |
| **Prompt** | „lass uns gemeinsam die Aufgaben von Person 2 in Microschritten implementieren“ |
| **Zweck** | Die bestehende ESLint-Konfiguration und die NPM-Skripte so schaerfen, dass Code-Qualitaetsfehler blockieren statt still mit `--fix` korrigiert zu werden. |
| **Übernommen** | Entfernen der `--fix`- und Cache-Optionen, separater ESLint-Lauf ohne automatische Korrektur, Hinzufuegen von `npm run check` und Aktivierung der Regeln `no-explicit-any`, `no-unused-vars`, `no-console` und `no-debugger`. |
| **Korrigiert/Abgelehnt** | Die allgemeine `no-console`-Ausgabe wurde nicht blind uebernommen: Die vorhandenen CLI-Ausgaben in `scripts/build-tokens.js` wurden als berechtigte Ausnahme in der ESLint-Konfiguration erfasst. Das galt nur fuer diesen Skriptordner, nicht fuer den Anwendungscode. |
| **Prüfmethode** | `npm run lint` ausgefuehrt. Zuerst wurden durch die neue Regel Fehler gemeldet, danach lief der Check nach der begrenzten Ausnahmeregelierung erfolgreich durch. Zusaetzlich `npm run type-check` ausgefuehrt. |

---

### Eintrag 2 - 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Copilot SDK in VS Code |
| **Prompt** | „Richte jetzt einen GitHub-Workflow ein, der den lokalen Kombinationscheck beim Push und Pull Request ausführt.“ |
| **Zweck** | Das lokale Lint-Ergebnis als CI-Qualitaets-Gate fuer Pushes und Pull Requests verfuegbar machen. |
| **Übernommen** | Workflow `.github/workflows/lint.yml` mit Checkout, Node.js-Setup, `npm ci` und `npm run check`. Der Workflow startet bei Pushes und Pull Requests. |
| **Korrigiert/Abgelehnt** | Keine automatische Korrektur in CI vorgesehen. Der Vorschlag wurde nicht mit `continue-on-error` oder separaten Warnungslaeufen ergaenzt, weil Fehler bei der Aufgabe den Vorgang blockieren muessen. |
| **Prüfmethode** | Workflow-Datei manuell auf korrekten Trigger, Node-Version und blockierenden `npm run check`-Aufruf geprüft. Die Befehlsausfuehrung wurde lokal mit `npm run check` getestet. |

---

### Eintrag 3 - 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Copilot SDK in VS Code |
| **Prompt** | „Füge kurz eine absichtlich fehlerhafte ungenutzte Variable ein und lasse das Quality Gate laufen, danach entferne den Fehler wieder.“ |
| **Zweck** | Nachweisen, dass das Qualitaets-Gate einen echten Fehler nicht nur erkennt, sondern den Gesamtcheck abbricht. |
| **Übernommen** | Die Testvariable wurde in `src/main.ts` temporaer eingefuegt; der anschliessende Befehl wurde unveraendert ausgefuehrt. |
| **Korrigiert/Abgelehnt** | Die absichtlich fehlerhafte Variable wurde nach dem Nachweis sofort entfernt. Der fehlerhafte Testcode wurde nicht dauerhaft behalten. |
| **Prüfmethode** | Lokal meldete `npm run check` die ungenutzte Variable `lintGateTestUnusedVariable` mit Fehlerstatus und `exited with 1`; nach Entfernen lief der Check erneut erfolgreich. Auf GitHub wurde der saubere Branch-Commit `2a20787` in [Actions-Lauf 46153094471](https://github.com/david-ct26m012/Team_Assignement1/actions/runs/46153094471) erfolgreich geprüft. Danach wurde Commit `b0c97ce` mit der ungenutzten Variable `githubLintGateTestUnusedVariable` gepusht; [Actions-Lauf 46153208715](https://github.com/david-ct26m012/Team_Assignement1/actions/runs/46153208715) endete nachweislich mit `failure` und blockierte den fehlerhaften Zustand. Die Testvariable wurde anschließend entfernt. |

---

## Bewusst nicht AI erzeugt

**Stelle:** Die Begrenzung der `no-console`-Ausnahme auf `scripts/**/*.js`.

**Begruendung:** Diese Entscheidung betrifft den Projektvertrag und nicht nur die Syntax. Ich habe den bestehenden Build-Code manuell geprueft und festgestellt, dass `console.log` in `scripts/build-tokens.js` fuer die CLI-Ausgabe verwendet wird. Die Ausnahme wurde deshalb gezielt auf den Skriptordner begrenzt. Eine pauschale Ausnahme fuer das gesamte Projekt haette AI-Vorschlaege in der eigentlichen Anwendung verdecken koennen. Die Entscheidung und ihr Umfang wurden deshalb manuell kontrolliert.
