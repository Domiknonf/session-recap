# Session-Rückblick

Foundry-VTT-Modul (V13 und V14) für Session-Rückblicke im Journal. Es bringt den Stil für Seiten mit, die mit `<h1 class="sr-titel">` beginnen, dazu die Schriften Grenze Gotisch und Alegreya Sans und einen Kopier-Button für die Vorlage.

## Installation

Im Setup unter „Modul installieren“ diese Manifest-URL einfügen:

```
https://github.com/Domiknonf/session-recap/releases/latest/download/module.json
```

Danach das Modul in der Welt aktivieren.

## Benutzung

- Ein Absatz `<p class="sr-kopieren">Vorlage kopieren</p>` auf einer Journal-Seite wird zum Button. Er kopiert `vorlage.txt` in die Zwischenablage und setzt dabei den Weltnamen und die Namen der Spieler-Accounts ein.
- Die Bausteine und ihre Klassen stehen in `vorlage.txt`. Seiten-HTML braucht keine `style`-Attribute, weil Foundry 14 Elemente mit `style` in Fließtext umwandelt.

## Schriften

Grenze Gotisch und Alegreya Sans stehen unter der SIL Open Font License, siehe `fonts/`.
