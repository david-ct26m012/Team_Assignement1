# CONFZone – FrontendNow Begleit-App

Eine moderne Vue 3 + TypeScript Anwendung für die **FrontendNow** Konferenz. Dieses Repository enthält das vollständige Projekt-Grundgerüst (Task E) als Basis für die weiteren Entwicklungsschritte.

---

## 🚀 Schnellstart

Folge diesen Befehlen, um das Projekt lokal auszuführen:

### 1. Abhängigkeiten installieren

```sh
npm install
```

### 2. Entwicklungs-Server starten

```sh
npm run dev
```

Nach dem Start ist die Anwendung unter http://localhost:5173 im Browser erreichbar.

---

## AI-Reflexion

### David Scheu

**i. Was hat mich am meisten überrascht?**

Positiv überrascht hat mich, dass Claude Code die Konsequenz einer Designentscheidung selbst erkannt hat: Als ich Debouncing als Option erwähnt habe, hat das Tool sofort angemerkt, dass Debouncing bei Dropdowns keinen Mehrwert bringt, weil es keinen Text-Input gibt, der schnelle Folge-Events erzeugt. Das war keine Frage von mir — der Einwand kam unaufgefordert. Ich hatte erwartet, dass AI-Tools einfach umsetzen, was man sagt, nicht dass sie den Kontext des vorhandenen Codes gegen die Anforderung abgleichen. Das hat meine Einschätzung verschoben: AI-Assistenz in diesem Projekt ist weniger ein Schreibwerkzeug als ein schneller Code-Reviewer, der mitdenkt.

**ii. Eine konkrete Stelle, an der ich einen AI-Vorschlag abgelehnt habe**

Im Zuge der Format-Filter-Implementierung hat Claude Code die `FORMATS`-Konstante (`['Vortrag', 'Workshop', 'Podium']`) als Teil des generierten Codes vorgeschlagen. Ich habe die Werte vor der Übernahme manuell gegen den Union-Typ in `src/types/conference.ts` abgeglichen — nicht weil ich den Werten misstraut hätte, sondern weil ein Tippfehler in einem String-Literal zur Laufzeit lautlos scheitert: Der Filter würde einfach nie einen Treffer liefern, TypeScript würde nicht warnen. Der Auslöser war die Erkenntnis, dass der Typ nur auf `Session.format` geprüft wird, nicht auf die Konstante selbst — ein blinder Fleck, den kein Linter schließt.

**iii. Wo ich AI künftig bewusst nicht einsetzen würde**

Bei den TypeScript-Typdefinitionen in `src/types/conference.ts` würde ich AI nur zur Orientierung nutzen, nie zur direkten Generierung. Diese Interfaces sind der einzige Vertrag zwischen dem JSON und der gesamten Anwendung — ein falscher Feldname oder ein fehlender `readonly`-Modifier bricht zur Laufzeit genau die Stellen, die im Compile-Check unauffällig sind. Bei Schritt 2 hatte ich kurz überlegt, die Typen per Prompt aus dem JSON generieren zu lassen. Ich habe es manuell gemacht, weil ich die Datenstruktur ohnehin verstehen musste, um die Composables richtig zu bauen. Das war die richtige Entscheidung: Das Schreiben der Typen hat mir gezeigt, dass `speakerIds` und `sessionIds` als `readonly`-Arrays modelliert werden sollten — ein Detail, das ein generierter Typ wahrscheinlich weggelassen hätte.

---

### Aissa

**i. Was hat mich am meisten überrascht?**

Am meisten überrascht hat mich, dass bereits eine kleine Regeländerung einen echten Entwicklungsablauf verändert: Nach dem Entfernen von `--fix` meldete das Gate nicht nur neue Fehler, sondern zeigte auch einen bestehenden berechtigten Sonderfall in `scripts/build-tokens.js` klar an. Das hatte ich beim bloßen Lesen der Konfiguration nicht unmittelbar erwartet. Positiv war, dass der kombinierte Befehl `npm run check` einen einfachen und nachvollziehbaren Prüfschritt bildet. Negativ wäre es gewesen, die bestehende `no-console`-Ausgabe pauschal zu verbieten. Daher habe ich die Ausnahme auf den Skriptordner begrenzt und die Anwendung weiterhin streng geprüft.

**ii. Eine konkrete Stelle, an der ich einen AI-Vorschlag abgelehnt habe**

Ich habe einen pauschalen Vorschlag abgelehnt, `no-console` für das gesamte Projekt auszuschalten. Der Auslöser war der vorhandene Build-Token-Prozess: In `scripts/build-tokens.js` sind Konsolenausgaben Teil des manuellen Skripts und geben während des Builds nachvollziehbare Fortschrittsmeldungen aus. Diese CLI-Ausgaben erfüllen dort einen anderen Zweck als Debug-Ausgaben in Komponenten oder Composables.

Für den Anwendungscode ist die Regel `no-console` deshalb sinnvoll: Sie verhindert, dass versehentlich Debugging-Ausgaben in die Benutzeroberfläche oder den Laufzeitcode gelangen. Statt die Regel komplett abzuschalten, habe ich einen begrenzten Override mit `files: ['scripts/**/*.js']` ergänzt. Der Vorschlag wurde damit nicht pauschal übernommen oder verworfen, sondern gezielt auf den tatsächlich betroffenen Teil eingegrenzt. Diese Entscheidung habe ich manuell geprüft, weil sie den Projektvertrag festlegt und nicht allein nach syntaktischer Korrektheit entschieden werden sollte.

**iii. Wo ich AI künftig bewusst nicht einsetzen würde**

Ich würde AI nicht allein über Projekt-Sicherheitsstandards oder Ausnahmen von Qualitätsregeln entscheiden lassen. Solche Ausnahmen müssen aus dem Zweck und den bestehenden Abläufen des Projekts begründet werden. Beispielsweise kann `console.log` in einem CLI-Skript sinnvoll sein, in einer Browser-Anwendung aber unerwünscht. Diese Entscheidung habe ich bewusst manuell getroffen. Für die technische Erstvorlage eines Gates und für Wiederholungsaufgaben kann AI aber helfen; die finale Konfiguration, der absichtlich fehlerhafte Test und das Ergebnis müssen weiterhin vom Team geprüft werden.

---

### Schlussbemerkung (David Scheu & Aissa)

Wir stimmen darin überein, dass AI am besten als schneller Entwurfspartner und Prüfhilfe funktioniert, nicht als automatische letzte Instanz. Unterschiedliche Perspektiven bleiben wichtig: David hat den Funktionsumfang durch einen eigenständig geprüften Filter erweitert, während Aissa den Entwicklungsprozess mit einem blockierenden Qualitäts-Gate abgesichert hat; beide Bereiche brauchen deshalb konkrete manuelle Kontrolle.

---
