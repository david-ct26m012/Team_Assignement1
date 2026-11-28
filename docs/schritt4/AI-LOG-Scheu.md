# AI-LOG — David Scheu (Schritt 4)

Dieses Log dokumentiert alle KI-Assistenten-Einsätze für Schritt 4 der Projektarbeit.

---

## Einträge

### Eintrag 1 — 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Claude Code (claude-sonnet-4-6) |
| **Prompt** | „lies dir team assignement 06b durch. ich mache die aufgaben von person 1" |
| **Zweck** | Aufgabenstellung verstehen und die konkreten Deliverables für Person 1 (Task A, C, D) aus dem PDF ableiten. Ziel war eine klare Übersicht, was ich selbst umsetzen muss, bevor ich mit der Implementierung starte. |
| **Übernommen** | Die strukturierte Aufgabenübersicht (Tabelle mit Optionen für Task A, Auflistung der Pflichtfelder für AI-LOG, Hinweis auf Reflexionsfragen). |
| **Korrigiert/Abgelehnt** | Die initiale Einschätzung, Debouncing sei die einfachste Option, wurde verworfen — da nur Dropdowns vorhanden sind (kein Text-Input), ergibt Debouncing keinen Mehrwert. Entscheidung fiel auf Format-Filter. |
| **Prüfmethode** | Manuelles Review: PDF-Anforderungen Seite für Seite gegen die Zusammenfassung gehalten und Vollständigkeit der Aufgabenliste geprüft. |

---

### Eintrag 2 — 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Claude Code (claude-sonnet-4-6) |
| **Prompt** | „ja, leg los" (im Kontext: Format-Filter als Erweiterung für Task A) |
| **Zweck** | `selectedFormat` ref und AND-verknüpfte `formatMatch`-Logik in `useSessionFilter.ts` generieren; bestehende `reset()`-Funktion und Return-Wert erweitern, ohne die vorhandenen drei Filter zu brechen. |
| **Übernommen** | `selectedFormat = ref<string>('')`, `formatMatch`-Bedingung, `selectedFormat.value = ''` in `reset()`, `selectedFormat` im Return-Objekt — alles 1:1 übernommen. Das Muster war identisch zu den bestehenden Filtern, keine Anpassung nötig. |
| **Korrigiert/Abgelehnt** | Keine Korrekturen. Die generierte Logik war konsistent mit dem bestehenden AND-Verknüpfungsmuster. |
| **Prüfmethode** | `npx tsc --noEmit` — keine TypeScript-Fehler. Anschließend manueller Browser-Check: Format-Dropdown filtert Sessions korrekt, Reset setzt alle vier Filter zurück. |

---

### Eintrag 3 — 2026-11-28

| Feld | Inhalt |
|---|---|
| **Datum** | 2026-11-28 |
| **Tool** | Claude Code (claude-sonnet-4-6) |
| **Prompt** | (Fortsetzung der gleichen Session — Format-Filter auf SessionFilter.vue und SessionsView.vue ausdehnen) |
| **Zweck** | `formats`-Prop und `defineModel<string>('format')` in `SessionFilter.vue` ergänzen; `FORMATS`-Konstante, `v-model:format` und erweitertes `activeFilterCount` in `SessionsView.vue` einbauen. |
| **Übernommen** | `formats: readonly string[]` Prop-Definition, `defineModel`-Aufruf für Format, Dropdown-Block im Template, `FORMATS`-Konstante in SessionsView, `selectedFormat` im destructuring, `v-model:format`-Bindung, Format-Wert im `activeFilterCount`-Array — alles 1:1 übernommen. |
| **Korrigiert/Abgelehnt** | Position des Dropdowns im Filter-Bar wurde bewusst zwischen Level und Reset-Button platziert (Reihenfolge: Track → Tag → Level → Format → Reset) — diese Reihenfolge spiegelt absteigende Spezifität wider und war eine eigene Entscheidung, nicht AI-vorgegeben. |
| **Prüfmethode** | `npx tsc --noEmit` — keine Fehler. Manueller Browser-Check: alle vier Filter kombinierbar, `activeFilterCount` zeigt korrekte Anzahl aktiver Filter, leerer Filter schließt keine Sessions aus. |

---

## Bewusst nicht AI erzeugt

**Stelle:** Die Konstanten `LEVELS` und `FORMATS` in `SessionsView.vue`.

**Begründung:** Die gültigen Werte (`'Einsteiger' | 'Fortgeschritten' | 'Experte'` und `'Vortrag' | 'Workshop' | 'Podium'`) sind direkt aus dem Union-Typ in `src/types/conference.ts` abgelesen. Eine AI-Generierung dieser Werte hätte das Risiko eingeführt, dass die Strings nicht exakt mit dem Typ übereinstimmen — ein Tippfehler würde zur Laufzeit keinen Treffer liefern, aber TypeScript nicht warnen (da der Typ nur auf `Session.level` / `Session.format` geprüft wird, nicht auf die Konstante selbst). Das kurze manuelle Ablesen war hier zuverlässiger als ein Prompt.
