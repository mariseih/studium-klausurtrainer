# Klausurtrainer fürs Studium

Eine kleine Quiz-Webseite zur Klausurvorbereitung, auch für iPhone und iPad.

Lektion wählen, Frage beantworten, sofort die Lösung sehen. Deine eigenen Fragen lädst du als Datei, und sie bleiben in deinem Browser. Entstanden ist das Quiz für Klausuren an der IU, es funktioniert aber mit Fragen aus jedem Studium.

Passend dazu gibt es die **[Lernzettel fürs Studium](https://github.com/mariseih/studium-lernzettel)**, druckfertige PDFs aus dem eigenen Skript. Mehr dazu unter [Meine Lernmethode](#meine-lernmethode).

Dieses Repository ist unter **[mariseih.github.io/studium-klausurtrainer](https://mariseih.github.io/studium-klausurtrainer/)** gehostet.

**iPad und Computer**

| Start | Richtige Antwort | Falsche Antwort |
|---|---|---|
| ![Startseite mit Lektionen](docs/quiz_start.png) | ![Richtige Antwort in Grün](docs/quiz_correct.png) | ![Falsche Antwort in Rot, richtige in Grün](docs/quiz_wrong.png) |

**Handy**

| Start | Richtige Antwort | Falsche Antwort |
|---|---|---|
| ![Startseite auf dem Handy](docs/quiz_start_mobile.png) | ![Richtige Antwort in Grün auf dem Handy](docs/quiz_correct_mobile.png) | ![Falsche Antwort in Rot, richtige in Grün auf dem Handy](docs/quiz_wrong_mobile.png) |

*Screenshots mit den Beispielfragen, mit KI erstellt. Die tatsächliche Darstellung kann abweichen.*

## Funktionen

- Eigene Fragen als `.js`-Datei laden
- Vier Antwortmöglichkeiten pro Frage
- Sofortige Rückmeldung mit der richtigen Lösung
- Fragen und Antworten in jeder Runde in neuer Reihenfolge
- Balken mit dem Anteil der richtigen Antworten in der aktuellen Runde
- Heller und dunkler Modus

## Eigene Fragen laden

1. Erstelle deine Fragendatei, am einfachsten [mit Hilfe einer KI](#fragen-mit-einer-ki-erstellen).
2. Öffne das Quiz und tippe auf **Fragen laden (.js)**.
3. Wähle eine oder mehrere Dateien aus. Sie ersetzen die bisher geladenen Fragen.

Mit **Eigene Fragen entfernen** kommst du zu den Beispielfragen zurück.

**Netter Tipp.** Speichere deine Fragendatei in einem eigenen **privaten** GitHub-Repository. Dann hast du mit der GitHub-App oder über github.com von überall Zugriff darauf. Sichere sie von dort auf deinem Gerät und lade sie anschließend im Quiz.

## Fragen mit einer KI erstellen

Du musst das Format nicht selbst schreiben. Gib einer KI, zum Beispiel Claude oder ChatGPT, den Link zu diesem Repository oder die Vorlage [lesson-1.example.js](questions/lesson-1.example.js), dazu deine Fragen oder Notizen. Dafür kannst du diese Anweisung verwenden.

```text
Bring meine Fragen in das Format des Klausurtrainers. Halte dich genau an
die Vorlage questions/lesson-1.example.js. Pro Lektion ein Aufruf von
window.LESSONS.push, pro Frage genau vier Antworten, und "correct" ist die
Position der richtigen Antwort von 0 bis 3. Fehlen falsche Antworten, ergänze
plausible. Gib mir das Ergebnis als eine einzige .js-Datei zum Herunterladen.

Hier sind meine Fragen.
...
```

Prüfe das Ergebnis, bevor du damit lernst. Eine KI kann falsche Antworten als richtig markieren. Kläre auch, ob du deine Lehrmaterialien an den KI-Dienst weitergeben darfst.

## Fragendatei

```js
window.LESSONS = window.LESSONS || [];
window.LESSONS.push({
  title: "Lektion 1",
  topic: "Thema der Lektion",
  questions: [
    {
      lang: "de",
      question: "Fragetext?",
      answers: ["Antwort A", "Antwort B", "Antwort C", "Antwort D"],
      correct: 0,
    },
  ],
});
```

| Feld | Bedeutung |
|---|---|
| `title` | Name der Lektion |
| `topic` | Thema der Lektion, optional |
| `lang` | Sprache der Frage, `de` oder `en` |
| `question` | Fragetext |
| `answers` | Genau vier Antworten |
| `correct` | Richtige Antwort, 0 = A, 1 = B, 2 = C, 3 = D |

Für weitere Lektionen wiederholst du den Block ab `window.LESSONS.push`, in derselben oder in einer eigenen Datei. Passt etwas nicht, zeigt das Quiz an, was fehlt.

## Meine Lernmethode

Der Klausurtrainer und die [Lernzettel](https://github.com/mariseih/studium-lernzettel) sind passend zueinander gebaut, auf Basis meiner eigenen Lernmethode. Mit dem Lernzettel lerne ich den Stoff, mit dem Quiz frage ich ihn ab. Beide funktionieren auch einzeln.

Jede Person lernt anders und kann ihre eigene Lernmethode haben. Nimm dir, was für dich passt, und ändere den Rest.

## Installation

Eine Installation ist nicht nötig. Es genügt, `index.html` im Browser zu öffnen.

Um eine eigene Kopie zu hosten, reicht GitHub Pages. Wähle dafür in deinem Repository unter **Settings → Pages** den Branch `main` und den Ordner `/ (root)` aus. Die Seite ist dann öffentlich, enthält aber nur die Beispielfragen.

| Datei | Zweck |
|---|---|
| [index.html](index.html) | Seite |
| [style.css](css/style.css) | Design |
| [app.js](js/app.js) | Ablauf des Quiz |
| [upload.js](js/upload.js) | Eigene Fragen laden und speichern |
| [lesson-1.example.js](questions/lesson-1.example.js) | Beispielfragen, zugleich Vorlage |
| [lesson-2.example.js](questions/lesson-2.example.js) | Weitere Beispielfragen |

## Gut zu wissen

**Datenschutz.** Das Quiz liest deine Datei direkt im Browser und speichert die Fragen nur dort. Sie werden nicht auf einen Server hochgeladen, andere Personen sehen sie also nicht.

**Speicher.** Jedes Gerät und jeder Browser hat einen eigenen Speicher. Lade die Datei deshalb auf jedem Gerät einmal. Bewahre sie außerdem auf, denn der Browser kann gespeicherte Daten löschen, zum Beispiel nach längerer Pause oder beim Leeren des Verlaufs.

**Lehrmaterialien.** Fragen aus Lehrmaterialien gehören nicht in ein öffentliches Repository. Lade sie nur über die Startseite. Zur Sicherheit ignoriert Git im Ordner `questions/` alles außer den Beispielfragen.

**Haftungsausschluss.** Dies ist ein nicht kommerzielles Hobbyprojekt und kein offizielles Angebot der IU. Es wird ohne Gewähr bereitgestellt, und du nutzt es auf eigene Verantwortung. Prüfe Fragen und Antworten, bevor du dich darauf verlässt. Soweit gesetzlich zulässig, wird keine Haftung für Schäden oder Datenverlust übernommen.

## Lizenz

[MIT](LICENSE), Copyright (c) 2026 [mariseih](https://github.com/mariseih). Du darfst den Code und die Beispielfragen nutzen, ändern und weitergeben, auch kommerziell, solange der Copyright-Hinweis und der Lizenztext erhalten bleiben. Lehrmaterialien und daraus erstellte Fragen sind davon nicht erfasst.

**Schriftart.** Das Quiz liefert keine Schrift mit und lädt auch keine aus dem Internet. Es nutzt nur Schriften, die auf dem Gerät schon installiert sind, zum Beispiel Avenir Next auf Apple-Geräten und Segoe UI unter Windows.

**Frameworks und Bibliotheken.** Das Quiz verwendet keine.

---

<p align="center"><em>Dieses Projekt wurde mit Hilfe von Claude (Anthropic) entworfen.</em></p>
