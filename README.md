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

### Schlussbemerkung (David Scheu & _Person 2_)

> _Wird nach dem Cross-Review gemeinsam ergänzt._
