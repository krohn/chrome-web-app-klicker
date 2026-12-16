# Teams-in-WebApp

Du darfst/kannst MS Teams nur im Browser nutzen, und willst die permanente Rückfrage zum Download der Teams-App nicht mehr sehen? Ich auch nicht, darum habe ich diese Erweiterung mit Claude erstellt.

> **Privatprojekt.** Dieses Projekt ist ein privates Hobbyprojekt. Es steht in keiner Verbindung zur Microsoft Corporation. Microsoft hat es weder geprüft noch unterstützt oder freigegeben.

Chrome-Extension, die auf festgelegten Websites automatisch auf Buttons mit festgelegten Texten klickt.

Vorgabe: Auf `*.microsoft.com` und `*.msac.com` klickt sie auf Buttons, die einen der folgenden Texte enthalten:

- „Stattdessen die Web-App verwenden"
- „Stattdessen die Webapp benutzen"
- „Weiter in der Web-App"

## Installation

1. `chrome://extensions` öffnen
2. „Entwicklermodus" oben rechts aktivieren
3. „Entpackte Erweiterung laden" → diesen Ordner auswählen

## Einstellungen

Die Einstellungen öffnen sich per Rechtsklick auf das Erweiterungs-Icon → „Optionen".

- **Verzögerung (ms):** Wartezeit nach dem Laden und nach jeder DOM-Änderung. Vorgabe: 250.
- **Regeln:** Jede Regel verbindet genau eine Website mit genau einem Suchwort. Subdomains sind eingeschlossen.
- **Export/Import:** Die Regeln lassen sich als JSON-Datei exportieren und importieren. Ein Import ersetzt alle bestehenden Regeln und speichert sie sofort.

Format der JSON-Datei:

```json
{
  "rules": [
    { "domain": "microsoft.com", "phrase": "Weiter in der Web-App" }
  ]
}
```

Änderungen gelten nach dem Neuladen der Seite.

Hinweis: Weil die Websites frei wählbar sind, braucht die Erweiterung Zugriff auf alle `https`-Seiten. Auf Seiten ohne passende Regel beendet sich das Skript sofort.

## Funktionsweise

Nach `DOMContentLoaded` + Verzögerung (Vorgabe: 250 ms) wird nach Buttons (`button`, `a`, `[role="button"]`) mit einem Suchwort aus den Regeln der aktuellen Website gesucht und jeder einmal geklickt (Whitespace-normalisierter Substring-Match). Später erscheinende Buttons (z. B. per SPA-Navigation) werden über einen `MutationObserver` ebenfalls nach der Verzögerung erfasst.

## Dateien

- `manifest.json` – Manifest V3
- `defaults.js` – Vorgabewerte der Einstellungen
- `content.js` – Logik
- `options.html`, `options.js` – Einstellungsseite
- `icons/` – Eigene Icons (16, 32, 48, 128 px), selbst erstellt; keine Microsoft-Logos oder -Grafiken

## Marken und Rechte

Microsoft® und Microsoft Teams™ sind Marken oder eingetragene Marken der Microsoft Corporation in den USA und/oder anderen Ländern. © Microsoft Corporation. Alle Rechte an diesen Marken und Produkten liegen bei der Microsoft Corporation.

Microsoft und Microsoft Teams sind keine Produkte des Autors dieses Projekts. Die Namen dienen nur zur Beschreibung, mit welchen Websites die Erweiterung funktioniert.
